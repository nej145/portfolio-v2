import { memo, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const coordinates = [-1, 0, 1]
const axes = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) }
const axisIndex = { x: 0, y: 1, z: 2 }
const pieces = coordinates.flatMap(x => coordinates.flatMap(y => coordinates.map(z => [x, y, z])))
const createPieces = () => pieces.map(([x, y, z]) => ({ id: `${x},${y},${z}`, position: new THREE.Vector3(x, y, z), orientation: new THREE.Quaternion() }))
const randomBetween = (min, max) => min + Math.random() * (max - min)
const createPlan = () => {
  const moves = []
  const count = 3 + Math.floor(Math.random() * 3)
  let previousAxis = ''
  for (let index = 0; index < count; index += 1) {
    const available = Object.keys(axes).filter(axis => axis !== previousAxis)
    const axis = available[Math.floor(Math.random() * available.length)]
    previousAxis = axis
    moves.push({ axis, layer: coordinates[Math.floor(Math.random() * 3)], direction: Math.random() < .5 ? -1 : 1, duration: randomBetween(.8, 1.2) })
  }
  return [...moves, ...[...moves].reverse().map(move => ({ ...move, direction: -move.direction }))]
}
const settleMove = (move, nodes) => {
  move.rotation.setFromAxisAngle(axes[move.axis], move.direction * Math.PI / 2)
  move.affected.forEach(({ piece, position, orientation }) => {
    const rotated = position.clone().applyQuaternion(move.rotation)
    piece.position.set(Math.round(rotated.x), Math.round(rotated.y), Math.round(rotated.z))
    piece.orientation.copy(move.rotation).multiply(orientation).normalize()
    const node = nodes.get(piece.id)
    if (node) { node.position.copy(piece.position); node.quaternion.copy(piece.orientation) }
  })
}
const bodyGeometry = new RoundedBoxGeometry(.93, .93, .93, 3, .075)
const panelGeometry = new RoundedBoxGeometry(.77, .77, .025, 2, .04)
const bodyMaterial = new THREE.MeshPhysicalMaterial({ color: '#92979b', metalness: .97, roughness: .17, clearcoat: .45, clearcoatRoughness: .16, envMapIntensity: 1.35 })
const darkShades = { right: '#a0a3a6', left: '#82868a', top: '#b3b6b8', bottom: '#676c70', front: '#969a9e', back: '#767b7f' }
const lightShades = { right: '#919599', left: '#73777b', top: '#a3a6a8', bottom: '#5b6064', front: '#85898d', back: '#686d71' }
const panels = Object.fromEntries(Object.entries(darkShades).map(([side, color]) => [side, new THREE.MeshPhysicalMaterial({ color, metalness: .92, roughness: .32, clearcoat: .22, clearcoatRoughness: .2, envMapIntensity: 1.08 })]))
const darkColors = Object.fromEntries(Object.entries(darkShades).map(([side, color]) => [side, new THREE.Color(color)]))
const lightColors = Object.fromEntries(Object.entries(lightShades).map(([side, color]) => [side, new THREE.Color(color)]))
const darkBody = new THREE.Color('#92979b')
const lightBody = new THREE.Color('#85898d')
const faces = [
  ['right', 0, 1, [.478, 0, 0], [0, Math.PI / 2, 0]],
  ['left', 0, -1, [-.478, 0, 0], [0, -Math.PI / 2, 0]],
  ['top', 1, 1, [0, .478, 0], [-Math.PI / 2, 0, 0]],
  ['bottom', 1, -1, [0, -.478, 0], [Math.PI / 2, 0, 0]],
  ['front', 2, 1, [0, 0, .478], [0, 0, 0]],
  ['back', 2, -1, [0, 0, -.478], [0, Math.PI, 0]],
]

function Reflections() {
  const gl = useThree(state => state.gl)
  const map = useMemo(() => {
    const room = new RoomEnvironment()
    const generator = new THREE.PMREMGenerator(gl)
    const texture = generator.fromScene(room).texture
    room.dispose()
    generator.dispose()
    return texture
  }, [gl])
  useEffect(() => () => map.dispose(), [map])
  return <primitive attach="environment" object={map}/>
}

const Cubie = memo(function Cubie({ position, register }) {
  const [x, y, z] = position
  const id = `${x},${y},${z}`
  return <group ref={node => register(id, node)} position={position}><mesh geometry={bodyGeometry} material={bodyMaterial}/>{faces.filter(([, index, coordinate]) => position[index] === coordinate).map(([side, , , panelPosition, rotation]) => <mesh key={side} geometry={panelGeometry} material={panels[side]} position={panelPosition} rotation={rotation}/>)}</group>
})

function Cube({ reduced, visible }) {
  const group = useRef(null)
  const keyLight = useRef(null)
  const fillLight = useRef(null)
  const ambient = useRef(null)
  const idleTime = useRef(0)
  const resumeTimer = useRef(null)
  const cubies = useRef(createPieces())
  const nodes = useRef(new Map())
  const plan = useRef([])
  const activeMove = useRef(null)
  const wait = useRef(4.5)
  const interacting = useRef(false)
  const theme = useRef(document.documentElement.dataset.theme === 'light' ? 1 : 0)
  const blend = useRef(document.documentElement.dataset.theme === 'light' ? 1 : 0)
  const [dragging, setDragging] = useState(false)
  const { invalidate } = useThree()

  useEffect(() => {
    const observer = new MutationObserver(() => {
      theme.current = document.documentElement.dataset.theme === 'light' ? 1 : 0
      if (reduced) { blend.current = theme.current; invalidate() }
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [invalidate, reduced])

  useEffect(() => {
    if (!reduced || !activeMove.current) return
    settleMove(activeMove.current, nodes.current)
    activeMove.current = null
    wait.current = plan.current.length ? randomBetween(3, 5) : 6
    invalidate()
  }, [invalidate, reduced])

  useEffect(() => () => clearTimeout(resumeTimer.current), [])

  const register = useCallback((id, node) => {
    if (node) nodes.current.set(id, node)
    else nodes.current.delete(id)
  }, [])

  useFrame((_, frameDelta) => {
    const delta = Math.min(frameDelta, .05)
    blend.current += (theme.current - blend.current) * (1 - Math.exp(-delta * 5))
    const value = blend.current
    bodyMaterial.color.lerpColors(darkBody, lightBody, value)
    Object.keys(panels).forEach(side => panels[side].color.lerpColors(darkColors[side], lightColors[side], value))
    if (keyLight.current) keyLight.current.intensity = 2.05 + value * .25
    if (fillLight.current) fillLight.current.intensity = 1.15 + value * .25
    if (ambient.current) ambient.current.intensity = .68 + value * .13
    if (!group.current || !visible || reduced) return

    if (!interacting.current) {
      idleTime.current += delta
      group.current.position.y = Math.sin(idleTime.current * 1.05) * .052
    }

    const move = activeMove.current
    if (move) {
      move.elapsed = Math.min(move.duration, move.elapsed + delta)
      const progress = move.elapsed / move.duration
      const eased = progress * progress * (3 - 2 * progress)
      move.rotation.setFromAxisAngle(axes[move.axis], move.direction * Math.PI / 2 * eased)
      move.affected.forEach(({ piece, position, orientation }) => {
        const node = nodes.current.get(piece.id)
        if (!node) return
        node.position.copy(position).applyQuaternion(move.rotation)
        node.quaternion.copy(move.rotation).multiply(orientation)
      })
      if (progress >= 1) {
        settleMove(move, nodes.current)
        activeMove.current = null
        wait.current = plan.current.length ? randomBetween(3, 5) : 6
      }
      return
    }

    if (interacting.current) return
    wait.current = Math.max(0, wait.current - delta)
    if (wait.current > 0) return
    if (!plan.current.length) plan.current = createPlan()
    const next = plan.current.shift()
    activeMove.current = {
      ...next,
      elapsed: 0,
      rotation: new THREE.Quaternion(),
      affected: cubies.current.filter(piece => piece.position.getComponent(axisIndex[next.axis]) === next.layer).map(piece => ({ piece, position: piece.position.clone(), orientation: piece.orientation.clone() })),
    }
  })

  const startDrag = () => {
    clearTimeout(resumeTimer.current)
    interacting.current = true
    setDragging(true)
  }
  const endDrag = () => {
    clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => { interacting.current = false; setDragging(false) }, 3000)
  }
  return <>
    <Reflections/>
    <ambientLight ref={ambient} intensity={.68}/>
    <hemisphereLight args={['#ffffff', '#666666', 1]}/>
    <directionalLight ref={keyLight} position={[5, 8, 7]} intensity={2.05}/>
    <directionalLight ref={fillLight} position={[-5, -2, -3]} intensity={1.15}/>
    <group ref={group} rotation={[.2, -.46, .04]} scale={1.09}>{pieces.map(position => <Cubie key={position.join(',')} position={position} register={register}/>)}</group>
    <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={.08} rotateSpeed={.55} autoRotate={!reduced && visible && !dragging} autoRotateSpeed={.22} onStart={startDrag} onEnd={endDrag} minDistance={5} maxDistance={12}/>
  </>
}

function supportsWebGL() {
  try { const canvas = document.createElement('canvas'); return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')) } catch { return false }
}

function StaticCube() {
  return <div className="cube-fallback" role="img" aria-label="Monochrome Rubik's Cube illustration"><div className="fallback-cube"><span className="fallback-face front"/><span className="fallback-face right"/><span className="fallback-face top"/></div></div>
}

export default function RubiksCube() {
  const reduced = useReducedMotion()
  const [canRender] = useState(() => typeof window !== 'undefined' && supportsWebGL())
  const [visible, setVisible] = useState(true)
  const stage = useRef(null)
  useEffect(() => {
    if (!stage.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => setVisible(entries[0]?.isIntersecting ?? true), { threshold: 0 })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])
  if (!canRender) return <StaticCube/>
  return <div className="blueprint-cube-widget"><div className="blueprint-cube-stage" ref={stage} role="img" aria-label="3D Rubik's Cube. Drag to rotate. The cube animates itself when idle."><Suspense fallback={<StaticCube/>}><Canvas dpr={[1, 1.5]} frameloop={visible && !reduced ? 'always' : 'demand'} camera={{ position: [6, 5, 7], fov: 39 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}><Cube reduced={reduced} visible={visible}/></Canvas></Suspense></div><p className="cube-instruction">Drag to rotate · Self-animating cube</p></div>
}

import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const coordinates = [-1, 0, 1]
const pieces = coordinates.flatMap(x => coordinates.flatMap(y => coordinates.map(z => [x, y, z])))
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

function Cube({ reduced, visible }) {
  const group = useRef(null)
  const keyLight = useRef(null)
  const fillLight = useRef(null)
  const ambient = useRef(null)
  const idleTime = useRef(0)
  const resumeTimer = useRef(null)
  const theme = useRef(document.documentElement.dataset.theme === 'light' ? 1 : 0)
  const blend = useRef(document.documentElement.dataset.theme === 'light' ? 1 : 0)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    const observer = new MutationObserver(() => { theme.current = document.documentElement.dataset.theme === 'light' ? 1 : 0 })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => { observer.disconnect(); clearTimeout(resumeTimer.current) }
  }, [])

  useFrame((_, delta) => {
    blend.current += (theme.current - blend.current) * (1 - Math.exp(-delta * 5))
    const value = blend.current
    bodyMaterial.color.lerpColors(darkBody, lightBody, value)
    Object.keys(panels).forEach(side => panels[side].color.lerpColors(darkColors[side], lightColors[side], value))
    if (keyLight.current) keyLight.current.intensity = 2.05 + value * .25
    if (fillLight.current) fillLight.current.intensity = 1.15 + value * .25
    if (ambient.current) ambient.current.intensity = .68 + value * .13
    if (!group.current || !visible || reduced || dragging) return
    idleTime.current += delta
    group.current.position.y = Math.sin(idleTime.current * 1.05) * .052
  })

  const startDrag = () => { clearTimeout(resumeTimer.current); setDragging(true) }
  const endDrag = () => { clearTimeout(resumeTimer.current); resumeTimer.current = setTimeout(() => setDragging(false), 650) }
  return <>
    <Reflections/>
    <ambientLight ref={ambient} intensity={.68}/>
    <hemisphereLight args={['#ffffff', '#666666', 1]}/>
    <directionalLight ref={keyLight} position={[5, 8, 7]} intensity={2.05}/>
    <directionalLight ref={fillLight} position={[-5, -2, -3]} intensity={1.15}/>
    <group ref={group} rotation={[.2, -.46, .04]} scale={1.09}>{pieces.map(([x, y, z]) => <group key={`${x},${y},${z}`} position={[x, y, z]}><mesh geometry={bodyGeometry} material={bodyMaterial}/>{faces.filter(([, index, value]) => [x, y, z][index] === value).map(([side, , , position, rotation]) => <mesh key={side} geometry={panelGeometry} material={panels[side]} position={position} rotation={rotation}/>)}</group>)}</group>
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
  return <div className="blueprint-cube-widget"><div className="blueprint-cube-stage" ref={stage} role="img" aria-label="3D Rubik's Cube. Drag to rotate."><Suspense fallback={<StaticCube/>}><Canvas dpr={[1, 1.5]} frameloop={visible && !reduced ? 'always' : 'demand'} camera={{ position: [6, 5, 7], fov: 39 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}><Cube reduced={reduced} visible={visible}/></Canvas></Suspense></div><p className="cube-instruction">Drag to rotate the cube.</p></div>
}

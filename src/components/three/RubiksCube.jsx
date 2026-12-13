import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const coords = [-1, 0, 1]
const pieces = coords.flatMap(x => coords.flatMap(y => coords.map(z => ({ x, y, z, key: `${x}${y}${z}` }))))
const faceGeometry = new THREE.PlaneGeometry(0.76, 0.76)
const material = {
  white: new THREE.MeshStandardMaterial({ color: '#e9e9e9', metalness: 0.38, roughness: 0.24 }),
  silver: new THREE.MeshStandardMaterial({ color: '#a5a5a5', metalness: 0.68, roughness: 0.28 }),
  charcoal: new THREE.MeshStandardMaterial({ color: '#343434', metalness: 0.42, roughness: 0.35 }),
}

function Sticker({ color, position, rotation }) {
  return <mesh geometry={faceGeometry} material={material[color]} position={position} rotation={rotation} />
}

function Cubie({ x, y, z }) {
  const body = <RoundedBox args={[0.98, 0.98, 0.98]} radius={0.075} smoothness={4}><meshStandardMaterial color="#101010" metalness={0.5} roughness={0.36} /></RoundedBox>
  return <group position={[x, y, z]}>
    {body}
    {x === 1 && <Sticker color="silver" position={[0.499, 0, 0]} rotation={[0, Math.PI / 2, 0]} />}
    {x === -1 && <Sticker color="silver" position={[-0.499, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />}
    {y === 1 && <Sticker color="white" position={[0, 0.499, 0]} rotation={[-Math.PI / 2, 0, 0]} />}
    {y === -1 && <Sticker color="charcoal" position={[0, -0.499, 0]} rotation={[Math.PI / 2, 0, 0]} />}
    {z === 1 && <Sticker color={(x + y) % 2 === 0 ? 'white' : 'silver'} position={[0, 0, 0.499]} rotation={[0, 0, 0]} />}
    {z === -1 && <Sticker color="charcoal" position={[0, 0, -0.499]} rotation={[0, Math.PI, 0]} />}
  </group>
}

function CubeScene() {
  const cube = useRef()
  const layer = useRef()
  const phase = useRef(0)
  useFrame((state, delta) => {
    if (!cube.current || !layer.current) return
    cube.current.rotation.y += delta * 0.085
    cube.current.rotation.x = THREE.MathUtils.lerp(cube.current.rotation.x, 0.05 + state.pointer.y * 0.09, 0.025)
    cube.current.rotation.z = THREE.MathUtils.lerp(cube.current.rotation.z, state.pointer.x * -0.07, 0.025)
    phase.current += delta
    const turn = Math.max(0, Math.sin((phase.current - 5) * 0.44))
    layer.current.rotation.x = turn * (Math.PI / 2)
  })
  return <>
    <ambientLight intensity={1.5} />
    <directionalLight position={[5, 7, 8]} intensity={3.4} color="#ffffff" />
    <directionalLight position={[-5, -2, -5]} intensity={1.25} color="#9b9b9b" />
    <pointLight position={[0, 2, -5]} intensity={30} color="#ffffff" />
    <group ref={cube} rotation={[0.05, -0.35, 0.08]} scale={0.88}>
      {pieces.filter(piece => piece.x !== 1).map(piece => <Cubie key={piece.key} {...piece} />)}
      <group ref={layer} position={[1, 0, 0]}>
        {pieces.filter(piece => piece.x === 1).map(piece => <group key={piece.key} position={[-1, 0, 0]}><Cubie {...piece} /></group>)}
      </group>
    </group>
    <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.4} maxPolarAngle={2.7} rotateSpeed={0.6} />
  </>
}

function supportsWebGL() {
  try { const canvas = document.createElement('canvas'); return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')) } catch { return false }
}

export default function RubiksCube() {
  const reduced = useReducedMotion()
  const [canRender] = useState(() => typeof window !== 'undefined' && supportsWebGL() && window.innerWidth > 600)
  if (reduced || !canRender) return <div className="cube-fallback" aria-label="Monochrome geometric cube illustration"><div className="fallback-cube"><span className="fallback-face front" /><span className="fallback-face right" /><span className="fallback-face top" /></div></div>
  return <div className="cube-canvas" aria-label="Interactive 3D Rubik's cube. Drag to rotate."><Suspense fallback={<div className="cube-fallback" />}><Canvas dpr={[1, 1.5]} camera={{ position: [5, 4, 7], fov: 39 }} gl={{ antialias: true, powerPreference: 'low-power' }}><CubeScene /></Canvas></Suspense></div>
}

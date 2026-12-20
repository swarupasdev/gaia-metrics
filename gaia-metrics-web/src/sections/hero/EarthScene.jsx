import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import EarthMesh from './Earth'

function EarthScene() {
  return (
    <div className="fixed inset-0 -z-0 h-screen w-screen bg-black">
      <Canvas
        camera={{
          position: [0, 0, 6.2],
          fov: 38,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.35} />

        <directionalLight
          position={[5, 3, 5]}
          intensity={2.5}
        />

        <Suspense fallback={null}>
          <EarthMesh />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default EarthScene
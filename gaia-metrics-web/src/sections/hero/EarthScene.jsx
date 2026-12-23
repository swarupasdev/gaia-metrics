import { Canvas, useThree } from '@react-three/fiber'
import { Suspense, useEffect } from 'react'
import { Stars } from '@react-three/drei'
import EarthMesh from './Earth'

function ResponsiveCamera() {
  const { camera, size } = useThree()

  useEffect(() => {
    const verticalFov = 38 * (Math.PI / 180)
    const radius = 2.5

    const verticalHalfAngle = verticalFov / 2

    const horizontalHalfAngle = Math.atan(
      Math.tan(verticalHalfAngle) * (size.width / size.height)
    )

    const limitingAngle = Math.min(
      verticalHalfAngle,
      horizontalHalfAngle
    )

    // Extra breathing room around the Earth.
    const margin = 1.18

    const distance =
      (radius / Math.tan(limitingAngle)) * margin

    camera.position.z = distance
    camera.fov = 38
    camera.aspect = size.width / size.height

    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])

  return null
}

function EarthScene() {
  return (
    <div className="fixed inset-0 -z-0 h-screen w-screen bg-black">
      <Canvas
        camera={{
          position: [0, 0, 8],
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
        <ResponsiveCamera />

        <Stars
          radius={10}
          depth={20}
          count={12000}
          factor={1.5}
          saturation={0}
          fade={false}
          speed={0.8}
        />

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
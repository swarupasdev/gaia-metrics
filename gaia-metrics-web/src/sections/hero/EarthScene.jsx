import { Canvas, useThree } from '@react-three/fiber'
import { Suspense, useEffect } from 'react'
import { Stars } from '@react-three/drei'
import EarthMesh from './Earth'

function ResponsiveCamera() {
  const { camera, size } = useThree()

  useEffect(() => {
    const isMobile = size.width < 768

    /*
      DESKTOP / LAPTOP
      Keep the original approved configuration exactly.
    */
    if (isMobile) {
      /*
        MOBILE
        Move the camera much farther away so the
        entire Earth is visible with black space
        around its complete circumference.
      */
      camera.position.z = 10.5
    } else {
      camera.position.z = 6.2
    }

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

        <ResponsiveCamera />

        {/* STAR FIELD */}
        <Stars
          radius={10}
          depth={20}
          count={8000}
          factor={1.15}
          saturation={0}
          fade={false}
          speed={0.1}
        />

        {/* LIGHTING */}
        <ambientLight intensity={0.35} />

        <directionalLight
          position={[5, 3, 5]}
          intensity={2.5}
        />

        {/* EARTH */}
        <Suspense fallback={null}>
          <EarthMesh />
        </Suspense>

      </Canvas>
    </div>
  )
}

export default EarthScene
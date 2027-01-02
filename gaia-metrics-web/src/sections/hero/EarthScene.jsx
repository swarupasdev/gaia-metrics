import { Canvas, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import { Stars } from '@react-three/drei'
import EarthMesh from './Earth'

function ResponsiveCamera() {
  const { camera, size } = useThree()

  useEffect(() => {
    const aspect = size.width / size.height

    if (aspect < 1) {
      // upright phones and tablets: move back until the whole
      // Earth (5 units wide, plus a margin) fits across the screen
      const halfFov = (38 / 2) * (Math.PI / 180)
      camera.position.z = 5.6 / (2 * Math.tan(halfFov) * aspect)
    } else {
      // laptop and desktop: the original view
      camera.position.z = 6.2
    }

    camera.fov = 38
    camera.aspect = size.width / size.height

    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])

  return null
}

function EarthScene() {
  const wrapperRef = useRef(null)
  const [onScreen, setOnScreen] = useState(true)

  // stop drawing the globe once it is scrolled out of sight
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting)
    )
    observer.observe(wrapperRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapperRef} className="h-full w-full bg-black">
      <Canvas
        frameloop={onScreen ? 'always' : 'never'}
        camera={{
          position: [0, 0, 6.2],
          fov: 38,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >

        <ResponsiveCamera />

        {/* STAR FIELD */}
        <Stars
          radius={50}
          depth={1}
          count={15000}
          factor={1}
          saturation={0}
          fade={false}
          speed={0.08}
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
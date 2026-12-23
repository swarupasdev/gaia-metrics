import { useMemo } from 'react'
import * as THREE from 'three'

function Starfield() {
  const stars = useMemo(() => {
    const count = 3500
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const radius = THREE.MathUtils.randFloat(18, 45)

      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(
        THREE.MathUtils.randFloatSpread(2)
      )

      positions[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta)

      positions[i * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta)

      positions[i * 3 + 2] =
        radius * Math.cos(phi)
    }

    return positions
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={stars.length / 3}
          array={stars}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#ffffff"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  )
}

export default Starfield
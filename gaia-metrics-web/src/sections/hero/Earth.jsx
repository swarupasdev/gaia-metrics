import { useEffect, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import {
  AdditiveBlending,
  Color,
  TextureLoader,
  SRGBColorSpace,
  BackSide,
  Vector3,
} from 'three'

function EarthMesh() {
  const earthRef = useRef(null)
  const cloudRef = useRef(null)
  const nightMaterialRef = useRef(null)

  const basePath = import.meta.env.BASE_URL

  const [
    earthTexture,
    normalTexture,
    nightTexture,
    cloudTexture,
  ] = useLoader(
    TextureLoader,
    [
      `${basePath}textures/earth/earth-albedo.jpg`,
      `${basePath}textures/earth/earth-normal.png`,
      `${basePath}textures/earth/earth-night.jpg`,
      `${basePath}textures/earth/earth-cloud.png`,
    ]
  )

  useEffect(() => {
    earthTexture.colorSpace = SRGBColorSpace
    nightTexture.colorSpace = SRGBColorSpace
    cloudTexture.colorSpace = SRGBColorSpace

    earthTexture.anisotropy = 16
    normalTexture.anisotropy = 16
    nightTexture.anisotropy = 16
    cloudTexture.anisotropy = 16
  }, [
    earthTexture,
    normalTexture,
    nightTexture,
    cloudTexture,
  ])

  useFrame((_, delta) => {
    if (!earthRef.current) return

    // Earth rotation
    earthRef.current.rotation.y += delta * 0.1

    // Independent cloud movement
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.008
    }
  })

  return (
    <group ref={earthRef}>

      {/* DAY / SURFACE EARTH */}
      <mesh>
        <sphereGeometry args={[2.5, 128, 128]} />

        <meshStandardMaterial
          map={earthTexture}
          normalMap={normalTexture}
          normalScale={[0.35, 0.35]}
          roughness={0.82}
          metalness={0}
        />
      </mesh>

      {/* NIGHT LIGHTS */}
      <mesh scale={[1.002, 1.002, 1.002]}>
        <sphereGeometry args={[2.5, 128, 128]} />

        <shaderMaterial
          ref={nightMaterialRef}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          uniforms={{
            uNightTexture: {
              value: nightTexture,
            },

            uSunDirection: {
              value: new Vector3(1, 0.25, 0.5).normalize(),
            },

            uNightIntensity: {
              value: 2.2,
            },

            uNightColor: {
              value: new Color('#ffd27a'),
            },
          }}

          vertexShader={`
            varying vec2 vUv;
            varying vec3 vWorldNormal;

            void main() {
              vUv = uv;

              vWorldNormal = normalize(
                mat3(modelMatrix) * normal
              );

              vec4 worldPosition =
                modelMatrix * vec4(position, 1.0);

              gl_Position =
                projectionMatrix *
                viewMatrix *
                worldPosition;
            }
          `}

          fragmentShader={`
            uniform sampler2D uNightTexture;
            uniform vec3 uSunDirection;
            uniform float uNightIntensity;
            uniform vec3 uNightColor;

            varying vec2 vUv;
            varying vec3 vWorldNormal;

            void main() {

              vec3 normal =
                normalize(vWorldNormal);

              float sunAmount =
                dot(normal, normalize(uSunDirection));

              float nightMask =
                1.0 - smoothstep(
                  -0.08,
                  0.18,
                  sunAmount
                );

              vec3 nightTexture =
                texture2D(
                  uNightTexture,
                  vUv
                ).rgb;

              float brightness =
                max(
                  max(nightTexture.r, nightTexture.g),
                  nightTexture.b
                );

              brightness =
                smoothstep(
                  0.02,
                  0.35,
                  brightness
                );

              float finalBrightness =
                brightness *
                nightMask *
                uNightIntensity *
                1.35;

              if (finalBrightness < 0.005) {
                discard;
              }

              vec3 finalColor =
                nightTexture *
                uNightColor *
                finalBrightness;

              gl_FragColor =
                vec4(
                  finalColor,
                  finalBrightness
                );
            }
          `}
        />
      </mesh>

      {/* CLOUD LAYER */}
      <mesh
        ref={cloudRef}
        scale={[1.014, 1.014, 1.014]}
      >
      <sphereGeometry args={[2.5, 128, 128]} />

      <shaderMaterial
       transparent
       depthWrite={false}
       uniforms={{
         uCloudTexture: {
           value: cloudTexture,
         },

         uSunDirection: {
           value: new Vector3(1, 0.25, 0.5).normalize(),
         },

         uCloudOpacity: {
           value: 0.10,
         },
       }}

        vertexShader={`
          varying vec2 vUv;
         varying vec3 vWorldNormal;

         void main() {
           vUv = uv;

           vWorldNormal = normalize(
             mat3(modelMatrix) * normal
           );

           vec4 worldPosition =
             modelMatrix * vec4(position, 1.0);

           gl_Position =
             projectionMatrix *
             viewMatrix *
             worldPosition;
          }
       `}

       fragmentShader={`
         uniform sampler2D uCloudTexture;
         uniform vec3 uSunDirection;
         uniform float uCloudOpacity;

         varying vec2 vUv;
         varying vec3 vWorldNormal;

         void main() {

           vec4 cloudTexture =
             texture2D(
               uCloudTexture,
               vUv
             );

           /*
            * The PNG contains the cloud information
            * in its alpha channel.
            */
    
           float cloudMask = cloudTexture.a;

           /*
            * Calculate how much sunlight
            * reaches the cloud layer.
            */
           vec3 normal =
             normalize(vWorldNormal);

           float sunAmount =
             dot(
               normal,
               normalize(uSunDirection)
             );

           /*
            * Clouds are strongest on the
            * daylight side and fade on
            * the night side.
            */
           float dayMask =
             smoothstep(
               -0.05,
               0.35,
               sunAmount
             );

           float finalAlpha =
             cloudMask *
             dayMask *
             uCloudOpacity;

           if (finalAlpha < 0.005) {
             discard;
           }

           gl_FragColor =
             vec4(
               vec3(1.0),
               finalAlpha
             );
         }
       `}
     />
      </mesh>

      {/* ATMOSPHERE */}
      <mesh scale={[1.018, 1.018, 1.018]}>
        <sphereGeometry args={[2.5, 128, 128]} />

        <meshBasicMaterial
          color="#4da6ff"
          transparent
          opacity={0.045}
          side={BackSide}
        />
      </mesh>

    </group>
  )
}

export default EarthMesh
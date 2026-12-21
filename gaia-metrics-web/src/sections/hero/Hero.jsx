import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import EarthScene from './EarthScene'
import gaiaGlobe from '../../assets/brand/final-logo-gaiametrics.png'

function Hero() {
  const heroRef = useRef(null)
  const earthRef = useRef(null)
  const logoRef = useRef(null)
  const titleRef = useRef(null)
  const taglineRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline()

      const titleText = 'GAIA METRICS'
      const taglineText = "Precision from Fisheye to Bird's eye view"

      // Start completely black
      gsap.set(earthRef.current, {
        opacity: 0,
      })

      gsap.set(logoRef.current, {
        opacity: 0,
        scale: 0.96,
      })

      gsap.set(titleRef.current, {
        opacity: 1,
      })

      gsap.set(taglineRef.current, {
        opacity: 1,
      })

      titleRef.current.textContent = ''
      taglineRef.current.textContent = ''

      // 1. Earth fades into the black screen
      timeline.to(earthRef.current, {
        opacity: 1,
        duration: 2.5,
        ease: 'power2.inOut',
      })

      // 2. Let the Earth breathe before the logo appears
      timeline.to({}, {
        duration: 1.2,
      })

      // 3. Globe logo fades in
      timeline.to(logoRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
      })

      // 4. GAIA METRICS types onto the screen
      const titleProgress = { value: 0 }

      timeline.to(titleProgress, {
        value: titleText.length,
        duration: 1.6,
        ease: 'none',
        onUpdate: () => {
          const count = Math.floor(titleProgress.value)
          titleRef.current.textContent = titleText.slice(0, count)
        },
      })

      // 5. Tagline types onto the screen
      const taglineProgress = { value: 0 }

      timeline.to(taglineProgress, {
        value: taglineText.length,
        duration: 2.8,
        ease: 'none',
        onUpdate: () => {
          const count = Math.floor(taglineProgress.value)
          taglineRef.current.textContent = taglineText.slice(0, count)
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* 3D Earth */}
      <div
        ref={earthRef}
        className="absolute inset-0"
      >
        <EarthScene />
      </div>

      {/* Branding */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="text-center text-white">

          {/* Globe Logo */}
          <div ref={logoRef}>
            <img
              src={gaiaGlobe}
              alt="GAIA METRICS"
              className="mx-auto h-32 w-auto object-contain"
            />
          </div>

          {/* Company Name */}
          <h1
            ref={titleRef}
            className="mt-4 min-h-[48px] text-4xl font-[Beatrix_Antiqua] tracking-[0.35em]"
          />

          {/* Tagline */}
          <p
            ref={taglineRef}
            className="mx-auto mt-1 min-h-[32px] w-[390px] max-w-[90vw] font-[IrisUPC] text-[21px] leading-none tracking-[0.10em] text-white/80"
          />

        </div>
      </div>
    </section>
  )
}

export default Hero
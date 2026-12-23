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

      // Initial state
      gsap.set(earthRef.current, {
        opacity: 0,
      })

      gsap.set(logoRef.current, {
        opacity: 0,
        scale: 0.985,
        y: 3,
        filter: 'brightness(0.45)',
      })

      gsap.set(titleRef.current, {
        opacity: 1,
      })

      gsap.set(taglineRef.current, {
        opacity: 1,
      })

      titleRef.current.textContent = ''
      taglineRef.current.textContent = ''

      // ------------------------------------------------
      // 1. EARTH
      // ------------------------------------------------

      timeline.to(earthRef.current, {
        opacity: 1,
        duration: 1.8,
        ease: 'power2.inOut',
      })

      // ------------------------------------------------
      // 2. EARTH HOLDS
      // ------------------------------------------------

      timeline.to({}, {
        duration: 1.0,
      })

      // ------------------------------------------------
      // 3. SMOOTH LOGO CREATION / REVEAL
      // ------------------------------------------------

      timeline.to(
        logoRef.current,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: 'brightness(1)',
          duration: 3.8,
          ease: 'power2.inOut',
        },
        '+=0.3'
      )

      // ------------------------------------------------
      // 4. GAIA METRICS — SLOW TYPEWRITER
      // ------------------------------------------------

      const titleProgress = { value: 0 }

      timeline.to(
        titleProgress,
        {
          value: titleText.length,
          duration: 2.8,
          ease: 'none',

          onUpdate: () => {
            const count = Math.floor(titleProgress.value)

            if (titleRef.current) {
              titleRef.current.textContent =
                titleText.slice(0, count)
            }
          },
        },
        '+=0.45'
      )

      // ------------------------------------------------
      // 5. TAGLINE — SLOWER TYPEWRITER
      // ------------------------------------------------

      const taglineProgress = { value: 0 }

      timeline.to(
        taglineProgress,
        {
          value: taglineText.length,
          duration: 5.5,
          ease: 'none',

          onUpdate: () => {
            const count = Math.floor(taglineProgress.value)

            if (taglineRef.current) {
              taglineRef.current.textContent =
                taglineText.slice(0, count)
            }
          },
        },
        '+=0.55'
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* 3D EARTH */}
      <div
        ref={earthRef}
        className="absolute inset-0"
      >
        <EarthScene />
      </div>

      {/* BRANDING */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="text-center text-white">

          {/* LOGO */}
          <div ref={logoRef}>
            <img
              src={gaiaGlobe}
              alt="GAIA METRICS"
              className="mx-auto h-32 w-auto object-contain"
              draggable="false"
            />
          </div>

          {/* COMPANY NAME */}
          <h1
            ref={titleRef}
            className="mt-4 min-h-[52px] text-[clamp(32px,3vw,52px)] font-[Beatrix_Antiqua] tracking-[0.30em]"
          />

          {/* TAGLINE */}
          <p
            ref={taglineRef}
            className="mx-auto mt-2 min-h-[36px] w-max max-w-[92vw] whitespace-nowrap font-[IrisUPC] text-[clamp(22px,1.7vw,30px)] leading-none tracking-[0.08em] text-white/85"
          />

        </div>
      </div>
    </section>
  )
}

export default Hero
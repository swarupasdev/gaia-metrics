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

      // Logo starts almost invisible
      gsap.set(logoRef.current, {
        opacity: 0,
        scale: 0.985,
        y: 4,
        filter: 'brightness(0.4)',
      })

      gsap.set(titleRef.current, {
        opacity: 1,
      })

      gsap.set(taglineRef.current, {
        opacity: 1,
      })

      titleRef.current.textContent = ''
      taglineRef.current.textContent = ''

      // --------------------------------------------------
      // 1. EARTH FADES IN
      // --------------------------------------------------

      timeline.to(earthRef.current, {
        opacity: 1,
        duration: 3.2,
        ease: 'power2.inOut',
      })

      // --------------------------------------------------
      // 2. EARTH HOLDS
      // --------------------------------------------------

      timeline.to({}, {
        duration: 1.8,
      })

      // --------------------------------------------------
      // 3. LOGO CREATES ITSELF
      // --------------------------------------------------

      timeline.to(logoRef.current, {
        opacity: 0.35,
        filter: 'brightness(0.75)',
        duration: 0.8,
        ease: 'power1.out',
      })

      timeline.to(logoRef.current, {
        opacity: 0.75,
        scale: 0.995,
        filter: 'brightness(1)',
        duration: 0.9,
        ease: 'power2.out',
      })

      timeline.to(logoRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: 'brightness(1)',
        duration: 1.1,
        ease: 'power2.inOut',
      })

      // --------------------------------------------------
      // 4. COMPANY NAME — SLOW TYPEWRITER
      // --------------------------------------------------

      const titleProgress = {
        value: 0,
      }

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

      // --------------------------------------------------
      // 5. TAGLINE — SLOW TYPEWRITER
      // --------------------------------------------------

      const taglineProgress = {
        value: 0,
      }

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
            />
          </div>

          {/* COMPANY NAME */}
          <h1
            ref={titleRef}
            className="
              gaia-title
              mt-4
              min-h-[48px]
              whitespace-nowrap
              text-4xl
              tracking-[0.35em]
            "
          />

          {/* TAGLINE */}
          <p
            ref={taglineRef}
            className="
              gaia-tagline
              mx-auto
              mt-1
              min-h-[34px]
              w-[390px]
              max-w-[92vw]
              text-[24px]
              leading-none
              tracking-[0.10em]
              text-white/80
            "
          />

        </div>
      </div>
    </section>
  )
}

export default Hero
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import EarthScene from './EarthScene'

function Hero() {
  const heroRef = useRef(null)
  const logoRef = useRef(null)
  const titleRef = useRef(null)
  const taglineRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline()

      timeline
        // Logo appears first
        .to(logoRef.current, {
          opacity: 1,
          duration: 1.2,
          ease: 'power2.out',
        })

        // Company name follows
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.4'
        )

        // Tagline appears last
        .to(
          taglineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.5'
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* 3D Earth */}
      <EarthScene />

      {/* Branding layer */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="text-center text-white">
          
          {/* Logo */}
          <div
            ref={logoRef}
            className="opacity-0"
          >
            LOGO
          </div>

          {/* Company name */}
          <h1
            ref={titleRef}
            className="mt-4 translate-y-5 text-4xl font-semibold tracking-[0.35em] opacity-0"
          >
            GAIA METRICS
          </h1>

          {/* Tagline */}
          <p
            ref={taglineRef}
            className="mt-4 translate-y-5 text-sm tracking-[0.25em] text-white/70 opacity-0"
          >
            Precision from Fisheye to Bird's eye view 
          </p>

        </div>
      </div>
    </section>
  )
}

export default Hero
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import EarthScene from '../hero/EarthScene'
import logo from '../../assets/brand/final-logo-gaiametrics.png'

gsap.registerPlugin(ScrollTrigger)

function AboutExperience() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.about-panel')

      gsap.set(panels, {
        opacity: 0,
        y: 45,
      })

      gsap.to(panels, {
        opacity: 1,
        y: 0,
        duration: 1.4,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.to(contentRef.current, {
        y: -35,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Earth — belongs to this section, Hero remains untouched */}
      <div className="absolute inset-0 z-0">
        <EarthScene />
      </div>

      {/* Dark cinematic treatment */}
      <div className="absolute inset-0 z-10 bg-black/45" />

      {/* Frosted glass atmosphere */}
      <div
        className="absolute inset-0 z-20"
        style={{
          background:
            'linear-gradient(90deg, rgba(3,25,21,0.68), rgba(3,25,21,0.42), rgba(3,25,21,0.68))',
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)',
        }}
      />

      <div
        ref={contentRef}
        className="relative z-30 mx-auto flex min-h-screen max-w-[1500px] items-center px-6 py-20 lg:px-12"
      >
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-[1fr_1.15fr_0.9fr]">

          {/* LEFT — BRAND */}
          <div
            className="
              about-panel
              flex min-h-[340px]
              flex-col justify-center
              border border-white/10
              bg-[#06251f]/65
              p-8
              shadow-2xl
              backdrop-blur-xl
              lg:min-h-[430px]
              lg:p-10
            "
          >
            <img
              src={logo}
              alt="GAIA METRICS"
              className="mb-8 h-20 w-auto object-contain object-left"
            />

            <h2
              className="
                font-[Beatrix_Antiqua]
                text-3xl
                tracking-[0.22em]
                text-white
                lg:text-4xl
              "
            >
              GAIA METRICS
            </h2>

            <p
              className="
                mt-4
                whitespace-nowrap
                font-['MontserratMedium']
                text-[11px]
                tracking-[0.12em]
                text-white/55
                lg:text-xs
              "
            >
              Precision from Fisheye to Bird's eye view
            </p>
          </div>

          {/* CENTER — ABOUT */}
          <div
            className="
              about-panel
              flex min-h-[340px]
              flex-col items-center justify-center
              border border-white/10
              bg-[#073026]/75
              px-8
              py-12
              text-center
              shadow-2xl
              backdrop-blur-xl
              lg:min-h-[430px]
              lg:px-12
            "
          >
            <p
              className="
                font-['MontserratMedium']
                text-[8px]
                uppercase
                tracking-[0.38em]
                text-emerald-100/55
              "
            >
              About GAIA Metrics
            </p>

            <h2
              className="
                mt-6
                font-['MontserratMedium']
                text-4xl
                leading-[0.95]
                tracking-[-0.045em]
                text-white
                lg:text-5xl
                xl:text-6xl
              "
            >
              About the
              <br />
              company
            </h2>

            <p
              className="
                mt-8
                max-w-[430px]
                font-['MontserratMedium']
                text-xs
                leading-6
                text-white/50
                lg:text-sm
              "
            >
              GAIA METRICS transforms complex spatial information
              into precise, usable intelligence.
            </p>
          </div>

          {/* RIGHT — COMPANY INFORMATION */}
          <div
            className="
              about-panel
              flex min-h-[340px]
              flex-col justify-center
              border border-white/10
              bg-[#06251f]/65
              p-8
              shadow-2xl
              backdrop-blur-xl
              lg:min-h-[430px]
              lg:p-10
            "
          >
            <p
              className="
                font-['MontserratMedium']
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-emerald-100/45
              "
            >
              GAIA METRICS
            </p>

            <h3
              className="
                mt-5
                font-['MontserratMedium']
                text-3xl
                leading-[1.02]
                tracking-[-0.04em]
                text-white/90
                lg:text-4xl
              "
            >
              Spatial intelligence
              <br />
              from the ground
              <br />
              to the sky.
            </h3>

            <div className="mt-9">
              <div className="flex items-center justify-between border-t border-white/10 py-4">
                <span className="font-['MontserratMedium'] text-[8px] uppercase tracking-[0.22em] text-white/30">
                  Established
                </span>

                <span className="font-['MontserratMedium'] text-xs text-white/60">
                  2026
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 py-4">
                <span className="font-['MontserratMedium'] text-[8px] uppercase tracking-[0.22em] text-white/30">
                  Location
                </span>

                <span className="font-['MontserratMedium'] text-xs text-white/60">
                  India
                </span>
              </div>

              <div className="flex items-center justify-between border-y border-white/10 py-4">
                <span className="font-['MontserratMedium'] text-[8px] uppercase tracking-[0.22em] text-white/30">
                  Focus
                </span>

                <span className="font-['MontserratMedium'] text-xs text-white/60">
                  Geospatial Technology
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default AboutExperience
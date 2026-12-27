import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import EarthScene from './EarthScene'
import gaiaGlobe from '../../assets/brand/final-logo-gaiametrics.png'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    number: '01',
    title: 'GIS Mapping',
    description:
      'Accurate spatial mapping and GIS solutions for planning, analysis and decision-making.',
  },
  {
    number: '02',
    title: 'LiDAR Processing',
    description:
      'Point-cloud processing, terrain modelling and high-precision elevation analysis.',
  },
  {
    number: '03',
    title: 'Drone Image Processing',
    description:
      'High-resolution aerial imagery processing for mapping, inspection and spatial analysis.',
  },
  {
    number: '04',
    title: 'Volume & Change Analysis',
    description:
      'Measure terrain, stockpile and site changes with accurate spatial intelligence.',
  },
  {
    number: '05',
    title: 'Web Maps & Dashboards',
    description:
      'Interactive spatial applications that turn complex geospatial data into usable information.',
  },
]

function Hero() {
  const pageRef = useRef(null)
  // const heroStageRef = useRef(null)

  const earthRef = useRef(null)

  const brandingRef = useRef(null)
  const logoRef = useRef(null)
  const brandingTextRef = useRef(null)
  const titleRef = useRef(null)
  const taglineRef = useRef(null)

  const glassRef = useRef(null)
  const earthDimRef = useRef(null)

  const threePanelsRef = useRef(null)
  const leftPanelRef = useRef(null)
  const aboutPanelRef = useRef(null)
  const detailsPanelRef = useRef(null)

  const servicesRef = useRef(null)
  const servicesVideoRef = useRef(null)
  const servicesOverlayRef = useRef(null)
  const servicesHeadingRef = useRef(null)
  const serviceCardsRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      const video = servicesVideoRef.current

      if (video) {
        video.muted = true
        video.setAttribute('playsinline', '')
  
        video.play().catch((error) => {
          console.warn('Background video could not autoplay:', error)
       })
      }
      const titleText = 'GAIA METRICS'
      const taglineText = "Precision from Fisheye to Bird's eye view"

      // ============================================================
      // INITIAL HERO STATE
      // ============================================================

      gsap.set(earthRef.current, {
        opacity: 0,
      })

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

      // ============================================================
      // ORIGINAL HERO INTRO
      // ============================================================

      const intro = gsap.timeline()

      intro.to(earthRef.current, {
        opacity: 1,
        duration: 3.2,
        ease: 'power2.inOut',
      })

      intro.to(
        {},
        {
          duration: 1.8,
        }
      )

      intro.to(logoRef.current, {
        opacity: 0.35,
        filter: 'brightness(0.75)',
        duration: 0.8,
        ease: 'power1.out',
      })

      intro.to(logoRef.current, {
        opacity: 0.75,
        scale: 0.995,
        filter: 'brightness(1)',
        duration: 0.9,
        ease: 'power2.out',
      })

      intro.to(logoRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: 'brightness(1)',
        duration: 1.1,
        ease: 'power2.inOut',
      })

      const titleProgress = {
        value: 0,
      }

      intro.to(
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

      const taglineProgress = {
        value: 0,
      }

      intro.to(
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

      // ============================================================
      // INITIAL SCROLL STATE
      // ============================================================

      gsap.set(glassRef.current, {
        opacity: 0,
      })

      gsap.set(earthDimRef.current, {
        opacity: 0,
      })

      gsap.set(threePanelsRef.current, {
        opacity: 0,
      })

      gsap.set(aboutPanelRef.current, {
        opacity: 0,
        x: 50,
      })

      gsap.set(detailsPanelRef.current, {
        opacity: 0,
        x: 50,
      })

      gsap.set(servicesRef.current, {
        y: '42vh',
        opacity: 0,
      })

      gsap.set(servicesVideoRef.current, {
        opacity: 0,
      })

      gsap.set(servicesOverlayRef.current, {
        opacity: 0,
      })

      gsap.set(servicesHeadingRef.current, {
        y: 35,
        opacity: 0,
      })

      gsap.set(serviceCardsRef.current, {
        y: 55,
        opacity: 0,
      })

      // ============================================================
      // MAIN CONTINUOUS SCROLL EXPERIENCE
      // ============================================================

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top top',
          end: '+=3000',
          scrub: 1.15,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // ============================================================
      // PHASE 1
      // EARTH → GLASS
      // ============================================================

      scrollTimeline.to(glassRef.current, {
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
      })

      scrollTimeline.to(
        earthDimRef.current,
        {
          opacity: 0.08,
          duration: 0.9,
          ease: 'power2.out',
        },
        '<'
      )

      // ============================================================
      // PHASE 2
      // ORIGINAL HERO BRANDING MOVES LEFT
      // ============================================================

      scrollTimeline.to(
        brandingRef.current,
        {
          x: () => {
          const branding = brandingRef.current
          const panel = leftPanelRef.current
          const logo = logoRef.current

          if (!branding || !panel || !logo) return 0

          const panelRect = panel.getBoundingClientRect()
          const logoRect = logo.getBoundingClientRect()

          const panelCenter =
            panelRect.left + panelRect.width / 2

          const logoCenter =
            logoRect.left + logoRect.width / 2

          return panelCenter - logoCenter - 100
          },

          y: () => -window.innerHeight * 0.32,

          scale: () =>
          window.innerWidth >= 1280
            ? 0.43
          : window.innerWidth >= 768
            ? 0.45
            : 0.48,

          transformOrigin: 'center center',

          duration: 1.8,
          ease: 'power3.inOut',
        },
        '-=0.15'
      )

      // ============================================================
      // BRANDING INTERNAL TRANSFORMATION
      // LOGO MOVES LEFT
      // TEXT MOVES TO THE RIGHT OF THE LOGO
      // ============================================================

      scrollTimeline.to(
        logoRef.current,
        {
          x: -120,
          duration: 1.2,
          ease: 'power3.inOut',
        },
        '-=1.2'
      )

      scrollTimeline.to(
        brandingTextRef.current,
        {
          x: 155,
          y: -125,
          duration: 1.2,
          ease: 'power3.inOut',
        },
        '<'
      )
      
      // ============================================================
      // PHASE 3
      // ABOUT + COMPANY PANELS APPEAR
      // ============================================================

      scrollTimeline.to(
        threePanelsRef.current,
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.4'
      )

      scrollTimeline.to(
        aboutPanelRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 1.25,
          ease: 'power3.out',
        },
        '-=0.6'
      )

      scrollTimeline.to(
        detailsPanelRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 1.25,
          ease: 'power3.out',
        },
        '-=1.0'
      )

      // ============================================================
      // PHASE 4
      // HOLD THE THREE-PANEL COMPOSITION
      // ============================================================

      scrollTimeline.to(
        {},
        {
          duration: 1.1,
        }
      )

      // ============================================================
      // PHASE 5
      // SERVICES ENTER DIRECTLY UNDER THE THREE PANELS
      // ============================================================

      scrollTimeline.to(
        servicesRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 1.8,
          ease: 'power3.out',
        }
      )

      // ============================================================
      // EARTH FADES / VIDEO BECOMES VISIBLE
      // ============================================================

      scrollTimeline.to(
        earthDimRef.current,
        {
          opacity: 0.55,
          duration: 1.4,
          ease: 'power2.out',
        },
        '<'
      )

      scrollTimeline.to(
        servicesVideoRef.current,
        {
          opacity: 0.70,
          duration: 1.5,
          ease: 'power2.out',
        },
        '<'
      )

      scrollTimeline.to(
        servicesOverlayRef.current,
        {
          opacity: 0.45,
          duration: 1.5,
          ease: 'power2.out',
        },
        '<'
      )

      // ============================================================
      // SERVICES HEADING
      // ============================================================

      scrollTimeline.to(
        servicesHeadingRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
        },
        '-=0.7'
      )

      // ============================================================
      // SERVICE CARDS
      // ============================================================

      scrollTimeline.to(
        serviceCardsRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'power3.out',
        },
        '-=0.75'
      )

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={pageRef}
      className="relative h-screen w-full overflow-hidden bg-black text-white"
    >

      {/* ============================================================
          EARTH
          ============================================================ */}

      <div
        ref={earthRef}
        className="absolute inset-0 z-0"
      >
        <EarthScene />
      </div>

      {/* ============================================================
          GLASS / EARTH SOFTENING
          ============================================================ */}

      <div
        ref={glassRef}
        className="
          pointer-events-none
          absolute
          inset-0
          z-10
          bg-transparent
          backdrop-blur-[1.5px]
        "
      />

      <div
        ref={earthDimRef}
        className="
          pointer-events-none
          absolute
          inset-0
          z-20
          bg-transparent
        "
      />

      {/* ============================================================
          HERO BRANDING
          THIS IS THE ORIGINAL ELEMENT THAT MOVES LEFT
          ============================================================ */}

      <div
        ref={brandingRef}
        className="
          pointer-events-none
          absolute
          inset-0
          z-50
          flex
          items-center
          justify-center
        "
      >
        <div className="text-center text-white">

          {/* LOGO */}

          <div ref={logoRef}>
            <img
              src={gaiaGlobe}
              alt="GAIA METRICS"
              className="
                mx-auto
                h-44
                w-auto
                object-contain
                md:h-63
              "
            />
          </div>

          {/* COMPANY NAME + TAGLINE */}

          <div ref={brandingTextRef}
            className="
            flex
            flex-col
            items-start
            text-left
            "
          >

          {/* COMPANY NAME */}

          <h1
            ref={titleRef}
            className="
              gaia-title
              mt-3
              min-h-[42px]
              whitespace-nowrap
              text-2xl
              tracking-[0.22em]
              md:mt-4
              md:min-h-[80px]
              md:text-4xl
              md:tracking-[0.35em]
            "
          />

          {/* TAGLINE */}

          <p
            ref={taglineRef}
            className="
              gaia-tagline
              
              mt-2
              min-h-[28px]
              w-max
              max-w-none
              whitespace-nowrap
              text-[18px]
              leading-none
              tracking-[0.04em]
              text-white/80
              md:mt-1
              md:min-h-[34px]
              md:text-[34px]
              md:tracking-[0.10em]
            "
          />
          </div>
        </div>
      </div>

      {/* ============================================================
          THREE-PANEL ABOUT STRIP
          ============================================================ */}

      <div
        ref={threePanelsRef}
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-[5vh]
          z-40
          flex
          justify-center
          px-[3vw]
        "
      >
        <div
          className="
            flex
            w-full
            max-w-[15000px]
            items-stretch
            justify-center
            gap-[5vw]
          "
        >

          {/* ========================================================
              LEFT PANEL
              THE ORIGINAL BRANDING MOVES HERE
              ======================================================== */}

          <div
            ref={leftPanelRef}
            className="
              relative
              flex
              h-[250px]
              w-[35%]
              items-center
              justify-center
              bg-cyan-950/[0.18]
              backdrop-blur-xl
            "
          />

          {/* ========================================================
              CENTER ABOUT PANEL
              ======================================================== */}

          <div
            ref={aboutPanelRef}
            className="
              flex
              h-[250px]
              w-[35%]
              flex-col
              items-center
              justify-center
              bg-cyan-950/[0.18]
              px-8
              text-center
              backdrop-blur-xl
            "
          >
            <p
              className="
                font-['MontserratMedium']
                text-[8px]
                uppercase
                tracking-[0.38em]
                text-cyan-200/55
              "
            >
              About GAIA METRICS
            </p>

            <h2
              className="
                mt-4
                font-[Beatrix_Antiqua]
                text-3xl
                leading-[0.95]
                tracking-[-0.025em]
                text-white
                md:text-4xl
              "
            >
              About the company
            </h2>

            <p
              className="
                mt-4
                max-w-[420px]
                font-['MontserratMedium']
                text-[10px]
                leading-5
                text-white/50
                md:text-xs
              "
            >
              GAIA METRICS transforms complex spatial
              information into precise, usable intelligence.
            </p>
          </div>

          {/* ========================================================
              RIGHT COMPANY PANEL
              ======================================================== */}

          <div
            ref={detailsPanelRef}
            className="
              flex
              h-[250px]
              w-[35%]
              flex-col
              justify-center
              bg-cyan-950/[0.18]
              px-7
              backdrop-blur-xl
            "
          >
            <p
              className="
                font-['MontserratMedium']
                text-[7px]
                uppercase
                tracking-[0.35em]
                text-cyan-200/50
              "
            >
              GAIA METRICS
            </p>

            <h3
              className="
                mt-3
                font-[Beatrix_Antiqua]
                text-2xl
                leading-[1]
                tracking-[-0.025em]
                text-white/90
                md:text-3xl
              "
            >
              Spatial intelligence
              <br />
              from the ground
              <br />
              to the sky.
            </h3>

            <div className="mt-4">

              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-t
                  border-white/[0.09]
                  py-2
                "
              >
                <span
                  className="
                    font-['MontserratMedium']
                    text-[7px]
                    uppercase
                    tracking-[0.22em]
                    text-white/30
                  "
                >
                  Established
                </span>

                <span
                  className="
                    font-['MontserratMedium']
                    text-[9px]
                    text-white/55
                  "
                >
                  2026
                </span>
              </div>

              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-t
                  border-white/[0.09]
                  py-2
                "
              >
                <span
                  className="
                    font-['MontserratMedium']
                    text-[7px]
                    uppercase
                    tracking-[0.22em]
                    text-white/30
                  "
                >
                  Location
                </span>

                <span
                  className="
                    font-['MontserratMedium']
                    text-[9px]
                    text-white/55
                  "
                >
                  India
                </span>
              </div>

              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-y
                  border-white/[0.09]
                  py-2
                "
              >
                <span
                  className="
                    font-['MontserratMedium']
                    text-[7px]
                    uppercase
                    tracking-[0.22em]
                    text-white/30
                  "
                >
                  Focus
                </span>

                <span
                  className="
                    font-['MontserratMedium']
                    text-[9px]
                    text-white/55
                  "
                >
                  Geospatial Technology
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ============================================================
          SERVICES
          THIS IS DIRECTLY UNDER THE THREE-PANEL COMPOSITION
          ============================================================ */}

      <section
        ref={servicesRef}
        className="
          absolute
          left-0
          top-[42vh]
          z-50
          w-full
          overflow-hidden
          px-[6vw]
          pb-24
        "
      >

        {/* VIDEO */}

        <video
          ref={servicesVideoRef}
          className="
            pointer-events-none
            absolute
            left-1/2
            top-0
            z-0
            h-[900px]
            w-[100vw]
            -translate-x-1/2
            object-cover
          "
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/geospatial.mp4"
            type="video/mp4"
          />
        </video>

        {/* VIDEO DARKENING */}

        <div
          ref={servicesOverlayRef}
          className="
            pointer-events-none
            absolute
            left-1/2
            top-0
            -z-10
            h-[900px]
            w-[100vw]
            -translate-x-1/2
            bg-[#031c16]/55
          "
        />

        {/* SERVICES CONTENT */}

        <div className="relative z-20 mx-auto max-w-[1100px]">

          <div
            ref={servicesHeadingRef}
            className="text-center"
          >
            <p
              className="
                font-['MontserratMedium']
                text-[8px]
                uppercase
                tracking-[0.40em]
                text-emerald-100/50
              "
            >
              Our capabilities
            </p>

            <h2
              className="
                mt-4
                font-['MontserratMedium']
                text-4xl
                leading-[0.95]
                tracking-[-0.045em]
                text-white
                md:text-5xl
              "
            >
              Turning spatial data
              <br />
              into intelligence.
            </h2>
          </div>

          {/* SERVICE CARDS */}

          <div
            ref={serviceCardsRef}
            className="
              mx-auto
              mt-10
              grid
              max-w-[900px]
              grid-cols-1
              gap-3
              md:grid-cols-2
            "
          >
            {services.map((service) => (
              <article
                key={service.number}
                className="
                  group
                  relative
                  min-h-[190px]
                  overflow-hidden
                  border
                  border-white/[0.11]
                  bg-gradient-to-br
                  from-[#effff6]/15
                  via-[#78d8ba]/10
                  to-[#167e68]/20
                  p-6
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:border-emerald-200/30
                "
              >

                {/* TOP LINE */}

                <div
                  className="
                    absolute
                    inset-x-0
                    top-0
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-emerald-100/40
                    to-transparent
                  "
                />

                {/* NUMBER */}

                <span
                  className="
                    font-['MontserratMedium']
                    text-[8px]
                    tracking-[0.25em]
                    text-white/30
                  "
                >
                  {service.number}
                </span>

                {/* TITLE */}

                <h3
                  className="
                    mt-10
                    font-['MontserratMedium']
                    text-xl
                    tracking-[-0.02em]
                    text-white
                  "
                >
                  {service.title}
                </h3>

                {/* DESCRIPTION */}

                <p
                  className="
                    mt-3
                    max-w-md
                    font-['MontserratMedium']
                    text-[10px]
                    leading-5
                    text-white/50
                  "
                >
                  {service.description}
                </p>

                {/* LEARN MORE */}

                <button
                  type="button"
                  className="
                    mt-5
                    flex
                    w-full
                    items-center
                    justify-between
                    border-t
                    border-white/[0.10]
                    pt-3
                    font-['MontserratMedium']
                    text-[8px]
                    uppercase
                    tracking-[0.22em]
                    text-white/55
                    transition-colors
                    duration-300
                    group-hover:text-white
                  "
                >
                  <span>Learn more</span>

                  <span
                    className="
                      text-sm
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  >
                    →
                  </span>
                </button>

              </article>
            ))}
          </div>

        </div>

      </section>

    </div>
  )
}

export default Hero
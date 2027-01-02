import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import EarthScene from './EarthScene'
import ServicesExperience from './ServicesExperience'
import ServicePage from './ServicePage'
import { services } from './servicesData'
import './Responsive.css'
import useSmoothScroll from './useSmoothScroll'
import gaiaGlobe from '../../assets/brand/final-logo-gaiametrics.png'

gsap.registerPlugin(ScrollTrigger)

// stops phones re-measuring every time the address bar slides in or out
ScrollTrigger.config({ ignoreMobileResize: true })

function HomePage() {
  const pageRef = useRef(null)
  useSmoothScroll()
  //const heroStageRef = useRef(null)

  const earthRef = useRef(null)

  const brandingRef = useRef(null)
  const logoRef = useRef(null)
  const titleRef = useRef(null)
  const taglineRef = useRef(null)

  const glassRef = useRef(null)
  const earthDimRef = useRef(null)

  const threePanelsRef = useRef(null)
  const leftPanelRef = useRef(null)
  const panelBrandRef = useRef(null)
  const logoImgRef = useRef(null)
  const panelLogoRef = useRef(null)
  const panelTitleRef = useRef(null)
  const panelTaglineRef = useRef(null)
  const aboutPanelRef = useRef(null)
  const detailsPanelRef = useRef(null)


  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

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

      // give the panel text the same letter spacing as the hero text,
      // so the two line up exactly when they swap
      const matchSpacing = () => {
        ;[
          [titleRef, panelTitleRef, true],
          [taglineRef, panelTaglineRef, false],
        ].forEach(([from, to, indent]) => {
          const style = window.getComputedStyle(from.current)
          const spacing =
            (parseFloat(style.letterSpacing) || 0) / parseFloat(style.fontSize)

          to.current.style.letterSpacing = `${spacing}em`
          if (indent) to.current.style.paddingLeft = `${spacing}em`
        })
      }

      matchSpacing()
      ScrollTrigger.addEventListener('refreshInit', matchSpacing)
      // measure again once the web fonts have arrived
      document.fonts?.ready.then(() => ScrollTrigger.refresh())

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

      gsap.set(panelBrandRef.current, {
        autoAlpha: 0,
      })

      gsap.set(aboutPanelRef.current, {
        opacity: 0,
        x: 50,
      })

      gsap.set(detailsPanelRef.current, {
        opacity: 0,
        x: 50,
      })

      // ============================================================
      // MAIN CONTINUOUS SCROLL EXPERIENCE
      // ============================================================

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top top',
          // shorter on phones and tablets so there is less swiping
          end: () => (window.innerWidth < 900 ? '+=3500' : '+=6000'),
          scrub: 1,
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
        ease: 'sine.out',
      })

      scrollTimeline.to(
        earthDimRef.current,
        {
          opacity: 0.08,
          duration: 0.9,
          ease: 'sine.out',
        },
        '<'
      )


      // ============================================================
      // PHASE 2
      // THE SAME LOGO, NAME AND TAGLINE TRAVEL INTO THE LEFT PANEL
      // ============================================================

      // centre of an element inside the hero, ignoring any animation on it
      const centre = (element) => {
        let x = element.offsetWidth / 2
        let y = element.offsetHeight / 2

        while (element && element !== pageRef.current) {
          x += element.offsetLeft
          y += element.offsetTop
          element = element.offsetParent
        }

        return { x, y }
      }

      const fontSize = (ref) =>
        parseFloat(window.getComputedStyle(ref.current).fontSize)

      const travel = (from, to, size, easeX, easeY, position) => {
        const moving = { duration: 2.6 }

        scrollTimeline.fromTo(
          from.current,
          { x: 0 },
          {
            ...moving,
            x: () => centre(to.current).x - centre(from.current).x,
            ease: easeX,
            immediateRender: false,
          },
          position
        )

        scrollTimeline.fromTo(
          from.current,
          { y: 0 },
          {
            ...moving,
            y: () => centre(to.current).y - centre(from.current).y,
            ease: easeY,
            immediateRender: false,
          },
          '<'
        )

        scrollTimeline.fromTo(
          from.current,
          { scale: 1 },
          { ...moving, scale: size, ease: 'sine.inOut', immediateRender: false },
          '<'
        )
      }

      // the logo leaves first, then the words rise up beside it,
      // so they do not cross over each other on the way
      travel(
        logoImgRef,
        panelLogoRef,
        () => panelLogoRef.current.offsetHeight / logoImgRef.current.offsetHeight,
        'power2.out',
        'power2.out',
        '-=0.15'
      )

      travel(
        titleRef,
        panelTitleRef,
        () => fontSize(panelTitleRef) / fontSize(titleRef),
        'sine.inOut',
        'power2.in',
        '<'
      )

      travel(
        taglineRef,
        panelTaglineRef,
        () => fontSize(panelTaglineRef) / fontSize(taglineRef),
        'sine.inOut',
        'power2.in',
        '<'
      )

      scrollTimeline.to(
        threePanelsRef.current,
        { opacity: 1, duration: 1.4, ease: 'sine.inOut' },
        '<0.8'
      )

      // both versions now sit exactly on top of each other: swap them
      scrollTimeline.to(panelBrandRef.current, { autoAlpha: 1, duration: 0.05 }, '>0.45')
      scrollTimeline.to(brandingRef.current, { autoAlpha: 0, duration: 0.05 }, '>')

      // ============================================================
      // PHASE 3
      // ABOUT + COMPANY PANELS APPEAR
      // ============================================================

      scrollTimeline.to(
        aboutPanelRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 1.25,
          ease: 'sine.out',
        },
        '-=0.6'
      )

      scrollTimeline.to(
        detailsPanelRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 1.25,
          ease: 'sine.out',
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

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })

      return () =>
        ScrollTrigger.removeEventListener('refreshInit', matchSpacing)
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="bg-black">
    <div
      ref={pageRef}
      className="hero-page relative h-screen w-full overflow-hidden bg-black text-white"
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
          HERO BRANDING: LOGO, NAME, TAGLINE STACKED IN THE CENTRE
          ============================================================ */}

      <div
        ref={brandingRef}
        className="
          pointer-events-none
          absolute
          inset-0
          z-50
          flex
          flex-col
          items-center
          justify-center
          text-center
          text-white
        "
      >
        <div ref={logoRef}>
          <img
            ref={logoImgRef}
            src={gaiaGlobe}
            alt="GAIA METRICS"
            className="hero-logo h-44 w-auto object-contain md:h-63"
          />
        </div>

        {/* min-h keeps the logo still while the text types in */}

        <h1
          ref={titleRef}
          style={{ lineHeight: 1, marginBottom: 0 }}
          className="
            hero-title
            gaia-title
            mt-6
            min-h-[1em]
            whitespace-nowrap
            pl-[0.22em]
            text-2xl
            tracking-[0.22em]
            md:pl-[0.35em]
            md:text-4xl
            md:tracking-[0.35em]
          "
        />

        <p
          ref={taglineRef}
          style={{ lineHeight: 1, marginTop: 12 }}
          className="
            hero-tagline
            gaia-tagline
            min-h-[1em]
            px-4
            text-[18px]
            tracking-[0.04em]
            text-white/80
            md:text-[28px]
            md:tracking-[0.10em]
          "
        />
      </div>

      {/* ============================================================
          THREE-PANEL ABOUT STRIP
          ============================================================ */}

      <div
        ref={threePanelsRef}
        className="
          hero-strip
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
            hero-row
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
              hero-panel hero-left
              flex
              h-[250px]
              w-[35%]
              items-center
              justify-center
              px-4
              bg-cyan-950/[0.18]
              backdrop-blur-xl
            "
          >
            <div
              ref={panelBrandRef}
              className="flex items-center gap-[1.2vw] text-left"
            >
              <img
                ref={panelLogoRef}
                src={gaiaGlobe}
                alt=""
                className="h-[clamp(56px,7vw,128px)] w-auto shrink-0 object-contain"
              />

              <div className="relative top-2">
                <p
                  ref={panelTitleRef}
                  className="hero-panel-title gaia-title w-fit whitespace-nowrap text-[clamp(13px,1.5vw,26px)] tracking-[0.22em] text-white">
                  GAIA METRICS
                </p>

                <p
                  ref={panelTaglineRef}
                  className="hero-panel-tagline gaia-tagline w-fit mt-2 whitespace-nowrap text-[clamp(11px,1.1vw,18px)] leading-snug tracking-[0.06em] text-white/80">
                  Precision from Fisheye to Bird&apos;s eye view
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================
              CENTER ABOUT PANEL
              ======================================================== */}

          <div
            ref={aboutPanelRef}
            className="
              hero-panel hero-about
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
              hero-panel hero-details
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


    </div>

      {/* pulled up so it rises to just under the three panels */}
      <div className="hero-pull relative z-10 -mt-[58vh]">
        <ServicesExperience />
      </div>
    </div>
  )
}

// shows a service page for /services-..., otherwise the home page
function Hero() {
  const path = window.location.pathname.replace(/\/$/, '')
  const service = services.find((item) => path === `/services-${item.slug}`)

  return service ? <ServicePage service={service} /> : <HomePage />
}

export default Hero
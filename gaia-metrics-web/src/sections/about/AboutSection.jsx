import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './AboutSection.css'

import gaiaGlobe from '../../assets/brand/final-logo-gaiametrics.png'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    number: '01',
    title: 'GIS Mapping',
    text: 'Accurate spatial mapping and GIS solutions for planning, analysis and decision-making.',
  },
  {
    number: '02',
    title: 'LiDAR Processing',
    text: 'Point-cloud processing, terrain modelling and high-precision elevation analysis.',
  },
  {
    number: '03',
    title: 'Drone Image Processing',
    text: 'High-resolution aerial imagery converted into orthomosaics, maps and measurable datasets.',
  },
  {
    number: '04',
    title: 'Volume & Change Analysis',
    text: 'Precise measurement of terrain, stockpiles, excavation and surface changes.',
  },
  {
    number: '05',
    title: 'Web Maps & Dashboards',
    text: 'Interactive maps and dashboards that turn complex spatial information into usable intelligence.',
  },
]

function AboutSection() {
  const sectionRef = useRef(null)
  const glassRef = useRef(null)

  const leftRef = useRef(null)
  const centerRef = useRef(null)
  const rightRef = useRef(null)

  const videoSectionRef = useRef(null)
  const videoRef = useRef(null)
  const servicesRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /*
      ============================================================
      1. INITIAL STATE
      ============================================================
      */

      gsap.set(glassRef.current, {
        opacity: 0,
      })

      gsap.set(leftRef.current, {
        x: 0,
        opacity: 1,
      })

      gsap.set(centerRef.current, {
        y: 80,
        opacity: 0,
      })

      gsap.set(rightRef.current, {
        x: 120,
        opacity: 0,
      })

      /*
      ============================================================
      2. EARTH → GLASS TRANSITION
      ============================================================
      */

      const transitionTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      })

      /*
      Glass layer slowly appears over the Earth.
      The Earth itself is NOT changed.
      */

      transitionTimeline.to(
        glassRef.current,
        {
          opacity: 1,
          duration: 0.35,
          ease: 'none',
        },
        0
      )

      /*
      LEFT SIDE:
      logo + company + tagline move smoothly toward left.
      */

      transitionTimeline.to(
        leftRef.current,
        {
          x: '-18vw',
          opacity: 0.95,
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0.05
      )

      /*
      CENTER:
      About content enters.
      */

      transitionTimeline.to(
        centerRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
        },
        0.18
      )

      /*
      RIGHT:
      company information enters from the right.
      */

      transitionTimeline.to(
        rightRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
        },
        0.25
      )

      /*
      ============================================================
      3. VIDEO SECTION PULL-UP
      ============================================================
      */

      gsap.fromTo(
        videoSectionRef.current,
        {
          yPercent: 18,
        },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: videoSectionRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: 1.1,
          },
        }
      )

      /*
      ============================================================
      4. VIDEO DARKEN / BLUR
      ============================================================
      */

      gsap.fromTo(
        videoRef.current,
        {
          opacity: 0.75,
          filter: 'blur(0px) brightness(0.75)',
          scale: 1.03,
        },
        {
          opacity: 0.48,
          filter: 'blur(2px) brightness(0.48)',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: videoSectionRef.current,
            start: 'top 70%',
            end: 'top 15%',
            scrub: 1,
          },
        }
      )

      /*
      ============================================================
      5. SERVICE CARDS
      ============================================================
      */

      gsap.fromTo(
        '.service-card',
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="about-experience"
    >
      {/* ========================================================
          GLASS TRANSITION OVER EXISTING EARTH
      ======================================================== */}

      <div className="about-transition">

        <div
          ref={glassRef}
          className="earth-glass-layer"
        >

          <div className="glass-tint" />

          {/* LEFT */}
          <div
            ref={leftRef}
            className="about-left"
          >
            <img
              src={gaiaGlobe}
              alt="GAIA METRICS"
              className="about-transition-logo"
            />

            <div className="about-left-text">
              <h2>GAIA METRICS</h2>

              <p>
                Precision from Fisheye to Bird's eye view
              </p>
            </div>
          </div>

          {/* CENTER */}
          <div
            ref={centerRef}
            className="about-center"
          >
            <span className="about-eyebrow">
              ABOUT GAIA METRICS
            </span>

            <h2>
              About the company
            </h2>

            <p>
              GAIA METRICS transforms complex spatial
              information into precise, usable intelligence.
            </p>
          </div>

          {/* RIGHT */}
          <div
            ref={rightRef}
            className="about-right"
          >
            <span className="info-label">
              GAIA METRICS
            </span>

            <h3>
              Spatial intelligence
              <br />
              from the ground
              <br />
              to the sky.
            </h3>

            <div className="company-details">

              <div>
                <span>ESTABLISHED</span>
                <strong>2026</strong>
              </div>

              <div>
                <span>LOCATION</span>
                <strong>India</strong>
              </div>

              <div>
                <span>FOCUS</span>
                <strong>Geospatial Technology</strong>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* ========================================================
          VIDEO + SERVICES
      ======================================================== */}

      <section
        ref={videoSectionRef}
        className="geospatial-section"
      >

        <div className="geospatial-video">

          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source
              src="/videos/geospatial-loop.mp4"
              type="video/mp4"
            />
          </video>

          <div className="video-green-gradient" />

          <div className="video-dark-overlay" />

        </div>

        <div className="geospatial-content">

          <div className="services-introduction">
            <span>
              OUR CAPABILITIES
            </span>

            <h2>
              Turning spatial data
              <br />
              into intelligence.
            </h2>
          </div>

          <div
            ref={servicesRef}
            className="services-grid"
          >

            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
              >

                <div className="service-card-top">

                  <span>
                    {service.number}
                  </span>

                  <span className="service-arrow">
                    ↗
                  </span>

                </div>

                <div className="service-card-body">

                  <h3>
                    {service.title}
                  </h3>

                  <p>
                    {service.text}
                  </p>

                </div>

                <button
                  type="button"
                  className="learn-more"
                >
                  Learn more
                  <span>→</span>
                </button>

              </article>
            ))}

          </div>

        </div>

      </section>

    </section>
  )
}

export default AboutSection
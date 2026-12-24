import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './AboutSection.css'

gsap.registerPlugin(ScrollTrigger)

import gaiaGlobe from '../../assets/brand/final-logo-gaiametrics.png'

const services = [
  {
    number: '01',
    title: 'GIS Mapping',
    description:
      'Transform spatial data into accurate, intelligent maps that support planning, analysis and decision-making.',
  },
  {
    number: '02',
    title: 'LiDAR Processing',
    description:
      'Process LiDAR point clouds into precise terrain models, elevation data and detailed 3D spatial information.',
  },
  {
    number: '03',
    title: 'Drone Image Processing',
    description:
      'Convert aerial drone imagery into high-resolution orthomosaics, maps, models and measurable spatial datasets.',
  },
  {
    number: '04',
    title: 'Volume & Change Analysis',
    description:
      'Measure terrain, stockpiles, excavation and surface changes with accurate spatial comparison and analysis.',
  },
  {
    number: '05',
    title: 'Web Maps & Dashboards',
    description:
      'Build interactive geospatial dashboards and web maps that make complex spatial information easy to understand.',
  },
]

function AboutSection() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const storyRef = useRef(null)
  const servicesRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* --------------------------------
         INITIAL STATES
      -------------------------------- */

      gsap.set(introRef.current, {
        opacity: 0,
        y: 100,
      })

      gsap.set(storyRef.current.children, {
        opacity: 0,
        y: 50,
      })

      gsap.set('.service-card', {
        opacity: 0,
        y: 100,
      })

      /* --------------------------------
         BACKGROUND VIDEO
      -------------------------------- */

      gsap.fromTo(
        videoRef.current,
        {
          opacity: 0,
          scale: 1.08,
        },
        {
          opacity: 0.42,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'top center',
            scrub: true,
          },
        }
      )

      /* --------------------------------
         ABOUT INTRO
      -------------------------------- */

      gsap.to(introRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: introRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      /* --------------------------------
         STORY TEXT
      -------------------------------- */

      gsap.to(storyRef.current.children, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.35,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })

      /* --------------------------------
         SERVICE CARDS
      -------------------------------- */

      gsap.to('.service-card', {
        opacity: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      /* --------------------------------
         CARD HOVER
      -------------------------------- */

      document
        .querySelectorAll('.service-card')
        .forEach((card) => {
          const arrow = card.querySelector('.service-arrow')

          card.addEventListener('mouseenter', () => {
            gsap.to(card, {
              y: -8,
              duration: 0.35,
              ease: 'power2.out',
            })

            gsap.to(arrow, {
              x: 6,
              duration: 0.3,
              ease: 'power2.out',
            })
          })

          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              y: 0,
              duration: 0.35,
              ease: 'power2.out',
            })

            gsap.to(arrow, {
              x: 0,
              duration: 0.3,
              ease: 'power2.out',
            })
          })
        })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="about-section"
    >
      {/* --------------------------------
          GEOSPATIAL VIDEO BACKGROUND
      -------------------------------- */}

      <div className="about-video-layer">
        <video
          ref={videoRef}
          className="about-video"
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

        <div className="about-video-overlay" />
      </div>

      {/* --------------------------------
          SPATIAL CONTENT
      -------------------------------- */}

      <div className="about-content">

        {/* --------------------------------
            INTRO / BRAND POSITION
        -------------------------------- */}

        <div
          ref={introRef}
          className="about-intro"
        >
          <div className="about-brand">

            <img
              src={gaiaGlobe}
              alt="GAIA METRICS"
              className="about-logo"
            />

            <div className="about-brand-text">

              <h2>
                GAIA METRICS
              </h2>

              <p>
                Precision from Fisheye to Bird's eye view
              </p>

            </div>
          </div>

          <div className="about-label">
            ABOUT GAIA METRICS
          </div>
        </div>

        {/* --------------------------------
            COMPANY STORY
        -------------------------------- */}

        <div
          ref={storyRef}
          className="about-story"
        >
          <span className="story-line">
            We transform complex spatial data
          </span>

          <span className="story-line">
            into information that can be understood,
          </span>

          <span className="story-line story-highlight">
            measured and acted upon.
          </span>

          <p className="story-description">
            GAIA METRICS combines geospatial intelligence,
            aerial imaging, LiDAR processing and modern
            web technologies to turn the physical world
            into precise digital information.
          </p>
        </div>

        {/* --------------------------------
            SERVICES
        -------------------------------- */}

        <div
          ref={servicesRef}
          className="services-area"
        >
          <div className="services-heading">

            <span>
              WHAT WE DO
            </span>

            <h3>
              Spatial intelligence,
              <br />
              built for the real world.
            </h3>

          </div>

          <div className="services-grid">

            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
              >
                <div className="service-top">

                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-arrow">
                    ↗
                  </span>

                </div>

                <div className="service-body">

                  <h4>
                    {service.title}
                  </h4>

                  <p>
                    {service.description}
                  </p>

                </div>

                <button
                  type="button"
                  className="learn-more"
                >
                  <span>
                    Learn more
                  </span>

                  <span>
                    →
                  </span>
                </button>

              </article>
            ))}

          </div>
        </div>

      </div>
    </section>
  )
}

export default AboutSection
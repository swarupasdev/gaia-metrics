import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './ServicePage.css'

gsap.registerPlugin(ScrollTrigger)

function ServicePage({ service }) {
  const pageRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${service.title} | GAIA METRICS`

    const ctx = gsap.context(() => {
      // heading appears after the video has had a moment on its own
      gsap.from('.intro', {
        autoAlpha: 0,
        y: 30,
        duration: 1,
        delay: 0.8,
        stagger: 0.25,
      })

      // each block appears as it is scrolled into view
      gsap.utils.toArray('.reveal').forEach((block) => {
        gsap.from(block, {
          autoAlpha: 0,
          y: 50,
          duration: 0.8,
          scrollTrigger: { trigger: block, start: 'top 88%' },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [service])

  return (
    <main ref={pageRef} className="sp">
      {/* BACKGROUND: this service's own looping video */}
      <div className="sp-bg">
        <video
          key={service.video}
          src={service.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      <div className="sp-content">
        <a href="/#services" className="sp-back">
          ← All services
        </a>

        <header className="sp-header">
          <p className="intro sp-small">GAIA METRICS</p>
          <h1 className="intro">{service.title}</h1>
          <p className="intro">{service.intro}</p>
          <p className="intro sp-small">Scroll for details ↓</p>
        </header>

        <div className="sp-grid">
          {service.items.map((item) => (
            <article key={item.name} className="reveal sp-panel">
              <h2>{item.name}</h2>
              <p>{item.detail}</p>
            </article>
          ))}

          {service.images.map(({ src, alt }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              onLoad={() => ScrollTrigger.refresh()}
              className="reveal sp-photo"
            />
          ))}
        </div>
      </div>
    </main>
  )
}

export default ServicePage

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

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
    <main ref={pageRef} className="min-h-screen bg-[#031c16] text-white">
      {/* BACKGROUND VIDEO: the second source is used until the first file exists */}
      <video
        key={service.slug}
        className="fixed inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={service.video} type="video/mp4" />
        <source src="/videos/geospatial.mp4" type="video/mp4" />
      </video>

      <div className="fixed inset-0 bg-[#021713]/60" />

      <div className="relative mx-auto max-w-5xl px-6 pb-24">
        <a
          href="/#services"
          className="inline-block pt-8 text-sm text-white/80 hover:text-white"
        >
          ← All services
        </a>

        <header className="flex min-h-[75vh] flex-col items-center justify-center text-center">
          <p className="intro text-xs uppercase tracking-[0.4em] text-emerald-100/70">
            GAIA METRICS
          </p>
          <h1 className="intro mt-6 text-4xl md:text-7xl">{service.title}</h1>
          <p className="intro mt-6 max-w-2xl text-lg leading-8 text-white/80">
            {service.intro}
          </p>
          <p className="intro mt-12 text-xs uppercase tracking-[0.3em] text-white/60">
            Scroll for details ↓
          </p>
        </header>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {service.items.map((item) => (
            <article
              key={item.name}
              className="reveal border border-white/15 bg-[#06231d]/70 p-7 backdrop-blur-md"
            >
              <h2 className="text-xl">{item.name}</h2>
              <p className="mt-3 text-sm leading-7 text-white/75">{item.detail}</p>
            </article>
          ))}
        </div>

        {service.images.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2">
            {service.images.map(({ src, alt }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                onLoad={() => ScrollTrigger.refresh()}
                className="reveal aspect-video w-full object-cover"
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default ServicePage

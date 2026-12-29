import { useEffect, useRef } from 'react'
import { services } from './servicesData'

const additionalServices = [
  'Drone flight planning and data capture',
  'Coordinate system transformation',
  'Data conversion (LAS, GeoTIFF, Shapefile, DXF, KML)',
  'Training and consulting',
]

function ServicesExperience() {
  const sectionRef = useRef(null)

  // coming back from a service page: return to the cards
  useEffect(() => {
    if (window.location.hash !== '#services') return
    const timer = setTimeout(() => sectionRef.current.scrollIntoView(), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-clip bg-black text-white">
      {/* VIDEO: stays on screen while the cards scroll over it */}
      <div className="pointer-events-none sticky top-0 -mb-[100vh] h-screen">
        <video
          className="h-full w-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/geospatial.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[#031c16]/45" />
      </div>

      <div className="relative px-[6vw] pb-24 pt-20">
        <div className="text-center">
          <p className="font-['MontserratMedium'] text-xs uppercase tracking-[0.4em] text-emerald-100/70">
            Our capabilities
          </p>

          <h2 className="mt-5 font-['MontserratMedium'] text-4xl leading-none tracking-[-0.045em] md:text-5xl">
            Turning spatial data
            <br />
            into intelligence.
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1100px] grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="flex min-h-[250px] flex-col border border-white/15 bg-gradient-to-br from-[#effff6]/15 via-[#78d8ba]/10 to-[#167e68]/25 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-emerald-200/40"
            >
              <span className="font-['MontserratMedium'] text-[10px] tracking-[0.25em] text-white/50">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="mt-8 font-['MontserratMedium'] text-xl">
                {service.title}
              </h3>

              <p className="mb-5 mt-3 font-['MontserratMedium'] text-xs leading-5 text-white/75">
                {service.description}
              </p>

              <a
                href={`/services-${service.slug}`}
                aria-label={`Learn more about ${service.title}`}
                className="mt-auto flex w-full items-center justify-between border-t border-white/15 pt-4 font-['MontserratMedium'] text-[10px] uppercase tracking-[0.22em] text-white/75 hover:text-white"
              >
                <span>Learn more</span>
                <span className="text-sm">→</span>
              </a>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-3 max-w-[1100px] border border-white/15 bg-[#031c16]/60 p-6 backdrop-blur-xl">
          <h3 className="font-['MontserratMedium'] text-xl">Additional Services</h3>

          <ul className="mt-4 grid grid-cols-1 gap-3 font-['MontserratMedium'] text-xs text-white/75 md:grid-cols-2">
            {additionalServices.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ServicesExperience

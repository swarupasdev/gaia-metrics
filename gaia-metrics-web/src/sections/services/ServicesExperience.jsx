import { useRef } from 'react'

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

function ServicesExperience() {
  const sectionRef = useRef(null)

  return (
    <section
      ref={sectionRef}
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#06231d]
        px-6
        py-32
        lg:px-[8vw]
      "
    >

      {/* BACKGROUND VIDEO */}

      <video
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          opacity-[0.18]
          blur-[2px]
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
        className="
          absolute
          inset-0
          bg-[#021713]/65
        "
      />

      {/* GREEN ATMOSPHERE */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_20%_50%,rgba(215,255,236,0.12),transparent_35%),radial-gradient(circle_at_80%_50%,rgba(45,190,153,0.12),transparent_40%)]
        "
      />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* SECTION INTRO */}

        <div className="mx-auto max-w-3xl text-center">

          <p
            className="
              font-['MontserratMedium']
              text-[10px]
              uppercase
              tracking-[0.4em]
              text-emerald-100/50
            "
          >
            Our capabilities
          </p>

          <h2
            className="
              mt-7
              font-['MontserratMedium']
              text-5xl
              leading-[0.95]
              tracking-[-0.05em]
              text-white
              md:text-6xl
              lg:text-7xl
            "
          >
            Turning spatial data
            <br />
            into intelligence.
          </h2>

        </div>

        {/* SERVICES */}

        <div
          className="
            mx-auto
            mt-24
            grid
            max-w-5xl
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
                min-h-[250px]
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-gradient-to-br
                from-[#effff6]/15
                via-[#78d8ba]/10
                to-[#167e68]/20
                p-7
                backdrop-blur-xl
                transition-all
                duration-500
                hover:border-emerald-200/30
                hover:from-[#effff6]/20
                hover:via-[#78d8ba]/15
                hover:to-[#167e68]/30
              "
            >

              {/* EDGE GLOW */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-x-0
                  top-0
                  h-px
                  bg-gradient-to-r
                  from-transparent
                  via-emerald-100/50
                  to-transparent
                "
              />

              <span
                className="
                  font-['MontserratMedium']
                  text-[10px]
                  tracking-[0.25em]
                  text-white/30
                "
              >
                {service.number}
              </span>

              <h3
                className="
                  mt-16
                  font-['MontserratMedium']
                  text-2xl
                  tracking-[-0.02em]
                  text-white
                "
              >
                {service.title}
              </h3>

              <p
                className="
                  mt-4
                  max-w-md
                  font-['MontserratMedium']
                  text-xs
                  leading-6
                  text-white/50
                "
              >
                {service.description}
              </p>

              <button
                type="button"
                className="
                  mt-7
                  flex
                  w-full
                  items-center
                  justify-between
                  border-t
                  border-white/10
                  pt-4
                  font-['MontserratMedium']
                  text-[10px]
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
  )
}

export default ServicesExperience
import { useRef, useState } from 'react'

const services = [
  {
    title: 'GIS Mapping',
    description:
      'Accurate spatial mapping and GIS solutions for planning, analysis and decision-making.',
    items: [
      'Custom map design and cartography',
      'Spatial analysis and site suitability',
      'Geodatabase design and data cleanup',
      'Parcel, zoning and infrastructure mapping',
      'Georeferencing and digitising of old maps',
    ],
  },
  {
    title: 'LiDAR Processing',
    description:
      'Point cloud processing, terrain modelling and high-precision elevation analysis.',
    items: [
      'Point cloud classification (ground, vegetation, buildings, power lines)',
      'DTM, DSM and canopy height models',
      'Contour and breakline extraction',
      'Tree detection and canopy metrics',
      'Power line corridor analysis',
    ],
  },
  {
    title: 'Drone Image Processing',
    description:
      'High-resolution aerial imagery processing for mapping, inspection and spatial analysis.',
    items: [
      'Orthomosaics',
      '3D models and point clouds',
      'Digital elevation models',
      'NDVI and multispectral crop health maps',
      'Thermal imaging analysis',
    ],
  },
  {
    title: 'Survey and Measurement',
    description:
      'Measure terrain, stockpile and site changes with accurate spatial intelligence.',
    items: [
      'Stockpile and volume calculation',
      'Cut and fill analysis',
      'Change detection across dates',
      'Ground control and accuracy reporting',
    ],
  },
  {
    title: 'Web GIS',
    description:
      'Interactive maps and dashboards that turn complex data into usable information.',
    items: [
      'Interactive web maps',
      'Client dashboards',
      'Data hosting and sharing portals',
    ],
  },
  {
    title: 'GeoAI and Machine Learning',
    description:
      'Machine learning that extracts, classifies and predicts from spatial data.',
    items: [
      'Automated feature extraction (buildings, roads, vegetation)',
      'AI-assisted point cloud classification and change detection',
      'Land use and land cover (LULC) classification',
      'Predictive spatial modelling and risk analysis',
      'Conversational Web GIS (AI map assistant)',
    ],
  },
]

const additionalServices = [
  'Drone flight planning and data capture',
  'Coordinate system transformation',
  'Data conversion (LAS, GeoTIFF, Shapefile, DXF, KML)',
  'Training and consulting',
]

function ServicesExperience() {
  const dialogRef = useRef(null)
  const [selected, setSelected] = useState(services[0])

  const openService = (service) => {
    setSelected(service)
    dialogRef.current.showModal()
  }

  const closeService = () => dialogRef.current.close()

  return (
    <section className="relative overflow-clip bg-black text-white">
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

              <button
                type="button"
                onClick={() => openService(service)}
                aria-label={`Learn more about ${service.title}`}
                className="mt-auto flex w-full cursor-pointer items-center justify-between border-t border-white/15 pt-4 font-['MontserratMedium'] text-[10px] uppercase tracking-[0.22em] text-white/75 hover:text-white"
              >
                <span>Learn more</span>
                <span className="text-sm">→</span>
              </button>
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

      {/* DETAILS POPUP: closes with the button, Esc or a click outside */}
      <dialog
        ref={dialogRef}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeService()
        }}
        aria-labelledby="service-title"
        className="m-auto max-h-[85vh] w-[min(92vw,620px)] overflow-y-auto overscroll-contain border border-emerald-200/25 bg-[#06231d] p-0 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-8">
          <h3 id="service-title" className="font-['MontserratMedium'] text-2xl">
            {selected.title}
          </h3>

          <ul className="mt-6 font-['MontserratMedium'] text-sm leading-6 text-white/85">
            {selected.items.map((item) => (
              <li key={item} className="border-t border-white/10 py-3">
                {item}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={closeService}
            className="mt-4 cursor-pointer border border-white/25 px-6 py-3 font-['MontserratMedium'] text-xs hover:bg-white/10"
          >
            Close
          </button>
        </div>
      </dialog>
    </section>
  )
}

export default ServicesExperience

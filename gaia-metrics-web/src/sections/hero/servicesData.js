// All text, videos and photos for the six services live here.
export const services = [
  {
    slug: 'gis-mapping',
    title: 'GIS Mapping',
    description:
      'Accurate spatial mapping and GIS solutions for planning, analysis and decision-making.',
    intro:
      'We turn location data into clear maps and reliable databases that support planning and everyday decisions.',
    video: '/videos/services/gis-mapping.mp4',
    // add photos like: { src: '/images/services/photo-1.jpg', alt: 'What the photo shows' }
    images: [],
    items: [
      {
        name: 'Custom map design and cartography',
        detail: 'Maps laid out for your audience and purpose, ready for print or screen.',
      },
      {
        name: 'Spatial analysis and site suitability',
        detail: 'Layers such as access, slope and land use are compared to find suitable locations.',
      },
      {
        name: 'Geodatabase design and data cleanup',
        detail: 'Scattered files are organised into a consistent, searchable database with errors corrected.',
      },
      {
        name: 'Parcel, zoning and infrastructure mapping',
        detail: 'Boundaries, land-use zones, roads and utilities mapped for planning and records.',
      },
      {
        name: 'Georeferencing and digitising of old maps',
        detail: 'Scanned maps are aligned to real coordinates and converted into editable data.',
      },
    ],
  },
  {
    slug: 'lidar-processing',
    title: 'LiDAR Processing',
    description:
      'Point cloud processing, terrain modelling and high-precision elevation analysis.',
    intro:
      'We process raw point clouds into terrain models, measurements and features you can work with.',
    video: '/videos/services/lidar-processing.mp4',
    // add photos like: { src: '/images/services/photo-1.jpg', alt: 'What the photo shows' }
    images: [],
    items: [
      {
        name: 'Point cloud classification (ground, vegetation, buildings, power lines)',
        detail: 'Each point is sorted into a class so that ground and objects can be analysed separately.',
      },
      {
        name: 'DTM, DSM and canopy height models',
        detail: 'Bare-earth, surface and vegetation height models built from classified points.',
      },
      {
        name: 'Contour and breakline extraction',
        detail: 'Contours and terrain edges such as ridges, drains and road edges for design work.',
      },
      {
        name: 'Tree detection and canopy metrics',
        detail: 'Individual trees located, with height and crown measurements.',
      },
      {
        name: 'Power line corridor analysis',
        detail: 'Lines and nearby vegetation or structures mapped to check clearances.',
      },
    ],
  },
  {
    slug: 'drone-image-processing',
    title: 'Drone Image Processing',
    description:
      'High-resolution aerial imagery processing for mapping, inspection and spatial analysis.',
    intro:
      'We convert aerial photographs into accurate maps, 3D models and condition reports.',
    video: '/videos/services/drone-image-processing.mp4',
    // add photos like: { src: '/images/services/photo-1.jpg', alt: 'What the photo shows' }
    images: [],
    items: [
      {
        name: 'Orthomosaics',
        detail: 'Overlapping photos combined into a single scaled, top-down image of your site.',
      },
      {
        name: '3D models and point clouds',
        detail: 'Three-dimensional reconstructions for viewing and measuring structures and terrain.',
      },
      {
        name: 'Digital elevation models',
        detail: 'Height data for slope, drainage and volume work.',
      },
      {
        name: 'NDVI and multispectral crop health maps',
        detail: 'Vegetation indices that highlight stressed or uneven areas of a field.',
      },
      {
        name: 'Thermal imaging analysis',
        detail: 'Temperature imagery used to spot hotspots and irregularities.',
      },
    ],
  },
  {
    slug: 'survey-and-measurement',
    title: 'Survey and Measurement',
    description:
      'Measure terrain, stockpile and site changes with accurate spatial intelligence.',
    intro:
      'We measure what is on your site, how much there is and what has changed.',
    video: '/videos/services/survey-and-measurement.mp4',
    // add photos like: { src: '/images/services/photo-1.jpg', alt: 'What the photo shows' }
    images: [],
    items: [
      {
        name: 'Stockpile and volume calculation',
        detail: 'Volumes of material piles for inventory and billing.',
      },
      {
        name: 'Cut and fill analysis',
        detail: 'Existing and design surfaces compared to show earth to remove or add.',
      },
      {
        name: 'Change detection across dates',
        detail: 'Surveys from different dates compared to show progress and movement.',
      },
      {
        name: 'Ground control and accuracy reporting',
        detail: 'Results checked against ground points, with the accuracy stated in a report.',
      },
    ],
  },
  {
    slug: 'web-gis',
    title: 'Web GIS',
    description:
      'Interactive maps and dashboards that turn complex data into usable information.',
    intro:
      'We put your maps online so that your team and clients can explore them in a browser.',
    video: '/videos/services/web-gis.mp4',
    // add photos like: { src: '/images/services/photo-1.jpg', alt: 'What the photo shows' }
    images: [],
    items: [
      {
        name: 'Interactive web maps',
        detail: 'Zoom, search and switch layers without installing software.',
      },
      {
        name: 'Client dashboards',
        detail: 'Key figures and maps together on one screen.',
      },
      {
        name: 'Data hosting and sharing portals',
        detail: 'A central place to store datasets and share them with the right people.',
      },
    ],
  },
  {
    slug: 'geoai-machine-learning',
    title: 'GeoAI and Machine Learning',
    description:
      'Machine learning that extracts, classifies and predicts from spatial data.',
    intro:
      'We use machine learning to extract, classify and predict from spatial data.',
    video: '/videos/services/geoai-machine-learning.mp4',
    // add photos like: { src: '/images/services/photo-1.jpg', alt: 'What the photo shows' }
    images: [],
    items: [
      {
        name: 'Automated feature extraction (buildings, roads, vegetation)',
        detail: 'Models detect buildings, roads and vegetation in imagery, followed by quality checks.',
      },
      {
        name: 'AI-assisted point cloud classification and change detection',
        detail: 'Faster sorting of point clouds and flagging of differences between surveys.',
      },
      {
        name: 'Land use and land cover (LULC) classification',
        detail: 'Imagery classified into categories such as built-up, crops, forest and water.',
      },
      {
        name: 'Predictive spatial modelling and risk analysis',
        detail: 'Spatial patterns used to estimate where problems or changes are likely.',
      },
      {
        name: 'Conversational Web GIS (AI map assistant)',
        detail: 'Ask questions in plain language and see the answer on the map.',
      },
    ],
  },
]

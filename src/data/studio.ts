export const photos = {
  hero: '/images/optimized/hero-960.webp',
  living: '/images/optimized/living-960.webp',
  dining: '/images/optimized/dining-960.webp',
  bedroom: '/images/optimized/bedroom-960.webp',
  kitchen: '/images/optimized/hero-960.webp',
  office: '/images/optimized/office-960.webp',
  hotel: '/images/optimized/hotel-960.webp',
  detail: '/images/optimized/dining-960.webp',
  material: '/images/optimized/bedroom-960.webp',
  lounge: '/images/optimized/living-960.webp'
}

export type Project = {
  slug: string
  title: string
  place: string
  category: 'Residential' | 'Hospitality' | 'Office' | 'Commercial'
  image: string
  description: string
  concept: string
  year: string
  size: string
  gallery: string[]
  before: string
}

export const projects: Project[] = [
  {
    slug: 'karen-residence',
    title: 'The Karen Residence',
    place: 'Karen, Nairobi',
    category: 'Residential',
    image: photos.living,
    description: 'A calm, layered family home shaped by natural textures, warm timber and considered proportions.',
    concept: 'An invitation to slow down. Local stone, tactile linen and smoked oak sit alongside collected pieces to create an easy rhythm between family life and quiet retreat.',
    year: '2025',
    size: '420 m²',
    gallery: [photos.living, photos.dining, photos.bedroom, photos.detail],
    before: photos.detail
  },
  {
    slug: 'westlands-penthouse',
    title: 'Westlands Penthouse',
    place: 'Westlands, Nairobi',
    category: 'Residential',
    image: photos.bedroom,
    description: 'A contemporary city retreat with tactile finishes and an understated palette.',
    concept: 'A softer take on city living: sculptural silhouettes, muted mineral tones and layered lighting turn a high-rise apartment into a grounded sanctuary.',
    year: '2025',
    size: '260 m²',
    gallery: [photos.bedroom, photos.living, photos.detail, photos.dining],
    before: photos.office
  },
  {
    slug: 'gather-house',
    title: 'The Gather House',
    place: 'Naivasha',
    category: 'Hospitality',
    image: photos.hotel,
    description: 'A welcoming hospitality space inspired by its landscape and the rhythm of slow living.',
    concept: 'A contemporary lodge that borrows its palette from the Rift Valley: ochre earth, weathered timber and tactile woven details frame generous shared spaces.',
    year: '2024',
    size: '18 suites',
    gallery: [photos.hotel, photos.dining, photos.living, photos.bedroom],
    before: photos.detail
  },
  {
    slug: 'form-function-offices',
    title: 'Form & Function Offices',
    place: 'Kilimani, Nairobi',
    category: 'Office',
    image: photos.office,
    description: 'A flexible workplace balancing focus, collaboration and a strong material identity.',
    concept: 'Work with intention. A restrained palette and adaptable furniture create distinct places for deep focus, generous collaboration and informal exchange.',
    year: '2024',
    size: '680 m²',
    gallery: [photos.office, photos.detail, photos.living, photos.dining],
    before: photos.hotel
  },
  {
    slug: 'coastal-table',
    title: 'Coastal Table',
    place: 'Nyali, Mombasa',
    category: 'Hospitality',
    image: photos.dining,
    description: 'A relaxed dining environment with natural finishes and a soft coastal character.',
    concept: 'A generous, sun-washed dining room where limewashed walls, cane and locally crafted timber evoke the coast without resorting to cliché.',
    year: '2023',
    size: '140 covers',
    gallery: [photos.dining, photos.hotel, photos.detail, photos.living],
    before: photos.bedroom
  },
  {
    slug: 'runda-family-kitchen',
    title: 'Runda Family Kitchen',
    place: 'Runda, Nairobi',
    category: 'Residential',
    image: photos.kitchen,
    description: 'A light-filled kitchen designed around everyday rituals and effortless entertaining.',
    concept: 'A working kitchen with a softer heart: natural oak, honed stone and carefully placed task lighting bring calm to the centre of a busy family home.',
    year: '2023',
    size: '76 m²',
    gallery: [photos.kitchen, photos.dining, photos.living, photos.detail],
    before: photos.hotel
  },
  {
    slug: 'ridgeway-house',
    title: 'Ridgeway House',
    place: 'Ridgeways, Nairobi',
    category: 'Commercial',
    image: photos.detail,
    description: 'A thoughtful guest residence balancing quiet luxury and the warmth of Kenyan craft.',
    concept: 'A welcoming arrival experience built from honest materials, crafted details and a warm, contemporary point of view.',
    year: '2022',
    size: '310 m²',
    gallery: [photos.detail, photos.living, photos.bedroom, photos.dining],
    before: photos.office
  }
]

export const services = [
  ['01', 'Residential Interior Design', 'Thoughtful homes shaped around the way you live, gather and recharge.'],
  ['02', 'Commercial Interior Design', 'Distinctive environments that express your brand and support your people.'],
  ['03', 'Space Planning', 'Intelligent layouts that make every square metre feel purposeful.'],
  ['04', 'Furniture & Joinery', 'Curated pieces and bespoke details selected for lasting character.'],
  ['05', 'Decoration & Styling', 'The final layers that bring warmth, personality and cohesion to a space.'],
  ['06', 'Renovation & Remodeling', 'Careful transformation, from the first measured drawing to the final finish.'],
  ['07', 'Lighting Design', 'Layered lighting that enhances mood, function and architectural detail.'],
  ['08', '3D Visualization', 'A clear, immersive view of your proposed space before work begins.']
] as const

export const studioTeam = [
  { name: 'Nia Kamau', role: 'Founder & Creative Director', image: '/images/optimized/team-nia-960.webp', bio: 'A Nairobi-based designer drawn to honest materials, expressive architecture and the small rituals that make a house a home.' },
  { name: 'Daniel Mwangi', role: 'Design Lead', image: '/images/optimized/team-daniel-960.webp', bio: 'Daniel brings a measured eye for spatial planning and a deep respect for the craft behind every finished detail.' },
  { name: 'Amara Otieno', role: 'Project & Sourcing Lead', image: '/images/optimized/team-amara-960.webp', bio: 'A thoughtful connector of makers, materials and people, Amara keeps each project moving with clarity and care.' }
]

export const testimonials = [
  { quote: 'Kemy understood how we wanted our home to feel before we had the words for it. Every decision feels like us.', name: 'Wanjiku & Peter', project: 'The Karen Residence' },
  { quote: 'The process was considered from the first conversation. Our guests notice the atmosphere the moment they arrive.', name: 'Amina Hassan', project: 'The Gather House' },
  { quote: 'They made a complex brief feel simple. The space now supports the way our team actually works.', name: 'David M.', project: 'Form & Function Offices' }
]

export const inspirationBoards = [
  { id: 'earth', title: 'Earth, softly', room: 'Living', mood: 'Warm minimalism', image: photos.living, colors: ['#c5a889', '#e9e1d5', '#6a5543'], note: 'Limewash · smoked oak · handwoven texture' },
  { id: 'coast', title: 'Coastal quiet', room: 'Bedroom', mood: 'Soft contemporary', image: photos.bedroom, colors: ['#d3c8b7', '#9caa9c', '#f1ede5'], note: 'Washed linen · pale timber · muted green' },
  { id: 'gather', title: 'A place to gather', room: 'Dining', mood: 'Modern heritage', image: photos.dining, colors: ['#8c7054', '#d2bca0', '#393b33'], note: 'Natural stone · warm bronze · tactile plaster' },
  { id: 'work', title: 'Calm focus', room: 'Workspace', mood: 'Organic modern', image: photos.office, colors: ['#b2a28a', '#d9d3c8', '#55564d'], note: 'Oak veneer · indirect light · quiet geometry' },
  { id: 'retreat', title: 'The slower suite', room: 'Hospitality', mood: 'Contemporary craft', image: photos.hotel, colors: ['#aa8968', '#ede4d6', '#5d554b'], note: 'Hand-finished timber · woven cane · soft shadow' },
  { id: 'ritual', title: 'Everyday ritual', room: 'Kitchen', mood: 'Warm modern', image: photos.kitchen, colors: ['#d5c6ae', '#9a7958', '#efebe3'], note: 'Honed stone · aged brass · natural oak' }
]

export const processStages = [
  { step: '01', title: 'Listen & understand', period: 'Week 01', detail: 'A thoughtful conversation about your people, place, priorities and budget. We visit the space and document what matters.', deliverable: 'Brief, site notes & measured survey' },
  { step: '02', title: 'Imagine the direction', period: 'Weeks 02–03', detail: 'We explore layouts, references and a clear design concept that gives the project its point of view.', deliverable: 'Concept direction & spatial plan' },
  { step: '03', title: 'Make the details', period: 'Weeks 04–06', detail: 'Materials, lighting, joinery and furniture are brought into a coordinated, buildable design package.', deliverable: 'Material palette & design documentation' },
  { step: '04', title: 'Bring it to life', period: 'Project dependent', detail: 'We coordinate suppliers, site teams and decisions with care so the finished space remains true to the vision.', deliverable: 'Procurement & project coordination' },
  { step: '05', title: 'Settle in', period: 'The final week', detail: 'The last layers are placed, the details are refined and your space is ready for its next chapter.', deliverable: 'Styling & handover' }
]

export const faqs = [
  { question: 'What is the first step to working with Kemy?', answer: 'Begin with a conversation. Tell us where you are, what you are hoping to change and when you would like to begin. We will arrange a discovery call and, if it feels like a good fit, a site visit.' },
  { question: 'Do you work outside Nairobi?', answer: 'Yes. We work across Kenya, including Mombasa, Naivasha and other locations. Travel and site coordination are discussed clearly during the initial project conversation.' },
  { question: 'Can you work with an existing architect or contractor?', answer: 'Absolutely. We collaborate with your existing team or can help coordinate the right specialists for the scope of work.' },
  { question: 'How much should I budget for an interior design project?', answer: 'Every brief is different. Our estimator offers an early planning range based on area and project scope; a tailored proposal follows once we understand the space and requirements.' },
  { question: 'Do you offer virtual consultations?', answer: 'Yes. For early conversations and select design scopes, we can work remotely. We will let you know where an in-person visit is important.' },
  { question: 'How long does a typical project take?', answer: 'A room refresh may take a few weeks to design, while a full home or hospitality project can take several months. Scope, procurement and construction timelines all influence the schedule.' }
]

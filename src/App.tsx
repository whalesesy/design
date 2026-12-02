import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, LazyMotion, MotionConfig, m } from 'framer-motion'
import { ArrowUpRight, Menu, X, MoveRight, Check, MapPin, Mail, Phone, ChevronDown, ArrowUp } from 'lucide-react'
import { photos, projects, services } from './data/studio'
import { TeamSection, TestimonialCarousel } from './components/StudioSocialProof'
import StudioImage from './components/StudioImage'

const BudgetEstimatorPage = lazy(() => import('./components/StudioFeatures').then(module => ({ default: module.BudgetEstimatorPage })))
const FaqPage = lazy(() => import('./components/StudioFeatures').then(module => ({ default: module.FaqPage })))
const InspirationPage = lazy(() => import('./components/StudioFeatures').then(module => ({ default: module.InspirationPage })))
const PortfolioPage = lazy(() => import('./components/StudioFeatures').then(module => ({ default: module.PortfolioPage })))
const ProcessPage = lazy(() => import('./components/StudioFeatures').then(module => ({ default: module.ProcessPage })))
const ProjectDetailPage = lazy(() => import('./components/StudioFeatures').then(module => ({ default: module.ProjectDetailPage })))
const loadMotionFeatures = () => import('./motionFeatures').then(module => module.default)
function Header() {
  const [open, setOpen] = useState(false)
  const [studioOpen, setStudioOpen] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const close = () => {
    setOpen(false)
    setStudioOpen(false)
    setExploreOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])
  return <header className="header">
    <Link to="/" className="brand" onClick={close}><span className="brand-mark">K</span><span>KEMY <small>INTERIOR STUDIO</small></span></Link>
    <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="primary-navigation" className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
      <NavLink to="/" onClick={close} className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink>
      <div className={`nav-dropdown ${studioOpen ? 'dropdown-open' : ''}`} onMouseEnter={() => setStudioOpen(true)} onMouseLeave={() => setStudioOpen(false)}>
        <button aria-expanded={studioOpen} onClick={() => setStudioOpen(value => !value)}>Our Studio <ChevronDown size={13}/></button>
        <div className="nav-submenu"><NavLink to="/about" onClick={close}>Our story</NavLink><NavLink to="/about#services" onClick={close}>Services overview</NavLink><NavLink to="/process" onClick={close}>Design process</NavLink><NavLink to="/faq" onClick={close}>FAQs</NavLink></div>
      </div>
      <NavLink to="/services" onClick={close} className={({isActive}) => isActive ? 'active' : ''}>Services</NavLink>
      <div className={`nav-dropdown ${exploreOpen ? 'dropdown-open' : ''}`} onMouseEnter={() => setExploreOpen(true)} onMouseLeave={() => setExploreOpen(false)}>
        <button aria-expanded={exploreOpen} onClick={() => setExploreOpen(value => !value)}>Explore <ChevronDown size={13}/></button>
        <div className="nav-submenu"><NavLink to="/portfolio" onClick={close}>Portfolio</NavLink><NavLink to="/inspiration" onClick={close}>Inspiration</NavLink><NavLink to="/budget-estimator" onClick={close}>Budget estimator</NavLink></div>
      </div>
      <Link to="/contact" className="nav-cta" onClick={close}>Book a consultation <ArrowUpRight size={15}/></Link>
    </nav>
  </header>
}

function Footer() {
  return <footer className="footer" aria-label="Site Footer">
    <div className="footer-top"><div><Link to="/" className="brand footer-brand" aria-label="Kemy Interior Studio Home"><span className="brand-mark">K</span><span>KEMY <small>INTERIOR STUDIO</small></span></Link><p>Considered spaces. Meaningful living.</p></div>
      <div className="footer-links"><span>EXPLORE</span><Link to="/about">Our story</Link><Link to="/services">Services</Link><Link to="/portfolio">Portfolio</Link><Link to="/inspiration">Inspiration</Link><Link to="/process">Our process</Link><Link to="/faq">FAQs</Link><Link to="/budget-estimator">Budget estimator</Link><Link to="/contact">Contact</Link></div>
      <div className="footer-links"><span>GET IN TOUCH</span><a href="mailto:hello@kemyinteriors.co.ke">hello@kemyinteriors.co.ke</a><a href="tel:+254700000000">+254 700 000 000</a><p>Nairobi, Kenya</p></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Kemy Interior Studio. All rights reserved.</span><Link to="/privacy">Privacy notice</Link><span>Designed with intention in Kenya.</span></div>
  </footer>
}
function ButtonLink({to, children, light=false}:{to:string;children:React.ReactNode;light?:boolean}) { return <Link className={light?'button button-light':'button'} to={to}>{children}<ArrowUpRight size={16}/></Link> }
function Eyebrow({children}:{children:React.ReactNode}) { return <div className="eyebrow"><span/>{children}</div> }

function Home() {
  return <>
    <section className="hero">
      <StudioImage className="hero-background" src={photos.hero} alt="Warm contemporary interior with natural timber and stone" width={1920} height={1080} sizes="100vw" priority/>
      <div className="hero-content"><Eyebrow>INTERIOR DESIGN · KENYA</Eyebrow><h1 className="hero-title">Spaces that<br/><em>tell your story.</em></h1><p className="hero-copy">We transform ordinary spaces into extraordinary experiences through thoughtful design, creativity and craftsmanship.</p><div className="hero-actions"><ButtonLink to="/portfolio" light>Explore our work</ButtonLink><a className="text-link light-link" href="#contact">Book a consultation <MoveRight size={17}/></a></div></div>
      <div className="hero-caption"><span>01 / 04</span><span>DESIGNED FOR LIVING</span><span>NAIROBI · KENYA</span></div>
    </section>
    <section className="intro section-wrap">
      <div className="intro-image"><StudioImage src={photos.living} alt="Warm contemporary living room with natural materials" width={1200} height={1500}/><span className="image-note">A considered approach to everyday living</span></div>
      <div className="intro-copy"><Eyebrow>THE KEMY APPROACH</Eyebrow><h2>Good design is felt<br/>as much as it is <em>seen.</em></h2><p className="large-copy">We believe the spaces around us shape the way we feel, connect and experience life. Our work brings together thoughtful planning, honest materials and a deep understanding of the people who inhabit each space.</p><ButtonLink to="/about">Discover our story</ButtonLink><div className="intro-number"><strong>01</strong><span>DESIGN WITH<br/>PURPOSE</span></div></div>
    </section>
    <section className="projects-section section-wrap">
      <div className="section-heading"><div><Eyebrow>SELECTED WORK</Eyebrow><h2>Spaces with a<br/><em>sense of place.</em></h2></div><ButtonLink to="/portfolio">View all projects</ButtonLink></div>
      <div className="project-grid">
        {projects.slice(0,4).map((p,i)=><Link to={`/portfolio/${p.slug}`} className={`project-card project-${i+1}`} key={p.title}><div className="project-image"><StudioImage src={p.image} alt={p.title} width={1400} height={1000}/><span className="project-arrow"><ArrowUpRight/></span></div><div className="project-meta"><div><h3>{p.title}</h3><p>{p.place}</p></div><span>{p.category}</span></div></Link>)}
      </div>
    </section>
    <section className="services-band"><div className="section-wrap services-inner"><div><Eyebrow>WHAT WE DO</Eyebrow><h2>Every detail has<br/><em>a purpose.</em></h2><p>From the first sketch to the finishing touches, we create cohesive spaces that are beautiful, functional and distinctly yours.</p><ButtonLink to="/services" light>Explore our services</ButtonLink></div><div className="service-list">{services.slice(0,5).map(([n,t])=><Link to="/services" key={n}><span>{n}</span><strong>{t}</strong><ArrowUpRight size={17}/></Link>)}</div></div></section>
    <section className="process section-wrap"><div className="process-heading"><Eyebrow>HOW WE WORK</Eyebrow><h2>A thoughtful process.<br/><em>A remarkable result.</em></h2></div><div className="process-grid">{[['01','Listen','We begin with a conversation about your space, needs, aspirations and budget.'],['02','Imagine','We develop the concept, spatial direction and material palette.'],['03','Bring to life','We coordinate the details, sourcing and execution with care.'],['04','Make it yours','We style, refine and hand over a space ready to be lived in.']].map(([n,t,d])=><div className="process-item" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div><Link to="/process" className="text-link process-more">Explore our process <MoveRight size={16}/></Link></section>
    <section className="quote-section"><StudioImage className="quote-background" src={photos.detail} alt="" width={1920} height={900}/><Eyebrow>THE KEMY PROMISE</Eyebrow><blockquote>“A beautiful space should feel like<br/>it could only ever belong to you.”</blockquote><span>KEMY INTERIOR STUDIO</span></section>
    <TestimonialCarousel/>
    <CTA contactAnchor/>
    <ContactSection/>
  </>
}
function CTA({ contactAnchor = false }: { contactAnchor?: boolean }) {
  return <section className="cta section-wrap"><div><Eyebrow>YOUR NEXT CHAPTER STARTS HERE</Eyebrow><h2>Ready to transform<br/><em>your space?</em></h2></div><div><p>Tell us what you're imagining. We'd love to help you bring it to life.</p>{contactAnchor ? <a className="button" href="#contact">Let's talk about your project <ArrowUpRight size={16}/></a> : <ButtonLink to="/contact">Let's talk about your project</ButtonLink>}</div></section>
}
function PageHero({label,title,italic,desc}:{label:string;title:string;italic:string;desc:string}){return <section className="page-hero section-wrap"><Eyebrow>{label}</Eyebrow><h1>{title}<br/><em>{italic}</em></h1><p>{desc}</p></section>}
const serviceImages = [photos.living, photos.office, photos.dining, photos.bedroom, photos.hotel, photos.detail, photos.kitchen, photos.hero]

function ServiceGrid({ id }: { id?: string }) {
  return <section id={id} className="section-wrap service-page-grid">{services.map(([number, title, description], index) => <article className="service-detail" key={number}>
    <div className="service-photo"><StudioImage src={serviceImages[index]} alt={`Interior design example for ${title}`} width={1400} height={950}/></div>
    <div className="service-detail-copy"><span>{number} / SERVICE</span><h2>{title}</h2><p>{description}</p><ul><li><Check size={15}/> A tailored design direction</li><li><Check size={15}/> Clear communication and planning</li><li><Check size={15}/> Thoughtful material and finish selection</li></ul><Link to="/contact" className="text-link">Discuss your project <MoveRight size={16}/></Link></div>
  </article>)}</section>
}

function Services() {
  return <><PageHero label="OUR SERVICES" title="Designed around" italic="the way you live." desc="A considered, end-to-end approach to creating spaces that work beautifully and feel unmistakably yours."/><ServiceGrid/><CTA/></>
}

function About() {
  return <>
    <PageHero label="OUR STORY" title="Spaces made" italic="meaningful." desc="Kemy Interior Studio is built on a simple belief: the best interiors are not simply styled, they are thoughtfully understood."/>
    <section className="section-wrap about-feature"><StudioImage className="about-feature-image" src={photos.detail} alt="Carefully curated contemporary interior" width={1200} height={1500}/><div><Eyebrow>OUR PHILOSOPHY</Eyebrow><h2>Rooted in place.<br/><em>Open to possibility.</em></h2><p>We bring together a love of architecture, materiality and everyday living to create spaces that feel both elevated and personal. Our approach is collaborative: we listen closely, ask better questions and make considered decisions at every stage.</p><p>Working across Kenya, we value local context, skilled craftsmanship and materials that bring depth and longevity to a space.</p></div></section>
    <section id="services" className="section-wrap">
      <div className="section-heading"><div><Eyebrow>OUR SERVICES</Eyebrow><h2>Thoughtful design,<br/><em>for every space.</em></h2></div><Link to="/services" className="text-link">View the services page <ArrowUpRight size={15}/></Link></div>
    </section>
    <ServiceGrid/>
    <section className="values-section"><div className="section-wrap"><Eyebrow>WHAT GUIDES US</Eyebrow><h2>Our values, in every detail.</h2><div className="values-grid">{[['01','People first','We design around the people who will use and love each space.'],['02','Purposeful choices','We value function, restraint and details that earn their place.'],['03','Craft and care','We respect materials, makers and the process of doing things well.']].map(([number, title, description])=><div key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></div>)}</div></div></section>
    <TeamSection/><CTA/>
  </>
}
type ContactForm = {
  name: string
  email: string
  phone: string
  location: string
  type: string
  budget: string
  date: string
  message: string
  consent: boolean
}

function ContactSection({ showEyebrow = true }: { showEyebrow?: boolean }) {
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', phone: '', location: '', type: 'Residential', budget: '', date: '', message: '', consent: false })

  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = event.target
    const value = target instanceof HTMLInputElement && target.type === 'checkbox' ? target.checked : target.value
    setForm(current => ({ ...current, [target.name]: value }))
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSent(false)
    if (!event.currentTarget.reportValidity()) return
    if (!form.consent) {
      setError('Please provide consent before submitting.')
      return
    }
    setSubmitting(true)
    await new Promise(resolve => window.setTimeout(resolve, 450))
    setForm({ name: '', email: '', phone: '', location: '', type: 'Residential', budget: '', date: '', message: '', consent: false })
    setSent(true)
    setSubmitting(false)
  }

  return <section id="contact" className="section-wrap contact-layout">
    <div className="contact-info">
      {showEyebrow && <Eyebrow>LET'S BEGIN</Eyebrow>}
      <h2>Start a<br/><em>conversation.</em></h2>
      <p>Share a little about your project and we'll be in touch to discuss the next steps.</p>
      <div className="contact-line"><Mail/><div><span>EMAIL</span><a href="mailto:hello@kemyinteriors.co.ke">hello@kemyinteriors.co.ke</a></div></div>
      <div className="contact-line"><Phone/><div><span>PHONE / WHATSAPP</span><a href="https://wa.me/254700000000" target="_blank" rel="noreferrer">+254 700 000 000</a></div></div>
      <div className="contact-line"><MapPin/><div><span>STUDIO</span><p>Nairobi, Kenya · Working across Kenya</p></div></div>
      <div className="contact-photo"><StudioImage src={photos.dining} alt="Welcoming dining space" width={1200} height={700}/></div>
    </div>
    <form className="contact-form" onSubmit={submit}>
      <div className="form-heading"><span>PROJECT ENQUIRY</span><p>Fields marked * are required.</p></div>
      <div className="form-row">
        <label>Full name *<input required name="name" maxLength={80} minLength={2} pattern="[A-Za-zÀ-ÿ .'-]+" value={form.name} onChange={update} autoComplete="name" placeholder="Your name"/></label>
        <label>Email address *<input required type="email" name="email" maxLength={254} value={form.email} onChange={update} autoComplete="email" placeholder="you@example.com"/></label>
      </div>
      <div className="form-row">
        <label>Phone number *<input required name="phone" maxLength={25} pattern="[0-9+() -]+" value={form.phone} onChange={update} autoComplete="tel" placeholder="+254 7XX XXX XXX"/></label>
        <label>Project location<input name="location" maxLength={120} value={form.location} onChange={update} autoComplete="address-level2" placeholder="e.g. Karen, Nairobi"/></label>
      </div>
      <div className="form-row">
        <label>Project type<select name="type" value={form.type} onChange={update}><option>Residential</option><option>Commercial</option><option>Hospitality</option><option>Office</option><option>Other</option></select></label>
        <label>Estimated budget (KES)<select name="budget" value={form.budget} onChange={update}><option value="">Select a range</option><option>Below KES 500,000</option><option>KES 500,000 – 1 million</option><option>KES 1 – 3 million</option><option>KES 3 – 5 million</option><option>KES 5 million+</option><option>Not sure yet</option></select></label>
      </div>
      <label>Preferred consultation date<input type="date" name="date" value={form.date} onChange={update} max="2100-12-31"/></label>
      <label>Tell us about your project *<textarea required name="message" rows={5} maxLength={2000} value={form.message} onChange={update} placeholder="A little about the space, what you need and what you're hoping to achieve..."/></label>
      <label className="consent-label"><input type="checkbox" name="consent" checked={form.consent} onChange={update}/> I consent to Kemy Interior Studio using these details to respond to this enquiry. *</label>
      <button className="button submit-button" type="submit" disabled={submitting}>{submitting ? 'Checking your details…' : 'Preview enquiry locally'} <ArrowUpRight size={16}/></button>
      {sent && <p className="form-success" role="status">Your details passed local validation. This preview does not send or store your enquiry.</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="privacy-note">Local demo only: contact details remain in this browser session and are not sent or saved. <Link to="/privacy">Privacy notice</Link></p>
    </form>
  </section>
}

function Contact() {
  return <><PageHero label="LET'S BEGIN" title="Tell us what" italic="you're imagining." desc="Whether you have a clear vision or are simply exploring possibilities, we'd love to hear from you."/><ContactSection showEyebrow={false}/></>
}
function Privacy(){
  return <>
    <PageHero label="PRIVACY" title="How we handle" italic="your information." desc="This notice explains what we collect through project enquiries and how it is used."/>
    <section className="section-wrap privacy-page">
      <h2>Information collected</h2>
      <p>The contact form is a frontend-only demonstration. The sample interaction validates your entries in this browser session and does not send or store them.</p>
      <h2>How it is used</h2>
      <p>Information entered in the local contact form is not transmitted to Kemy Interior Studio or any external service. You can contact the studio using the email and phone links when you are ready to make a real enquiry.</p>
      <h2>Security and retention</h2>
      <p>Form values remain in temporary page state and are cleared after the local preview. Do not enter sensitive personal information into this demonstration form.</p>
      <h2>Consent</h2>
      <p>Submitting the enquiry form requires your explicit consent. You may ask for your submitted details to be corrected or deleted by contacting hello@kemyinteriors.co.ke.</p>
    </section>
  </>
}

function LoadingScreen({ visible }: { visible: boolean }) {
  return <div className={visible ? 'loading-screen' : 'loading-screen loading-screen-hidden'} aria-label="Loading Kemy Interior Studio" role="status" aria-hidden={!visible}>
    <span className="loading-mark">K</span>
    <span className="loading-wordmark">KEMY <small>INTERIOR STUDIO</small></span>
    <span className="loading-track"><span/></span>
  </div>
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 560)
    window.addEventListener('scroll', updateVisibility, { passive: true })
    updateVisibility()
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])
  return <AnimatePresence>{visible && <m.button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><ArrowUp size={17}/></m.button>}</AnimatePresence>
}

const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Kemy Interior Studio | Interior Design in Kenya',
    description: 'Thoughtful, timeless interiors shaped around the people and places behind them. Explore Kemy Interior Studio’s work across Kenya.'
  },
  '/portfolio': {
    title: 'Interior Design Portfolio | Kemy Interior Studio',
    description: 'Explore residential, hospitality and workplace interior design projects by Kemy Interior Studio across Kenya.'
  },
  '/services': {
    title: 'Interior Design Services in Kenya | Kemy Interior Studio',
    description: 'Discover Kemy Interior Studio’s residential, commercial and hospitality interior design services.'
  },
  '/about': {
    title: 'About & Services | Kemy Interior Studio',
    description: 'Meet Kemy Interior Studio, explore our design approach and browse residential, commercial and hospitality services in Kenya.'
  },
  '/contact': {
    title: 'Contact Kemy Interior Studio | Start a Project',
    description: 'Tell Kemy Interior Studio about your interior design project in Kenya and begin a conversation with our team.'
  },
  '/inspiration': {
    title: 'Interior Design Inspiration | Kemy Interior Studio',
    description: 'Explore interior design moodboards, material palettes and room inspiration from Kemy Interior Studio.'
  },
  '/budget-estimator': {
    title: 'Interior Design Budget Estimator | KES',
    description: 'Estimate an indicative interior design project budget in Kenyan shillings with Kemy Interior Studio’s planning tool.'
  },
  '/process': {
    title: 'Our Interior Design Process | Kemy Interior Studio',
    description: 'Learn how Kemy Interior Studio takes an interior project from first conversation to finished space.'
  },
  '/faq': {
    title: 'Interior Design FAQs | Kemy Interior Studio',
    description: 'Find answers to common questions about Kemy Interior Studio’s interior design services and process.'
  },
  '/privacy': {
    title: 'Privacy Notice | Kemy Interior Studio',
    description: 'Read how Kemy Interior Studio handles information entered into the local project enquiry form.'
  }
}

function App(){
  const location=useLocation()
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 250)
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => {
    const projectSlug = location.pathname.startsWith('/portfolio/')
      ? location.pathname.slice('/portfolio/'.length)
      : ''
    const project = projects.find(item => item.slug === projectSlug)
    const metadata = project
      ? {
          title: `${project.title} Interior Design | Kemy Interior Studio`,
          description: project.description
        }
      : pageMetadata[location.pathname] ?? pageMetadata['/']
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
  }, [location.pathname])
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname])
  return <LazyMotion features={loadMotionFeatures}><MotionConfig reducedMotion="user"><>
    <LoadingScreen visible={loading}/>
    <Header/>
    <main key={location.pathname} className="page-transition">
      <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
        <Routes location={location}>
          <Route path="/" element={<Home/>}/>
          <Route path="/portfolio" element={<PortfolioPage/>}/>
          <Route path="/portfolio/:slug" element={<ProjectDetailPage/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/inspiration" element={<InspirationPage/>}/>
          <Route path="/budget-estimator" element={<BudgetEstimatorPage/>}/>
          <Route path="/process" element={<ProcessPage/>}/>
          <Route path="/faq" element={<FaqPage/>}/>
          <Route path="/privacy" element={<Privacy/>}/>
          <Route path="*" element={<Home/>}/>
        </Routes>
      </Suspense>
    </main>
    <Footer/>
    <a className="whatsapp" href="https://wa.me/254700000000?text=Hello%20Kemy%20Interior%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" aria-label="Chat with Kemy on WhatsApp"><Phone size={18}/><span>Let's chat</span></a>
    <BackToTop/>
  </></MotionConfig></LazyMotion>
}
export default App

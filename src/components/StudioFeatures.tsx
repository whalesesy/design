import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Maximize2, Minus, Plus, Search, X } from 'lucide-react'
import { faqs, inspirationBoards, processStages, projects } from '../data/studio'
import StudioImage from './StudioImage'

const formatKes = (value: number) => new Intl.NumberFormat('en-KE', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0
}).format(value)

function PageIntro({ label, title, italic, copy }: { label: string; title: string; italic: string; copy: string }) {
  return <section className="page-hero section-wrap feature-intro">
    <span className="eyebrow"><span />{label}</span>
    <h1>{title}<br/><em>{italic}</em></h1>
    <p>{copy}</p>
  </section>
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <m.div
    className={className}
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, ease: 'easeOut' }}
  >{children}</m.div>
}

function ImageLightbox({ images, startAt, onClose }: { images: string[]; startAt: number; onClose: () => void }) {
  const [index, setIndex] = useState(startAt)
  const closeButton = useRef<HTMLButtonElement>(null)
  const previous = () => setIndex(current => (current - 1 + images.length) % images.length)
  const next = () => setIndex(current => (current + 1) % images.length)

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    closeButton.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll<HTMLButtonElement>('.lightbox button:not([disabled])'))
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [onClose, images.length])

  return <m.div className="lightbox" role="dialog" aria-modal="true" aria-label="Project image gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => {
    if (event.target === event.currentTarget) onClose()
  }}>
    <button ref={closeButton} className="lightbox-close" onClick={onClose} aria-label="Close gallery"><X/></button>
    {images.length > 1 && <button className="lightbox-arrow lightbox-prev" onClick={previous} aria-label="Previous image"><ChevronLeft/></button>}
    <StudioImage className="lightbox-image" src={images[index]} alt={`Project gallery image ${index + 1} of ${images.length}`} width={1600} height={1100} sizes="100vw"/>
    {images.length > 1 && <button className="lightbox-arrow lightbox-next" onClick={next} aria-label="Next image"><ChevronRight/></button>}
    <span className="lightbox-count">{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
  </m.div>
}

function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const [position, setPosition] = useState(52)
  return <div className="comparison">
    <StudioImage className="comparison-after" src={after} alt={`${title} after the design transformation`} width={1600} height={1100} sizes="100vw"/>
    <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
      <StudioImage src={before} alt={`${title} before the design transformation`} width={1600} height={1100} sizes="100vw"/>
    </div>
    <span className="comparison-label comparison-label-before">BEFORE</span>
    <span className="comparison-label comparison-label-after">AFTER</span>
    <div className="comparison-divider" style={{ left: `${position}%` }} aria-hidden="true"><span><ChevronLeft size={14}/><ChevronRight size={14}/></span></div>
    <label className="sr-only" htmlFor="comparison-range">Reveal the finished design</label>
    <input id="comparison-range" className="comparison-range" type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Reveal before and after images"/>
  </div>
}

export function PortfolioPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const categories = ['All', 'Residential', 'Hospitality', 'Office', 'Commercial']
  const results = useMemo(() => projects.filter(project => {
    const matchesCategory = category === 'All' || project.category === category
    const haystack = `${project.title} ${project.place} ${project.category} ${project.description}`.toLowerCase()
    return matchesCategory && haystack.includes(query.trim().toLowerCase())
  }), [category, query])

  return <>
    <PageIntro label="SELECTED WORK" title="Spaces with" italic="a sense of place." copy="Explore a selection of homes, hospitality spaces and workplaces shaped by the people and places behind them."/>
    <section className="section-wrap feature-section portfolio-feature">
      <div className="portfolio-controls">
        <label className="portfolio-search"><Search size={16}/><span className="sr-only">Search projects</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects, places or spaces" maxLength={80}/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label>
        <div className="filters" aria-label="Filter projects by category">{categories.map(item => <button key={item} className={category === item ? 'filter active-filter' : 'filter'} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </div>
      <p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? 'project' : 'projects'}</p>
      {results.length ? <div className="portfolio-grid feature-project-grid">{results.map((project, index) => <Reveal className={`feature-project-card feature-project-${index % 2}`} key={project.slug}>
        <article>
          <button className="feature-project-image" onClick={() => setLightboxIndex(index)} aria-label={`Open ${project.title} image in full-screen gallery`}><StudioImage src={project.image} alt={project.title} width={1400} height={1000}/><span className="feature-project-view">VIEW IMAGE <Maximize2 size={15}/></span></button>
          <Link to={`/portfolio/${project.slug}`} aria-label={`Explore ${project.title} project`}>
            <div className="project-meta"><div><h3>{project.title}</h3><p>{project.place}</p></div><span>{project.category}</span></div>
            <p className="project-description">{project.description}</p>
            <span className="feature-detail-link">EXPLORE PROJECT <ArrowUpRight size={14}/></span>
          </Link>
        </article>
      </Reveal>)}</div> : <div className="empty-results"><p>No projects match that search.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters <ArrowRight size={15}/></button></div>}
      <p className="sample-note">Selected imagery is illustrative; project details are representative studio samples.</p>
    </section>
    <AnimatePresence>{lightboxIndex !== null && <ImageLightbox images={results.map(project => project.image)} startAt={lightboxIndex} onClose={() => setLightboxIndex(null)}/>}</AnimatePresence>
  </>
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  if (!project) return <section className="section-wrap not-found"><h1>Project not found.</h1><Link to="/portfolio" className="text-link">Return to the portfolio <ArrowRight size={16}/></Link></section>

  const related = projects.filter(item => item.slug !== project.slug && item.category === project.category).slice(0, 2)
  return <>
    <section className="project-detail-hero">
      <StudioImage className="project-detail-background" src={project.image} alt="" width={1920} height={1080} sizes="100vw" priority/>
      <Link to="/portfolio" className="detail-back"><ArrowLeft size={15}/> ALL PROJECTS</Link>
      <div><span className="eyebrow"><span/>{project.category} · {project.place}</span><h1>{project.title}</h1><p>{project.description}</p></div>
      <span className="detail-hero-caption">{project.year} <i/> KENYA</span>
    </section>
    <section className="section-wrap project-story">
      <div><span className="eyebrow"><span/>THE DESIGN CONCEPT</span><h2>Rooted in place.<br/><em>Made for living.</em></h2></div>
      <div className="project-story-copy"><p>{project.concept}</p><p>Every finish and proportion was considered in conversation with the people who use this space. The result is a thoughtful balance of atmosphere, function and enduring materiality.</p></div>
    </section>
    <section className="section-wrap detail-facts">
      <div><span>LOCATION</span><strong>{project.place}</strong></div><div><span>PROJECT TYPE</span><strong>{project.category}</strong></div><div><span>COMPLETED</span><strong>{project.year}</strong></div><div><span>SCALE</span><strong>{project.size}</strong></div>
    </section>
    <section className="section-wrap detail-gallery">
      {project.gallery.map((image, index) => <button key={`${project.slug}-${image}`} className={`detail-gallery-image detail-gallery-${index}`} onClick={() => setLightboxIndex(index)} aria-label={`Open image ${index + 1} in full-screen gallery`}>
        <StudioImage src={image} alt={`${project.title} interior view ${index + 1}`} width={1400} height={1000}/><span><Maximize2 size={16}/></span>
      </button>)}
    </section>
    <section className="section-wrap comparison-section"><div className="section-heading"><div><span className="eyebrow"><span/>THE TRANSFORMATION</span><h2>From first look<br/><em>to feeling at home.</em></h2></div><p>Drag the slider to explore the before and after.</p></div><BeforeAfterSlider before={project.before} after={project.image} title={project.title}/></section>
    {related.length > 0 && <section className="projects-section related-projects"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow"><span/>MORE TO EXPLORE</span><h2>In the same<br/><em>spirit.</em></h2></div><Link className="text-link" to="/portfolio">All projects <ArrowRight size={16}/></Link></div><div className="project-grid">{related.map(item => <Link key={item.slug} to={`/portfolio/${item.slug}`} className="project-card"><div className="project-image"><StudioImage src={item.image} alt={item.title} width={1400} height={1000}/></div><div className="project-meta"><div><h3>{item.title}</h3><p>{item.place}</p></div><span>{item.category}</span></div></Link>)}</div></div></section>}
    <AnimatePresence>{lightboxIndex !== null && <ImageLightbox images={project.gallery} startAt={lightboxIndex} onClose={() => setLightboxIndex(null)}/>}</AnimatePresence>
  </>
}

export function InspirationPage() {
  const [room, setRoom] = useState('All')
  const [saved, setSaved] = useState<string[]>([])
  const rooms = ['All', ...new Set(inspirationBoards.map(board => board.room))]
  const boards = inspirationBoards.filter(board => room === 'All' || board.room === room)
  const toggleSaved = (id: string) => setSaved(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])

  return <>
    <PageIntro label="THE KEMY JOURNAL" title="Find your" italic="design direction." copy="A small library of material stories, colour notes and room moods to help you imagine what home could feel like."/>
    <section className="section-wrap feature-section inspiration-section">
      <div className="inspiration-toolbar"><div><span className="eyebrow"><span/>ROOM MOODBOARDS</span><p>Choose the rooms and references that speak to you.</p></div><label className="room-filter">Explore by room <select value={room} onChange={event => setRoom(event.target.value)}>{rooms.map(item => <option key={item}>{item}</option>)}</select></label></div>
      <div className="moodboard-grid">{boards.map((board, index) => <Reveal className="moodboard-card" key={board.id}>
        <div className="moodboard-image"><StudioImage src={board.image} alt={`${board.title} ${board.room.toLowerCase()} moodboard`} width={1400} height={1000}/><button className={saved.includes(board.id) ? 'save-moodboard is-saved' : 'save-moodboard'} onClick={() => toggleSaved(board.id)} aria-pressed={saved.includes(board.id)}>{saved.includes(board.id) ? <Check size={15}/> : <Plus size={15}/>} {saved.includes(board.id) ? 'ADDED TO YOUR BOARD' : 'ADD TO YOUR BOARD'}</button></div>
        <div className="moodboard-meta"><div><span>{board.room} · {board.mood}</span><h2>{board.title}</h2></div><div className="swatches" aria-label={`Palette ${board.colors.join(', ')}`}>{board.colors.map(color => <span key={color} style={{ backgroundColor: color }}/>)}</div></div>
        <p>{board.note}</p>
      </Reveal>)}</div>
      <div className="saved-board" aria-live="polite"><span>{saved.length} {saved.length === 1 ? 'reference' : 'references'} in your board</span><button className="text-link" onClick={() => setSaved([])} disabled={saved.length === 0}>Clear board <X size={14}/></button></div>
      <div className="inspiration-cta"><p>Found a direction you love? We can make it yours.</p><Link className="button" to="/contact">Start a conversation <ArrowUpRight size={16}/></Link></div>
    </section>
  </>
}

type EstimateScope = 'Styling refresh' | 'Full-service residential' | 'Renovation & remodeling' | 'Commercial interior'
const rates: Record<EstimateScope, [number, number]> = {
  'Styling refresh': [15000, 30000],
  'Full-service residential': [45000, 90000],
  'Renovation & remodeling': [75000, 150000],
  'Commercial interior': [35000, 80000]
}

export function BudgetEstimatorPage() {
  const [area, setArea] = useState(100)
  const [scope, setScope] = useState<EstimateScope>('Full-service residential')
  const [contingency, setContingency] = useState(true)
  const [showBreakdown, setShowBreakdown] = useState(false)
  const [copied, setCopied] = useState(false)
  const [minRate, maxRate] = rates[scope]
  const minimum = Math.round(area * minRate * (contingency ? 1.1 : 1))
  const maximum = Math.round(area * maxRate * (contingency ? 1.1 : 1))
  const midpoint = Math.round((minimum + maximum) / 2)

  const copyEstimate = async () => {
    const summary = `${scope} estimate for ${area} m²: ${formatKes(minimum)}–${formatKes(maximum)}`
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setShowBreakdown(true)
    }
  }

  return <>
    <PageIntro label="A USEFUL FIRST STEP" title="A clearer sense" italic="of investment." copy="Use this planning tool to explore an early budget range for your project. It is an estimate, not a quotation."/>
    <section className="section-wrap feature-section estimator-section">
      <div className="estimator-layout">
        <div className="estimator-controls">
          <span className="eyebrow"><span/>YOUR PROJECT</span>
          <label className="estimator-label">What are you planning?
            <select value={scope} onChange={event => { setScope(event.target.value as EstimateScope); setShowBreakdown(false) }}>
              {Object.keys(rates).map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <div className="area-control"><div><label htmlFor="area-range">Approximate area</label><strong>{area} m²</strong></div><input id="area-range" type="range" min="20" max="500" step="5" value={area} onChange={event => setArea(Number(event.target.value))}/><div className="range-ends"><span>20 m²</span><span>500 m²</span></div></div>
          <label className="estimate-check"><input type="checkbox" checked={contingency} onChange={event => setContingency(event.target.checked)}/> Include a 10% planning allowance</label>
          <p className="estimator-disclaimer">Indicative planning range based on typical project scopes in Kenya. Final costs depend on site conditions, specifications, procurement and project brief.</p>
        </div>
        <div className="estimate-result" aria-live="polite"><span className="eyebrow"><span/>YOUR INDICATIVE RANGE</span><p className="estimate-value">{formatKes(minimum)} <i>—</i> {formatKes(maximum)}</p><p>Approx. midpoint <strong>{formatKes(midpoint)}</strong></p><div className="estimate-rule"/><div className="estimate-breakdown"><span>Area</span><strong>{area} m²</strong><span>Scope</span><strong>{scope}</strong><span>Allowance</span><strong>{contingency ? '10% included' : 'Not included'}</strong></div><button className="text-link" onClick={() => setShowBreakdown(current => !current)} aria-expanded={showBreakdown}>{showBreakdown ? 'Hide estimate notes' : 'How is this estimated?'} <ChevronDown size={15}/></button>{showBreakdown && <p className="estimate-note">This local sample estimator multiplies your area by a typical per-square-metre planning range for the selected scope. It does not account for specific finishes or site conditions.</p>}<button className="button estimate-copy" onClick={copyEstimate}>{copied ? 'Copied estimate' : 'Copy this estimate'} {copied ? <Check size={16}/> : <ArrowUpRight size={16}/>}</button></div>
      </div>
      <div className="estimator-cta"><p>Ready to make the estimate specific to your space?</p><Link to="/contact" className="text-link">Tell us about your project <ArrowRight size={16}/></Link></div>
    </section>
  </>
}

export function ProcessPage() {
  return <>
    <PageIntro label="HOW WE WORK" title="Considered at" italic="every step." copy="A clear, collaborative journey from first conversation to the moment you settle into your finished space."/>
    <section className="section-wrap feature-section process-page">
      <div className="process-page-intro"><p>Good work takes good listening. We keep the process personal, transparent and shaped around your project—not a one-size-fits-all checklist.</p><span>01 — 05 <ArrowDown size={15}/></span></div>
      <div className="timeline">{processStages.map(stage => <m.article className="timeline-stage" key={stage.step} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .6, delay: .04 }}>
        <div className="timeline-marker"><span>{stage.step}</span></div>
        <div className="timeline-content"><div className="timeline-title"><span>{stage.period}</span><h2>{stage.title}</h2></div><p>{stage.detail}</p><div className="timeline-deliverable"><Check size={15}/> {stage.deliverable}</div></div>
      </m.article>)}</div>
      <div className="process-end"><span className="eyebrow"><span/>THE FINISHED SPACE</span><h2>Designed with you.<br/><em>Made to be lived in.</em></h2><Link to="/contact" className="button">Begin your project <ArrowUpRight size={16}/></Link></div>
    </section>
  </>
}

export function FaqPage() {
  const [open, setOpen] = useState<number | null>(0)
  return <>
    <PageIntro label="GOOD TO KNOW" title="A few helpful" italic="answers." copy="Every project is different. Here are some things clients often ask before we begin."/>
    <section className="section-wrap feature-section faq-page">
      <div className="faq-side-note"><span className="eyebrow"><span/>THE DETAILS</span><h2>Clear answers.<br/><em>Thoughtful work.</em></h2><p>If you have a question that is not covered here, we would be happy to talk it through.</p><Link className="text-link" to="/contact">Ask us directly <ArrowRight size={15}/></Link></div>
      <div className="faq-list">{faqs.map((item, index) => <div className={open === index ? 'faq-item faq-open' : 'faq-item'} key={item.question}>
        <h3><button aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(current => current === index ? null : index)}>{item.question}<span>{open === index ? <Minus size={16}/> : <Plus size={16}/>}</span></button></h3>
        <AnimatePresence initial={false}>{open === index && <m.div id={`faq-answer-${index}`} className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}><p>{item.answer}</p></m.div>}</AnimatePresence>
      </div>)}</div>
    </section>
  </>
}



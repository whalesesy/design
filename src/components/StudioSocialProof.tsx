import { useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { studioTeam, testimonials } from '../data/studio'
import StudioImage from './StudioImage'

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <m.div
    className={className}
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, ease: 'easeOut' }}
  >{children}</m.div>
}

export function TeamSection() {
  return <section className="team-section"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow"><span/>THE PEOPLE BEHIND THE WORK</span><h2>A small team.<br/><em>A considered approach.</em></h2></div><p>Design is personal. So is the team we bring to your project.</p></div><div className="team-grid">{studioTeam.map(member => <Reveal className="team-card" key={member.name}><div className="team-photo"><StudioImage src={member.image} alt={member.name} width={900} height={1200}/></div><span>{member.role}</span><h3>{member.name}</h3><p>{member.bio}</p></Reveal>)}</div></div></section>
}

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0)
  const item = testimonials[index]
  const move = (offset: number) => setIndex(current => (current + offset + testimonials.length) % testimonials.length)
  return <section className="testimonial-section"><div className="section-wrap testimonial-inner">
    <div><span className="eyebrow"><span/>KIND WORDS</span><span className="testimonial-index">{String(index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span></div>
    <AnimatePresence mode="wait"><m.div className="testimonial-content" key={item.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .3 }}><blockquote>“{item.quote}”</blockquote><span>{item.name}</span><small>{item.project}</small></m.div></AnimatePresence>
    <div className="testimonial-controls"><button onClick={() => move(-1)} aria-label="Previous testimonial"><ArrowLeft size={17}/></button><button onClick={() => move(1)} aria-label="Next testimonial"><ArrowRight size={17}/></button></div>
  </div></section>
}

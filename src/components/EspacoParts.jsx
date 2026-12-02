import { useRef } from 'react'
import { gsap, useGSAP, MQ, img } from '../lib'
import ChapterTitle from './ChapterTitle'
import PdfButton from './PdfButton'

const ALL = { motion: MQ.motion, reduce: MQ.reduce, small: MQ.small }
const OPEN = 'inset(0% 0% 0% 0%)'
const HIDE = { left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }

/* Abertura do espaço: a foto é revelada por uma máscara lateral sobre o verde da vinheta anterior
   (sentido alternado entre os espaços) e só depois recebe o zoom lento. Um efeito por vez. */
export function EspacoOpening({ n, label, title, tagline, lead, src, alt, pos = '50% 50%', from = 'left' }) {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0
      const q = gsap.utils.selector(root)
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      })
        .fromTo(q('.esp-open__img'), { clipPath: k ? HIDE[from] : OPEN }, { clipPath: OPEN, duration: 1, ease: 'power2.inOut' }, 0)
        .fromTo(q('.esp-open__shade'), { opacity: k ? 0 : 1 }, { opacity: 1, duration: 0.8, ease: 'power1.out' }, 0.9)
        .fromTo(q('.esp-open__img img'), { scale: 1.1 * k + (1 - k) }, { scale: 1, duration: 3.4, immediateRender: false }, 0.9)
        .fromTo(q('.esp-open__copy > *'), { opacity: 0, y: 40 * k }, { opacity: 1, y: 0, duration: 1, stagger: 0.3, ease: 'power2.out' }, 1.5)
        .to({}, { duration: 1.2 })
    })
  }, { scope: root })

  return (
    <section className="esp-open" ref={root} data-theme="dark" aria-label={`${n} — ${label}`}>
      <div className="stage">
        <div className="esp-open__img">
          <img className="cover" src={img(src)} loading="lazy" decoding="async" alt={alt} style={{ objectPosition: pos }} />
        </div>
        <div className="esp-open__shade" aria-hidden="true" />
        <div className="esp-open__copy">
          <ChapterTitle n={n} label={label} />
          <h2 className="t-hero">{title}</h2>
          <p className="hero__sub">{tagline}</p>
          <p className="t-lead">{lead}</p>
        </div>
      </div>
    </section>
  )
}

/* Investimento previsto + SAIBA MAIS — integrado à cena do espaço (sobre a foto ou ao fim do bloco claro) */
export function InvestPanel({ invest, pdf, space, className = '' }) {
  return (
    <div className={`invest ${className}`}>
      <p className="kicker">Investimento previsto</p>
      <p className="invest__value">{invest.value}</p>
      <p className="invest__meta">{invest.detail} · PRONAC {invest.pronac}</p>
      <PdfButton href={pdf.href} space={space}>Saiba mais</PdfButton>
    </div>
  )
}

import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../lib'

const ALL = { motion: MQ.motion, reduce: MQ.reduce, small: MQ.small }

/* Vinheta de mudança de espaço: tela cheia com numeral, nome do espaço e vocação.
   Sinaliza que o visitante saiu do tema geral (VIVA FLONA IPANEMA) e entrou em um espaço específico. */
export default function ChapterBreak({ n, total = '03', name, tagline, id, dir = 'up' }) {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0
      const q = gsap.utils.selector(root)
      // 02: sobe; 03: máscara da esquerda para a direita; 04: da direita para a esquerda
      const side = dir === 'left' ? -1 : dir === 'right' ? 1 : 0
      const nameFrom = dir === 'up' || !k
        ? { opacity: 0, y: 60 * k, clipPath: 'inset(-10% -2% -10% -2%)' }
        : { opacity: 1, y: 0, clipPath: dir === 'left' ? 'inset(-10% 100% -10% 0%)' : 'inset(-10% 0% -10% 100%)' }
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom bottom', scrub: 0.6 },
      })
        .fromTo(q('.cap__num'), { opacity: 0, x: side * 6 * k, scale: dir === 'up' ? 1 + 0.25 * k : 1 }, { opacity: 1, x: 0, scale: 1, duration: 2, ease: 'power2.out' }, 0.2)
        .fromTo(q('.cap__over'), { opacity: 0, y: 20 * k }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0.5)
        .fromTo(q('.cap__name'), nameFrom, { opacity: 1, y: 0, clipPath: 'inset(-10% -2% -10% -2%)', duration: 1.2, ease: 'power2.out' }, 0.7)
        .fromTo(q('.cap__line'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.out' }, 1.4)
        .fromTo(q('.cap__tag'), { opacity: 0, y: 20 * k }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.6)
        .to({}, { duration: 1.2 })
    })
  }, { scope: root })

  return (
    <section className="cap" id={id} ref={root} data-theme="dark" aria-label={`${n} — ${name}`}>
      <div className="stage cap__stage">
        <span className="cap__num" aria-hidden="true">{n}</span>
        <div className="cap__content">
          <p className="cap__over">Viva Flona Ipanema · Espaço {n} de {total}</p>
          <h2 className="cap__name t-hero">{name}</h2>
          <span className="cap__line" aria-hidden="true" />
          <p className="cap__tag t-lead">{tagline}</p>
        </div>
      </div>
    </section>
  )
}

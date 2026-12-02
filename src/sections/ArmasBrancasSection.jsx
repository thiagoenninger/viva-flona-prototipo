import { useRef } from 'react'
import { gsap, useGSAP, reveal, MQ, img } from '../lib'
import ChapterTitle from '../components/ChapterTitle'
import BeforeAfter from '../components/BeforeAfter'
import { EspacoOpening, InvestPanel } from '../components/EspacoParts'
import { ARMAS, PDFS } from '../data/espacos'

const ALL = { motion: MQ.motion, reduce: MQ.reduce, small: MQ.small }

/* Intervenções: comparador mezanino atual × passarela proposta */
function Intervencoes() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0
      const q = gsap.utils.selector(root)
      reveal(q('.esp-comp__copy > *'), { y: 30 * k })
      gsap.fromTo(q('.esp-comp__compare'), { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }, {
        clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.3, ease: 'power3.inOut',
        scrollTrigger: { trigger: q('.esp-comp__compare')[0], start: 'top 85%', toggleActions: 'play none none reverse' },
      })
      reveal(q('.esp-list li'), { y: 20 * k, start: 'top 92%' })
    })
  }, { scope: root })

  return (
    <section className="esp-comp" ref={root} data-theme="light">
      <div className="esp-comp__grid">
        <div className="esp-comp__compare">
          <BeforeAfter before={img('armas-brancas/mezanino-atual')} after={img('armas-brancas/passarela')}
            alt="Mezanino da Casa de Armas Brancas" ariaLabel="Comparar mezanino atual e proposta de passarela" ratio="1.6" />
          <p className="caption esp-comp__cap">Proposta: imagem conceitual, sujeita ao projeto técnico e às aprovações necessárias.</p>
        </div>
        <div className="esp-comp__copy">
          <ChapterTitle n="02" label="Restauro e integração" />
          <h2 className="t-chapter">Um edifício histórico, aberto a novos usos.</h2>
          <p className="body-text">{ARMAS.intro}</p>
          <p className="hint"><i aria-hidden="true" />Arraste o controle</p>
          <ul className="esp-list">
            {ARMAS.works.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* Programação: palco sticky; as imagens trocam por fusão sincronizada com a lista */
function Programacao() {
  const root = useRef(null)
  const items = ARMAS.program
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0
      const q = gsap.utils.selector(root)
      const imgs = q('.esp-prog__imgs img')
      const lis = q('.esp-prog__list li')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.7 },
      })
      tl.fromTo(q('.esp-prog__head > *'), { opacity: 0, y: 30 * k }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out' }, 0)
        .fromTo(imgs, { scale: 1 + 0.06 * k }, { scale: 1, duration: items.length * 1.4 + 1 }, 0)
      items.forEach((_, i) => {
        const t = 0.6 + i * 1.4
        tl.fromTo(lis[i], { opacity: 0, y: 20 * k }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, t)
        if (i > 0 && items[i].img !== items[i - 1].img) {
          tl.to(imgs[i - 1], { opacity: 0, duration: 0.9 }, t).fromTo(imgs[i], { opacity: 0 }, { opacity: 1, duration: 0.9 }, t)
        }
        if (i > 0) tl.to(lis[i - 1], { opacity: 0.45, duration: 0.6 }, t)
      })
      // Fecho: lista e título cedem lugar ao investimento, sobre a mesma foto
      const tEnd = 0.6 + items.length * 1.4 + 0.6
      tl.to(q('.esp-prog__head, .esp-prog__list, .esp-prog__note'), { opacity: 0, y: -16 * k, duration: 0.9, ease: 'power1.in' }, tEnd)
        .fromTo(q('.esp-prog__veil'), { opacity: 0 }, { opacity: 1, duration: 1 }, tEnd)
        .fromTo(q('.esp-prog__invest'), { opacity: 0, y: 30 * k }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, tEnd + 0.7)
        .to({}, { duration: 1.4 })
    })
  }, { scope: root })

  return (
    <section className="esp-prog" ref={root} data-theme="dark">
      <div className="stage">
        <div className="esp-prog__imgs">
          {items.map((it, i) => (
            <img key={i} className="cover" src={img(it.img)} alt={i === 0 || it.img !== items[i - 1].img ? it.alt : ''}
                 aria-hidden={i > 0 && it.img === items[i - 1].img ? 'true' : undefined}
                 loading="lazy" decoding="async" style={{ opacity: i === 0 ? 1 : 0 }} />
          ))}
        </div>
        <div className="esp-prog__shade" aria-hidden="true" />
        <div className="esp-prog__veil" aria-hidden="true" />
        <div className="esp-prog__head">
          <ChapterTitle n="02" label="Programação cultural" />
          <h2 className="t-chapter">Programação gratuita, ao longo do ano.</h2>
        </div>
        <ol className="esp-prog__list">
          {items.map((it) => (
            <li key={it.t}><b>{it.n}</b><span>{it.t}</span></li>
          ))}
        </ol>
        <InvestPanel className="esp-prog__invest" invest={ARMAS.invest} pdf={PDFS.armas} space="a Casa de Armas Brancas" />
        <p className="caption esp-prog__note">Imagens conceituais. Estudos preliminares, sujeitos a ajustes, detalhamento técnico e aprovações dos órgãos responsáveis.</p>
      </div>
    </section>
  )
}

export default function ArmasBrancasSection() {
  return (
    <div>
      <EspacoOpening n="02" label="Casa de Armas Brancas" title="O principal espaço de programação cultural."
        tagline="Casa de Armas Brancas" lead={ARMAS.lead}
        src="armas-brancas/fachada" from="left" alt="Fachada da Casa de Armas Brancas, na Floresta Nacional de Ipanema" />
      <Intervencoes />
      <Programacao />
    </div>
  )
}

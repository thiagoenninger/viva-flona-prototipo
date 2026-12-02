import { useRef } from 'react'
import { gsap, useGSAP, reveal, MQ, img } from '../lib'
import ChapterTitle from '../components/ChapterTitle'
import { EspacoOpening, InvestPanel } from '../components/EspacoParts'
import { MULTIUSO, PDFS } from '../data/espacos'

const ALL = { motion: MQ.motion, reduce: MQ.reduce, small: MQ.small }

/* Percurso: deck, jardim, mirante e passarela até a Torre do Alto-Forno */
function Percurso() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0
      const q = gsap.utils.selector(root)
      const photo = q('.esp-perc__photo')[0]
      reveal(q('.esp-perc__copy > *'), { y: 30 * k })
      gsap.fromTo(q('.esp-perc__frame'), { clipPath: k ? 'inset(0% 0% 0% 100%)' : 'inset(0% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: photo, start: 'top 90%', end: 'top 40%', scrub: 0.5 },
      })
      reveal(q('.esp-list li'), { y: 20 * k, start: 'top 92%' })
    })
  }, { scope: root })

  return (
    <section className="esp-perc" ref={root} data-theme="light">
      <div className="esp-perc__grid">
        <div className="esp-perc__copy">
          <ChapterTitle n="03" label="Restauro e percurso" />
          <h2 className="t-chapter">Do edifício ao mirante: um percurso pela paisagem.</h2>
          <p className="body-text">{MULTIUSO.intro}</p>
          <ul className="esp-list">
            {MULTIUSO.works.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>
        <figure className="esp-perc__photo">
          <div className="esp-perc__frame">
            <img src={img('multiuso/percurso')} loading="lazy" decoding="async"
                 alt="Estudo conceitual do percurso do Espaço Multiuso" />
          </div>
          <figcaption className="caption">Estudo preliminar, sujeito a ajustes, detalhamento técnico e aprovações dos órgãos responsáveis.</figcaption>
        </figure>
      </div>
    </section>
  )
}

/* Depósito de carvão: atual → proposta (reaproveita o padrão da cena do salão) */
function Carvao() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0
      const q = gsap.utils.selector(root)
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.7 },
      })
        .fromTo(q('.esp-carvao__title'), { opacity: 0, y: 30 * k }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 0)
        .fromTo(q('.esp-carvao__imgs img'), { scale: 1 }, { scale: 1 + 0.05 * k, duration: 5 }, 0)
        .fromTo(q('.esp-carvao__prop'), { opacity: 0 }, { opacity: 1, duration: 2.4, ease: 'power1.inOut' }, 1.4)
        .fromTo(q('.st__tag--now'), { opacity: 1 }, { opacity: 0, duration: 0.6 }, 2.0)
        .fromTo(q('.st__tag--prop'), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 3.0)
        .fromTo(q('.esp-carvao__h-now'), { opacity: 1 }, { opacity: 0, duration: 0.6 }, 2.8)
        .fromTo(q('.esp-carvao__h-prop'), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 3.2)
        .to({}, { duration: 1.2 })
    })
  }, { scope: root })

  return (
    <section className="esp-carvao" ref={root} data-theme="dark">
      <div className="stage st__stage">
        <div className="esp-carvao__imgs">
          <img className="cover" src={img('multiuso/carvao-atual')} loading="lazy" decoding="async"
               alt="Antigo depósito de carvão, hoje" />
          <img className="cover esp-carvao__prop" src={img('multiuso/carvao-proposta')} loading="lazy" decoding="async"
               alt="Estudo conceitual: depósito de carvão recuperado como espaço de leitura e convivência" />
        </div>
        <div className="esp-carvao__shade" aria-hidden="true" />
        <div className="esp-carvao__title">
          <ChapterTitle n="03" label="Leitura e convivência" />
          <h2 className="t-chapter esp-carvao__h">
            <span className="esp-carvao__h-now">O antigo depósito de carvão.</span>
            <span className="esp-carvao__h-prop">{MULTIUSO.coal}</span>
          </h2>
        </div>
        <div className="st__tags" aria-live="polite">
          <span className="st__tag st__tag--now">Atual</span>
          <span className="st__tag st__tag--prop">Proposta · imagem conceitual</span>
        </div>
      </div>
    </section>
  )
}

/* Educação ambiental: grade editorial de fotos + contadores */
function Programacao() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(ALL, (ctx) => {
      const k = ctx.conditions.motion ? 1 : 0
      const q = gsap.utils.selector(root)
      reveal(q('.esp-edu__head > *'), { y: 28 * k })
      reveal(q('.esp-edu__invest'), { y: 30 * k, start: 'top 90%' })
      q('.esp-edu__item').forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0 }, {
          opacity: 1, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
        })
        gsap.fromTo(el.querySelector('img'), { yPercent: -6 * k }, {
          yPercent: 6 * k, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })
  }, { scope: root })

  return (
    <section className="esp-edu" ref={root} data-theme="light">
      <div className="esp-edu__head">
        <ChapterTitle n="03" label="Educação ambiental" />
        <h2 className="t-chapter">Arte e natureza como ferramentas de aprendizado.</h2>
        <ul className="esp-tags" aria-label="Temas">
          {MULTIUSO.themes.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <div className="esp-edu__grid">
        {MULTIUSO.program.map((it, i) => (
          <figure key={it.t} className={`esp-edu__item esp-edu__item--${i}`}>
            <div className="esp-edu__frame">
              <img src={img(it.img)} loading="lazy" decoding="async" alt={it.alt} />
            </div>
            <figcaption><b>{it.n}</b><span>{it.t}</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="caption esp-edu__note">Imagens conceituais. Estudos preliminares, sujeitos a ajustes, detalhamento técnico e aprovações dos órgãos responsáveis.</p>
      <InvestPanel className="esp-edu__invest" invest={MULTIUSO.invest} pdf={PDFS.multiuso} space="o Espaço Multiuso" />
    </section>
  )
}

export default function MultiusoSection() {
  return (
    <div>
      <EspacoOpening n="03" label="Espaço Multiuso" title="Arte, biodiversidade e conservação ambiental."
        tagline="Espaço Multiuso" lead={MULTIUSO.lead}
        src="multiuso/torre" from="right" alt="Espaço Multiuso, na Floresta Nacional de Ipanema" />
      <Percurso />
      <Carvao />
      <Programacao />
    </div>
  )
}

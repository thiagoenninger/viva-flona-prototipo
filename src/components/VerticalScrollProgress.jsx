import { useEffect, useState } from 'react'
import { ScrollTrigger } from '../lib'

// Capítulos da narrativa. `id` é o elemento-alvo; `to` define onde a rolagem pousa:
// 'top' = início da seção, 'cap' = vinheta já legível, 'end' = estado final (convite revelado).
export const CHAPTERS = [
  { id: 'lugar', n: '', label: 'Abertura', to: 'top' },
  { id: 'flona', n: '', label: 'Floresta Nacional de Ipanema', to: 'top' },
  { id: 'casa-da-guarda', n: '01', label: 'Casa da Guarda', to: 'cap' },
  { id: 'armas-brancas', n: '02', label: 'Casa de Armas Brancas', to: 'cap' },
  { id: 'espaco-multiuso', n: '03', label: 'Espaço Multiuso', to: 'cap' },
  { id: 'patrocinio', n: '04', label: 'Seja um patrocinador', to: 'end' },
]

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Indicador lateral de capítulos: traços que mostram onde o visitante está (o atual é mais longo e terracota).
 * Passar o mouse ou focar um traço mostra número e nome; clicar rola até o capítulo.
 */
export default function VerticalScrollProgress() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const triggers = CHAPTERS.map((c, i) => {
      const el = document.getElementById(c.id)
      if (!el) return null
      const next = CHAPTERS[i + 1] && document.getElementById(CHAPTERS[i + 1].id)
      return ScrollTrigger.create({
        trigger: el, start: 'top 50%',
        endTrigger: next || el, end: next ? 'top 50%' : 'bottom bottom',
        onToggle: (s) => { if (s.isActive) setActive(i) },
      })
    })
    return () => triggers.forEach((t) => t && t.kill())
  }, [])

  const go = (e, c) => {
    e.preventDefault()
    const el = document.getElementById(c.id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const room = Math.max(0, el.offsetHeight - window.innerHeight)
    const y = c.to === 'end' ? top + room : c.to === 'cap' ? top + room * 0.55 : top
    window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: reduced() ? 'auto' : 'smooth' })
  }

  return (
    <nav className="vsp" aria-label="Capítulos">
      <ol>
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} className="vsp__item" data-on={i === active}
               aria-current={i === active ? 'step' : undefined} onClick={(e) => go(e, c)}>
              <span className="vsp__label">{c.n && <b>{c.n}</b>}{c.label}</span>
              <span className="vsp__bar" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

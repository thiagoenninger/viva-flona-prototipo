export default function ChapterTitle({ n, label }) {
  return <span className="kicker">{n ? `${n} — ` : ''}{label}</span>
}

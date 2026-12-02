// Botão "Saiba mais": abre o PDF do espaço em nova aba. Caminho relativo à base (funciona em /viva-flona-ipanema/).
export default function PdfButton({ href, space, className = '', children = 'Saiba mais' }) {
  return (
    <a className={`btn btn--ghost ${className}`} href={`${import.meta.env.BASE_URL}${href}`}
       target="_blank" rel="noopener noreferrer">
      {children}<span className="sr-only"> sobre {space} (abre o PDF em nova aba)</span>
    </a>
  )
}

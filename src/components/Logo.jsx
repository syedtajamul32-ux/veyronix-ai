import { Link } from 'react-router'

export default function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5 text-xl font-semibold tracking-tight" aria-label="Veyronix AI home">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M2 5h9l5 13v11z" fill="currentColor" /><path d="M30 5h-9l-5 13v11z" fill="#8f8a79" /><path d="M11 5h10l-5 13z" fill="#2433ff" />
      </svg>
      <span>Veyronix <span className="font-normal text-mute">AI</span></span>
    </Link>
  )
}

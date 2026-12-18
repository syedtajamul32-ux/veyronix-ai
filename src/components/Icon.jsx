import { AtSign, Mail, MessageCircle } from 'lucide-react'

const A = '#2433ff' // accent mark in each custom icon
const draw = {
  globe: <><circle cx="16" cy="16" r="11" /><ellipse cx="16" cy="16" rx="4.5" ry="11" /><path d="M5 16h22" /><rect x="14" y="3" width="4" height="4" fill={A} stroke="none" /></>,
  chat: <><path d="M4 6h24v16H15l-6 5v-5H4z" /><path d="M9 12h14M9 16h8" /><rect x="22" y="14.5" width="3.5" height="3.5" fill={A} stroke="none" /></>,
  flow: <><rect x="3" y="4" width="8" height="8" /><rect x="21" y="4" width="8" height="8" /><rect x="12" y="20" width="8" height="8" /><path d="M11 8h10M7 12v4h9v4M25 12v4h-9" /><rect x="14" y="22" width="4" height="4" fill={A} stroke="none" /></>,
  agent: <><rect x="6" y="9" width="20" height="16" /><path d="M16 9V4M12 17v2M20 17v2M11 25v3M21 25v3" /><rect x="14" y="2" width="4" height="4" fill={A} stroke="none" /></>,
  phone: <><rect x="9" y="3" width="14" height="26" /><path d="M13 6h6M14 25h4" /><rect x="14" y="13" width="4" height="4" fill={A} stroke="none" /></>,
  layers: <><path d="M16 4l13 6-13 6-13-6z" /><path d="M3 16l13 6 13-6M3 22l13 6 13-6" /><rect x="14" y="8" width="4" height="4" fill={A} stroke="none" /></>,
  funnel: <><path d="M3 5h26l-9 11v10l-8 3V16z" /><rect x="14" y="8" width="4" height="4" fill={A} stroke="none" /></>,
  people: <><circle cx="12" cy="11" r="4.5" /><path d="M3 27c0-5 4-8 9-8s9 3 9 8" /><path d="M21 7.5a4.5 4.5 0 010 7M25 27c0-3-1-5-3-6.5" /><rect x="24" y="4" width="4" height="4" fill={A} stroke="none" /></>,
  megaphone: <><path d="M4 12h6l13-7v22l-13-7H4z" /><path d="M10 20l2 8h4l-2-7" /><rect x="26" y="12" width="3.5" height="3.5" fill={A} stroke="none" /></>,
}
const lucide = { whatsapp: MessageCircle, mail: Mail, instagram: AtSign }

export default function Icon({ name, size = 24, strokeWidth = 1.5, className, ...props }) {
  const L = lucide[name]
  if (L) return <L aria-hidden="true" size={size} strokeWidth={strokeWidth} className={className} {...props} />
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="miter" strokeLinecap="square" className={className} {...props}>
      {draw[name] ?? draw.globe}
    </svg>
  )
}

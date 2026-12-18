import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/config'

export default function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-lg shadow-black/50 transition-transform hover:scale-105">
      <MessageCircle aria-hidden="true" />
    </a>
  )
}

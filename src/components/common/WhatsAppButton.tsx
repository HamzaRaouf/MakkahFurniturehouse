import { useLocation } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon'
import { createWhatsAppUrl } from '../../utils/whatsapp'

export default function WhatsAppButton() {
  const { pathname } = useLocation()

  if (pathname === '/cart') return null

  return (
    <a
      href={createWhatsAppUrl('Asslam o Alaikum !, I\'m interested in your furniture products.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Makkah Furniture House on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-white"
    >
      <WhatsAppIcon size={30} />
    </a>
  )
}

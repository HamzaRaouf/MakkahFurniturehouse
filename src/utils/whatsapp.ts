const whatsappPhone = '923478465798'

export function createWhatsAppUrl(message?: string) {
  const text = message?.trim()
  return `https://wa.me/${whatsappPhone}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

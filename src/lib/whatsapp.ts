import { site } from '../data/site'

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const generalMessage = () =>
  '¡Hola Salad Lovers! Quiero hacer un pedido. ¿Me comparten el menú de hoy?'

export const planMessage = (planName: string) =>
  `¡Hola Salad Lovers! Me interesa el ${planName}. ¿Me cuentan cómo activarlo y qué opciones hay esta semana?`

export const productMessage = (name: string, price: string) =>
  `¡Hola Salad Lovers! Quiero pedir: ${name} (${price}). ¿Está disponible hoy?`

type MessageLine = { name: string; qty: number; price: number }

type OrderMessageInput = {
  lines: MessageLine[]
  mode: 'domicilio' | 'recoger'
  name: string
  note: string
  subtotal: number
  delivery: number
  total: number
}

const money = (value: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value)

export const orderMessage = ({
  lines,
  mode,
  name,
  note,
  subtotal,
  delivery,
  total,
}: OrderMessageInput) => {
  const items = lines
    .map((line) => `• ${line.qty} × ${line.name} — ${money(line.price * line.qty)}`)
    .join('\n')

  const parts = [
    '¡Hola Salad Lovers! 🌿 Quiero hacer este pedido:',
    '',
    items,
    '',
    `Subtotal: ${money(subtotal)}`,
    mode === 'domicilio' ? `Domicilio: ${delivery === 0 ? 'Gratis' : money(delivery)}` : 'Entrega: recojo en el local',
    `Total: ${money(total)}`,
    '',
    `Nombre: ${name || 'Por confirmar'}`,
    note ? `Nota: ${note}` : '',
    '',
    '¿Me confirman disponibilidad y tiempo de entrega?',
  ]

  while (parts[parts.length - 1] === '') parts.pop()
  return parts.join('\n')
}

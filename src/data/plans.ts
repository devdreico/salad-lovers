export type Plan = {
  id: string
  name: string
  description: string
  price: number
  perMeal: number
  meals: string
  cadence: string
  features: string[]
  popular?: boolean
}

export const plans: Plan[] = [
  {
    id: 'fresh',
    name: 'Plan Fresh',
    description: 'Para probar el hábito sin comprometer toda la semana.',
    price: 129000,
    perMeal: 25800,
    meals: '5 almuerzos',
    cadence: 'por semana',
    features: [
      '5 bowls o ensaladas a elección',
      'Entrega martes y jueves',
      'Aderezo aparte, siempre',
      'Pausa o cancela cuando quieras',
    ],
  },
  {
    id: 'balance',
    name: 'Plan Balance',
    description: 'Almuerzos de lunes a viernes, resueltos y frescos.',
    price: 239000,
    perMeal: 23900,
    meals: '10 almuerzos',
    cadence: 'por semana',
    features: [
      '10 bowls o ensaladas a elección',
      'Entrega lunes, miércoles y viernes',
      '1 jugo prensado de regalo',
      'Prioridad en horarios de entrega',
      'Pausa o cancela cuando quieras',
    ],
    popular: true,
  },
  {
    id: 'oficina',
    name: 'Plan Oficina',
    description: 'Para equipos que almuerzan bien sin salir a la calle.',
    price: 429000,
    perMeal: 21450,
    meals: '20 almuerzos',
    cadence: 'por semana',
    features: [
      '20 bowls para compartir',
      'Entrega programada en tu oficina',
      'Facturación electrónica',
      'Menú rotativo de temporada',
      'Asesoría para grupos y eventos',
    ],
  },
]

export const planComparison = [
  { label: 'Almuerzos por semana', fresh: '5', balance: '10', oficina: '20' },
  { label: 'Entregas', fresh: '2', balance: '3', oficina: 'A convenir' },
  { label: 'Jugo de regalo', fresh: '—', balance: '1', oficina: '2' },
  { label: 'Precio por almuerzo', fresh: '$25.800', balance: '$23.900', oficina: '$21.450' },
  { label: 'Pausa flexible', fresh: 'Sí', balance: 'Sí', oficina: 'Sí' },
]

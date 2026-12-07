export type Faq = { question: string; answer: string }

export const planFaqs: Faq[] = [
  {
    question: '¿Puedo elegir los platos de cada semana?',
    answer:
      'Sí. Cada viernes recibes por WhatsApp el menú de la semana siguiente y eliges tus bowls. Si no respondes, armamos una selección equilibrada con lo que esté más fresco.',
  },
  {
    question: '¿Cómo funcionan las pausas?',
    answer:
      'Escríbenos antes del domingo y pausamos tu plan por una o varias semanas. No hay penalidad ni cobro durante la pausa.',
  },
  {
    question: '¿Los planes incluyen domicilio?',
    answer:
      'Sí, dentro de nuestras zonas de cobertura en Bogotá. Fuera de esas zonas coordinamos un recargo por distancia antes de activar el plan.',
  },
  {
    question: '¿Hay opciones veganas o sin gluten?',
    answer:
      'Sí. Marca tus preferencias al activar el plan y ajustamos las recetas. Ten en cuenta que nuestra cocina maneja gluten, frutos secos y lácteos.',
  },
]

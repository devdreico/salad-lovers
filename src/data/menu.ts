export type Category = 'ensaladas' | 'bowls' | 'jugos' | 'snacks'

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: Category
  tags: string[]
  kcal: number
  protein: number
  ingredients: string[]
  popular?: boolean
}

export const categories: { id: Category | 'todo'; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'ensaladas', label: 'Ensaladas' },
  { id: 'bowls', label: 'Bowls' },
  { id: 'jugos', label: 'Jugos' },
  { id: 'snacks', label: 'Snacks' },
]

export const products: Product[] = [
  {
    id: 'cesar-huerta',
    name: 'César de la Huerta',
    description:
      'Pollo grillé, parmesano añejo, crutones de masa madre y hojas romanas con aderezo césar de la casa.',
    price: 28900,
    image: '/img/salad-4.webp',
    category: 'ensaladas',
    tags: ['Alto en proteína', 'Clásica'],
    kcal: 430,
    protein: 34,
    ingredients: ['Lechuga romana', 'Pollo grillé', 'Parmesano', 'Masa madre', 'Aderezo césar'],
  },
  {
    id: 'mediterranea',
    name: 'Mediterránea',
    description:
      'Falafel crocante, hummus, quinoa, tomate cherry, pepino, aceitunas y limón tahití.',
    price: 31900,
    image: '/img/bowl-2.webp',
    category: 'ensaladas',
    tags: ['Vegana', 'Sin gluten'],
    kcal: 460,
    protein: 19,
    ingredients: ['Falafel', 'Hummus', 'Quinoa', 'Tomate cherry', 'Aceitunas', 'Limón tahití'],
  },
  {
    id: 'tropical-lover',
    name: 'Tropical Lover',
    description:
      'Pollo, mango, aguacate, quinoa y almendras tostadas con vinagreta de maracuyá.',
    price: 29900,
    image: '/img/salad-2.webp',
    category: 'ensaladas',
    tags: ['Alto en proteína', 'De temporada'],
    kcal: 480,
    protein: 32,
    ingredients: ['Pollo', 'Mango', 'Aguacate', 'Quinoa', 'Almendras', 'Maracuyá'],
    popular: true,
  },
  {
    id: 'roja-crujiente',
    name: 'Roja & Crujiente',
    description:
      'Mix de hojas, tomate, remolacha asada, zanahoria, semillas y aderezo de naranja.',
    price: 27900,
    image: '/img/salad-5.webp',
    category: 'ensaladas',
    tags: ['Vegana', 'Sin gluten'],
    kcal: 320,
    protein: 12,
    ingredients: ['Mix de hojas', 'Remolacha', 'Zanahoria', 'Semillas', 'Naranja'],
  },
  {
    id: 'del-huerto',
    name: 'Del Huerto',
    description:
      'Lechuga, pepino, rábano, aguacate, garbanzo crocante y hierbas frescas con limón.',
    price: 26900,
    image: '/img/salad-3.webp',
    category: 'ensaladas',
    tags: ['Vegana', 'Sin gluten'],
    kcal: 350,
    protein: 14,
    ingredients: ['Lechuga', 'Pepino', 'Rábano', 'Aguacate', 'Garbanzo', 'Hierbas'],
  },
  {
    id: 'bowl-proteico',
    name: 'Bowl Proteico',
    description:
      'Arroz integral, pollo, huevo poché, edamame, aguacate y kale con aderezo de ajonjolí.',
    price: 34900,
    image: '/img/bowl-1.webp',
    category: 'bowls',
    tags: ['Alto en proteína', 'Post-entreno'],
    kcal: 610,
    protein: 42,
    ingredients: ['Arroz integral', 'Pollo', 'Huevo', 'Edamame', 'Aguacate', 'Kale'],
  },
  {
    id: 'bowl-verde',
    name: 'Bowl Verde Detox',
    description:
      'Quinoa, kale, brócoli, pepino, aguacate y semillas con aderezo de limón y tahini.',
    price: 30900,
    image: '/img/bowl-3.webp',
    category: 'bowls',
    tags: ['Vegano', 'Ligero'],
    kcal: 390,
    protein: 16,
    ingredients: ['Quinoa', 'Kale', 'Brócoli', 'Pepino', 'Aguacate', 'Tahini'],
  },
  {
    id: 'bowl-teriyaki',
    name: 'Bowl Teriyaki',
    description:
      'Arroz jazmín, salmón, edamame, zanahoria, cebollín y salsa teriyaki de la casa.',
    price: 37900,
    image: '/img/salad-1.webp',
    category: 'bowls',
    tags: ['Omega 3', 'Alto en proteína'],
    kcal: 640,
    protein: 38,
    ingredients: ['Arroz jazmín', 'Salmón', 'Edamame', 'Zanahoria', 'Cebollín', 'Teriyaki'],
  },
  {
    id: 'verde-vivo',
    name: 'Verde Vivo',
    description:
      'Apio, espinaca, piña, limón y jengibre. Prensa en frío, sin azúcar añadida.',
    price: 12900,
    image: '/img/juice-1.webp',
    category: 'jugos',
    tags: ['Vegano', 'Detox'],
    kcal: 120,
    protein: 3,
    ingredients: ['Apio', 'Espinaca', 'Piña', 'Limón', 'Jengibre'],
  },
  {
    id: 'rojo-vitamina',
    name: 'Rojo Vitamina',
    description: 'Remolacha, fresa, naranja y jengibre. Dulce natural, cero azúcar añadida.',
    price: 11900,
    image: '/img/juice-2.webp',
    category: 'jugos',
    tags: ['Vegano', 'Antioxidante'],
    kcal: 140,
    protein: 2,
    ingredients: ['Remolacha', 'Fresa', 'Naranja', 'Jengibre'],
  },
  {
    id: 'yogurt-granola',
    name: 'Yogurt & Granola',
    description:
      'Yogurt griego, granola de avena tostada, fresas y un hilo de miel de abejas local.',
    price: 13900,
    image: '/img/snack-1.webp',
    category: 'snacks',
    tags: ['Vegetariano', 'Desayuno'],
    kcal: 260,
    protein: 15,
    ingredients: ['Yogurt griego', 'Granola', 'Fresas', 'Miel'],
  },
  {
    id: 'toast-aguacate',
    name: 'Toast de Aguacate',
    description:
      'Pan de masa madre, aguacate, huevo poché, semillas y aceite de oliva extra virgen.',
    price: 17900,
    image: '/img/snack-2.webp',
    category: 'snacks',
    tags: ['Vegetariano', 'Brunch'],
    kcal: 340,
    protein: 17,
    ingredients: ['Masa madre', 'Aguacate', 'Huevo', 'Semillas', 'Aceite de oliva'],
  },
]

export const getProduct = (id: string) => products.find((product) => product.id === id)

export const formatCOP = (value: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value)

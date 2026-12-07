import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getProduct } from '../data/menu'
import { site } from '../data/site'

type Line = { id: string; qty: number }
export type Fulfillment = 'domicilio' | 'recoger'

type Toast = { id: number; message: string }

type OrderContextValue = {
  lines: Line[]
  count: number
  subtotal: number
  deliveryFee: number
  total: number
  add: (id: string) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
  isOpen: boolean
  open: () => void
  close: () => void
  mode: Fulfillment
  setMode: (mode: Fulfillment) => void
  customerName: string
  setCustomerName: (name: string) => void
  note: string
  setNote: (note: string) => void
  toast: Toast | null
  dismissToast: () => void
}

const OrderContext = createContext<OrderContextValue | null>(null)
const STORAGE_KEY = 'salad-lovers-order-v1'

const readStoredLines = (): Line[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (line): line is Line =>
          typeof line === 'object' &&
          line !== null &&
          typeof (line as Line).id === 'string' &&
          typeof (line as Line).qty === 'number' &&
          Boolean(getProduct((line as Line).id)),
      )
      .map((line) => ({ id: line.id, qty: Math.min(20, Math.max(1, line.qty)) }))
  } catch {
    return []
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(readStoredLines)
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<Fulfillment>('domicilio')
  const [customerName, setCustomerName] = useState('')
  const [note, setNote] = useState('')
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage can be unavailable in private mode */
    }
  }, [lines])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const add = useCallback((id: string) => {
    const product = getProduct(id)
    if (!product) return
    setLines((current) => {
      const existing = current.find((line) => line.id === id)
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, qty: Math.min(20, line.qty + 1) } : line,
        )
      }
      return [...current, { id, qty: 1 }]
    })
    setToast({ id: Date.now(), message: `${product.name} añadido a tu pedido` })
  }, [])

  const remove = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id))
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) => (line.id === id ? { ...line, qty: Math.min(20, qty) } : line)),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const dismissToast = useCallback(() => setToast(null), [])

  const value = useMemo<OrderContextValue>(() => {
    const subtotal = lines.reduce((total, line) => {
      const product = getProduct(line.id)
      return total + (product ? product.price * line.qty : 0)
    }, 0)
    const count = lines.reduce((total, line) => total + line.qty, 0)
    const deliveryFee =
      mode === 'recoger' || subtotal === 0 || subtotal >= site.delivery.freeFrom
        ? 0
        : site.delivery.fee

    return {
      lines,
      count,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      add,
      remove,
      setQty,
      clear,
      isOpen,
      open,
      close,
      mode,
      setMode,
      customerName,
      setCustomerName,
      note,
      setNote,
      toast,
      dismissToast,
    }
  }, [lines, add, remove, setQty, clear, isOpen, open, close, mode, customerName, note, toast, dismissToast])

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export function useOrder() {
  const context = useContext(OrderContext)
  if (!context) throw new Error('useOrder must be used within OrderProvider')
  return context
}

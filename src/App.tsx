import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { Menu } from './pages/Menu'
import { Nosotros } from './pages/Nosotros'
import { Planes } from './pages/Planes'
import { Contacto } from './pages/Contacto'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="nosotros" element={<Nosotros />} />
        <Route path="planes" element={<Planes />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

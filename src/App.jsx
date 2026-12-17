import { useMemo, useState } from 'react'
import CartDrawer from './components/CartDrawer.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import MenuBoard from './components/MenuBoard.jsx'
import Roast from './components/Roast.jsx'
import Visit from './components/Visit.jsx'
import { menuItems } from './data/menu.js'

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")"

export default function App() {
  const [cart, setCart] = useState({})
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [ordered, setOrdered] = useState(false)

  const lines = useMemo(
    () => menuItems.filter((i) => cart[i.id]).map((i) => ({ item: i, qty: cart[i.id] })),
    [cart],
  )
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0)

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
  const dec = (id) =>
    setCart((c) => {
      const next = { ...c }
      const q = (next[id] || 0) - 1
      if (q <= 0) delete next[id]
      else next[id] = q
      return next
    })

  const closeDrawer = () => {
    setDrawerOpen(false)
    if (ordered) setTimeout(() => setOrdered(false), 350)
  }

  return (
    <div id="top" className="min-h-screen">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: NOISE }}
      />
      <Header count={count} total={total} onCart={() => setDrawerOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <MenuBoard cart={cart} onAdd={add} />
        <Roast />
        <Visit />
      </main>
      <Footer />
      <CartDrawer
        open={drawerOpen}
        ordered={ordered}
        lines={lines}
        total={total}
        count={count}
        onClose={closeDrawer}
        onInc={add}
        onDec={dec}
        onCheckout={() => setOrdered(true)}
      />
    </div>
  )
}
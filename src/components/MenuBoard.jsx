import { useState } from 'react'
import { categories, menuItems } from '../data/menu.js'
import { PlusIcon } from './icons.jsx'

const scribbles = [
  { text: 'спроси бариста', cls: 'right-8 top-24 -rotate-6 text-3xl' },
  { text: 'фильтр дня', cls: 'left-6 top-1/2 rotate-3 text-2xl' },
  { text: '−30 ₽ за свой стакан', cls: 'right-10 bottom-40 -rotate-3 text-2xl' },
  { text: 'свежая обжарка каждую пятницу', cls: 'left-10 bottom-24 rotate-2 text-xl' },
]

const tagCls = {
  хит: 'bg-cherry text-cream -rotate-2',
  новинка: 'bg-leaf text-cream rotate-2',
}

function MenuRow({ item, qty, onAdd }) {
  return (
    <div className="group -mx-4 px-4 py-4 transition-colors hover:bg-cream/5">
      <div className="flex items-baseline gap-3">
        <p className="flex items-center gap-2.5 text-[17px] font-medium text-cream">
          {item.name}
          {item.tag && (
            <span className={`rounded-full px-3 py-0.5 font-hand text-lg font-semibold leading-tight ${tagCls[item.tag] || 'bg-mustard text-ink'}`}>
              {item.tag}
            </span>
          )}
        </p>
        <span className="mx-1 min-w-6 flex-1 self-end border-b border-dotted border-cream/35 md:mb-1" />
        <span className="whitespace-nowrap font-display text-lg font-semibold text-mustard">{item.price} ₽</span>
        <button
          onClick={() => onAdd(item.id)}
          aria-label={`Добавить «${item.name}» в заказ`}
          className={`ml-1 flex h-9 w-9 shrink-0 items-center justify-center self-center border-2 transition-colors ${
            qty > 0
              ? 'border-orange bg-orange text-ink'
              : 'border-cream/40 text-cream hover:border-orange hover:bg-orange hover:text-ink'
          }`}
        >
          {qty > 0 ? <span className="text-sm font-bold">{qty}</span> : <PlusIcon className="h-4 w-4" />}
        </button>
      </div>
      <p className="mt-1 text-sm text-cream/70">{item.desc}</p>
    </div>
  )
}

export default function Menu({ cart, onAdd }) {
  const [cat, setCat] = useState('all')
  const items = cat === 'all' ? menuItems : menuItems.filter((i) => i.cat === cat)

  return (
    <section id="menu" className="relative overflow-hidden bg-espresso text-cream">
      {scribbles.map((s) => (
        <span
          key={s.text}
          aria-hidden="true"
          className={`pointer-events-none absolute font-hand text-cream/10 max-md:hidden ${s.cls}`}
        >
          {s.text}
        </span>
      ))}

      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-5xl font-semibold uppercase md:text-6xl">Меню</h2>
            <p className="mt-2 font-hand text-2xl text-mustard">меняется вместе с обжаркой</p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-cream/60">
            Альтернативное молоко бесплатно. Сиропы варим сами.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`px-5 py-2 text-sm font-medium transition-colors ${
                cat === c.id
                  ? 'bg-mustard text-ink'
                  : 'border-2 border-cream/25 text-cream/70 hover:border-cream/60 hover:text-cream'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-6 divide-y divide-cream/15 border-y-2 border-cream/80">
          {items.map((item) => (
            <MenuRow key={item.id} item={item} qty={cart[item.id] || 0} onAdd={onAdd} />
          ))}
        </div>

        <p className="mt-6 text-sm text-cream/60">
          Скидка 20% на вынос. За свой стакан минус 30 ₽.
        </p>
      </div>
    </section>
  )
}
import { BagIcon, BeanIcon } from './icons.jsx'

const links = [
  { href: '#menu', label: 'Меню' },
  { href: '#roast', label: 'Обжарка' },
  { href: '#visit', label: 'Контакты' },
]

export default function Header({ count, total, onCart }) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <BeanIcon className="h-7 w-7 text-orange-deep" />
          <span className="font-display text-xl font-semibold uppercase tracking-wide">Зерно</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-ink-soft transition-colors hover:text-orange-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={onCart}
          className="relative flex items-center gap-2 bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-orange hover:text-ink"
        >
          <BagIcon className="h-4 w-4" />
          <span>Заказ{count > 0 ? `, ${total} ₽` : ''}</span>
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-cherry text-[11px] font-bold text-cream">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
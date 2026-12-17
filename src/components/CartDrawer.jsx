import { BagIcon, CheckIcon, CloseIcon } from './icons.jsx'

function Line({ line, onInc, onDec }) {
  const { item, qty } = line
  return (
    <li className="flex items-start gap-4 border-b border-line py-4">
      <div className="min-w-0 flex-1">
        <p className="font-medium">{item.name}</p>
        <p className="mt-0.5 text-sm text-ink-soft">
          {item.price} ₽ × {qty} = <span className="font-semibold text-ink">{item.price * qty} ₽</span>
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          onClick={() => onDec(item.id)}
          aria-label={`Убрать одну «${item.name}»`}
          className="flex h-8 w-8 items-center justify-center border-2 border-ink/30 text-lg leading-none transition-colors hover:border-ink hover:bg-ink hover:text-cream"
        >
          −
        </button>
        <span className="w-6 text-center font-display text-base font-semibold">{qty}</span>
        <button
          onClick={() => onInc(item.id)}
          aria-label={`Добавить ещё одну «${item.name}»`}
          className="flex h-8 w-8 items-center justify-center border-2 border-ink/30 text-lg leading-none transition-colors hover:border-ink hover:bg-ink hover:text-cream"
        >
          +
        </button>
      </div>
    </li>
  )
}

export default function CartDrawer({
  open,
  ordered,
  lines,
  total,
  count,
  onClose,
  onInc,
  onDec,
  onCheckout,
}) {
  return (
    <div className={`fixed inset-0 z-40 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/60 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-label="Ваш заказ"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-cream shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b-2 border-ink px-6 py-5">
          <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold uppercase">
            <BagIcon className="h-5 w-5 text-orange-deep" />
            Ваш заказ
          </h3>
          <button
            onClick={onClose}
            aria-label="Закрыть заказ"
            className="flex h-9 w-9 items-center justify-center border-2 border-ink/30 transition-colors hover:border-ink hover:bg-ink hover:text-cream"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {ordered ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf/15 text-leaf">
              <CheckIcon className="h-8 w-8" />
            </span>
            <p className="font-display text-2xl font-semibold uppercase">Заказ принят</p>
            <p className="text-sm leading-relaxed text-ink-soft">
              Перезвоним в течение десяти минут и подтвердим состав.
            </p>
            <button
              onClick={onClose}
              className="mt-2 bg-orange px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Готово
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <p className="font-display text-xl font-semibold uppercase">Пока пусто</p>
            <p className="text-sm text-ink-soft">
              Добавьте кофе или десерт из меню. Они появятся здесь.
            </p>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map((line) => (
                <Line key={line.item.id} line={line} onInc={onInc} onDec={onDec} />
              ))}
            </ul>
            <div className="border-t-2 border-ink px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-ink-soft">Итого, {count} шт.</span>
                <span className="font-display text-2xl font-semibold">{total} ₽</span>
              </div>
              <button
                onClick={onCheckout}
                className="mt-4 w-full bg-orange py-3.5 text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                Заказать
              </button>
              <p className="mt-3 text-center text-xs text-ink-soft">
                Оплата при получении: картой или наличными.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
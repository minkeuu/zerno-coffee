export default function Visit() {
  return (
    <section id="visit" className="bg-wine text-cream">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-2 md:py-28 lg:gap-20">
        <div>
          <h2 className="font-display text-5xl font-semibold uppercase leading-[1.05] md:text-6xl">
            Ждём каждое утро
          </h2>
          <p className="mt-7 max-w-sm text-lg leading-relaxed text-cream/85">
            Ул. Ленина, 12, вход со двора. Ищите вывеску с оранжевым зерном. Семь минут пешком
            от метро «Тверская».
          </p>
          <a
            href="tel:+79001234567"
            className="mt-7 inline-block font-display text-2xl font-semibold transition-colors hover:text-mustard"
          >
            +7 (900) 123-45-67
          </a>
          <div className="mt-8 flex gap-3">
            <a
              href="#"
              className="border-2 border-cream/40 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-cream hover:text-wine"
            >
              Telegram
            </a>
            <a
              href="#"
              className="border-2 border-cream/40 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-cream hover:text-wine"
            >
              ВКонтакте
            </a>
          </div>
        </div>

        <div className="border-2 border-ink bg-card p-8 text-ink shadow-[10px_10px_0_rgba(0,0,0,0.25)] md:p-9">
          <h3 className="font-display text-xl font-semibold uppercase">Часы</h3>
          <dl className="mt-6 space-y-4">
            <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-line pb-4">
              <dt className="text-ink-soft">Пн–Пт</dt>
              <dd className="font-display text-lg font-semibold">8:00–22:00</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-line pb-4">
              <dt className="text-ink-soft">Сб–Вс</dt>
              <dd className="font-display text-lg font-semibold">9:00–22:00</dd>
            </div>
          </dl>
          <div className="mt-7 space-y-3 text-sm leading-relaxed text-ink-soft">
            <p>Скидка 30 ₽ за свой стакан.</p>
            <p>В зале готовим при вас. На вынос соберём за пять минут.</p>
            <p>Dogs friendly: миски и вода у входа.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
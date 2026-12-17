import { Bag, BeanCrumbs, StampBadge } from './Bags.jsx'

const stickers = [
  { text: 'своя обжарка', cls: 'bg-mustard text-ink -rotate-3' },
  { text: 'партия №47', cls: 'bg-card text-ink border-2 border-ink rotate-2' },
  { text: 'с 2019', cls: 'bg-leaf text-cream -rotate-1' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap gap-2.5">
            {stickers.map((s) => (
              <span key={s.text} className={`rounded-full px-4 py-1 font-hand text-xl font-semibold ${s.cls}`}>
                {s.text}
              </span>
            ))}
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.3rem,6vw,4.2rem)] font-semibold uppercase leading-[1.02] tracking-tight">
            Кофе, которое
            <br />
            обжарили{' '}
            <span className="font-hand normal-case text-orange-deep" style={{ fontSize: '1.15em' }}>
              вчера
            </span>
          </h1>

          <p className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft">
            Ростер стоит в зале. Партии по 12 кг, обжарка по вторникам и пятницам. Дата обжарки
            на каждой пачке.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="bg-orange px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Смотреть меню
            </a>
            <a
              href="#visit"
              className="border-2 border-ink px-7 py-3.5 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-cream"
            >
              Как нас найти
            </a>
          </div>

          <p className="mt-9 flex items-center gap-2.5 text-[15px] text-ink-soft">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-leaf" />
            Ежедневно с 8:00 до 22:00. Ул. Ленина, 12
          </p>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[10/9] w-full max-w-[440px]">
            <BeanCrumbs className="absolute -left-2 bottom-10 h-24 w-24 opacity-80 max-md:hidden" />

            <Bag
              origin="Эфиопия"
              sub="светлая обжарка"
              labelColor="#f2a33a"
              labelInk="#221410"
              rot={-8}
              delay={0.15}
              className="absolute bottom-0 left-0 z-10 w-[40%]"
            />
            <Bag
              origin="Бразилия"
              sub="средняя обжарка"
              labelColor="#3f6639"
              labelInk="#f5eeda"
              rot={2}
              delay={0.3}
              className="absolute bottom-2 left-[30%] z-20 w-[42%]"
            />
            <Bag
              origin="Кения"
              sub="тёмная обжарка"
              labelColor="#c02f21"
              labelInk="#f5eeda"
              rot={9}
              delay={0.45}
              className="absolute bottom-0 right-0 z-10 w-[40%]"
            />

            <StampBadge className="absolute -right-3 -top-8 z-30 h-28 w-28 md:h-32 md:w-32" />
          </div>

          <p className="mt-6 text-center font-hand text-2xl text-ink-soft">
            пачки на вынос, помол на кассе
          </p>
        </div>
      </div>
    </section>
  )
}
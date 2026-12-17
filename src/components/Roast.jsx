import { origins } from '../data/menu.js'
import roastMachine from '../assets/roast-machine.jpg'
import roastStages from '../assets/roast-stages.jpg'

const steps = [
  {
    title: 'Ферма',
    text: 'Берём зерно у импортёров, которые знают фермы поимённо. На пачке: страна, регион, высота.',
  },
  {
    title: 'Обжарка',
    text: 'Ростер в зале. Партии по 12 кг, вторник и пятница. Печатаем дату обжарки, а не срок годности.',
  },
  {
    title: 'Чашка',
    text: 'Что не продалось за две недели, не идёт в эспрессо. Только фильтр. Бариста расскажет, что сегодня в чашке.',
  },
]

const stageLabels = [
  { text: 'зелёное зерно', cls: 'bg-leaf text-cream -rotate-2' },
  { text: 'светлая обжарка', cls: 'bg-mustard text-ink rotate-1' },
  { text: 'тёмная обжарка', cls: 'bg-cherry text-cream -rotate-1' },
]

export default function Roast() {
  return (
    <section id="roast" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-5xl font-semibold uppercase md:text-6xl">Путь зерна</h2>
        <p className="font-hand text-2xl text-orange-deep">от фермы до чашки</p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
        <div className="relative">
          <img
            src={roastMachine}
            alt="Цех обжарки: ростер и команда вокруг него"
            loading="lazy"
            className="w-full rotate-1 border-2 border-ink object-cover shadow-[10px_10px_0_rgba(34,20,16,0.18)]"
          />
          <span className="absolute -bottom-5 left-6 -rotate-3 rounded-full border-2 border-ink bg-mustard px-4 py-1 font-hand text-xl font-semibold text-ink">
            партии по 12 кг
          </span>
        </div>

        <ol className="grid gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-4">
              <p className="font-display text-3xl font-semibold text-orange">0{i + 1}</p>
              <h3 className="mt-1.5 font-display text-xl font-semibold uppercase">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-20">
        <img
          src={roastStages}
          alt="Три ступени обжарки: зелёное, среднее и тёмное зерно в белых лодочках"
          loading="lazy"
          className="w-full -rotate-1 border-2 border-ink object-cover shadow-[10px_10px_0_rgba(34,20,16,0.18)]"
        />
        <div className="mt-5 flex flex-wrap justify-around gap-3">
          {stageLabels.map((s) => (
            <span key={s.text} className={`rounded-full px-4 py-1 font-hand text-xl font-semibold ${s.cls}`}>
              {s.text}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <h3 className="font-display text-xl font-semibold uppercase">Что на полке</h3>
        <ul className="mt-4 grid gap-x-14 md:grid-cols-2">
          {origins.map((o) => (
            <li
              key={o.country}
              className="flex items-baseline justify-between gap-4 border-t-2 border-ink/15 py-4"
            >
              <div className="min-w-0">
                <p className="font-medium">{o.country}</p>
                <p className="mt-0.5 text-sm text-ink-soft">
                  {o.notes}. Для {o.use}
                </p>
              </div>
              <span className="whitespace-nowrap rounded-full bg-mustard px-3 py-0.5 text-xs font-semibold uppercase text-ink">
                {o.roast}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink-soft">
          На каждой пачке ферма, высота, обработка и дата обжарки. Спросите бариста, почему
          именно это зерно.
        </p>
      </div>
    </section>
  )
}
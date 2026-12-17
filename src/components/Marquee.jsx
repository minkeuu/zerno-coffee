const items = [
  'обжарка вторник и пятница',
  'партия №47: Эфиопия Иргачефф',
  'фильтр и эспрессо',
  'десерты своей кондитерской',
  'альтернативное молоко бесплатно',
  'свой стакан: скидка 30 ₽',
]

function Row() {
  return (
    <>
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="px-5">{t}</span>
          <span aria-hidden="true" className="text-ink/50">
            ✦
          </span>
        </span>
      ))}
    </>
  )
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-orange py-3 text-ink">
      <div className="animate-marquee flex w-max font-display text-sm font-medium uppercase tracking-[0.12em]">
        <Row />
        <Row />
      </div>
    </div>
  )
}
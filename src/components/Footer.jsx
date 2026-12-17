import { BeanIcon } from './icons.jsx'

export default function Footer() {
  return (
    <footer className="bg-roast text-cream/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm md:flex-row">
        <p className="flex items-center gap-2">
          <BeanIcon className="h-5 w-5 text-orange" />
          © 2026 кофейня «Зерно», ул. Ленина, 12
        </p>
        <p>Обжарка: вт и пт. Фильтр: каждый день.</p>
        <p className="text-cream/45">Фото обжарки: Wikimedia Commons, CC0 (Fabriemo, Rramirezj)</p>
      </div>
    </footer>
  )
}
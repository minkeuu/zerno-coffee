export const categories = [
  { id: 'all', label: 'Всё' },
  { id: 'coffee', label: 'Кофе' },
  { id: 'authored', label: 'Авторское' },
  { id: 'dessert', label: 'Десерты' },
]

export const menuItems = [
  { id: 1, cat: 'coffee', name: 'Эспрессо', desc: 'двойной, на зёрнах Эфиопия', price: 130, tag: 'хит' },
  { id: 2, cat: 'coffee', name: 'Капучино', desc: '200 мл, плотное молоко', price: 220 },
  { id: 3, cat: 'coffee', name: 'Флэт уайт', desc: 'двойной эспрессо, тонкая пенка', price: 260, tag: 'хит' },
  { id: 4, cat: 'coffee', name: 'Латте', desc: 'мягкий, молочный', price: 240 },
  { id: 5, cat: 'coffee', name: 'Фильтр', desc: 'Эфиопия Иргачефф или Бразилия Серрадо', price: 200, tag: 'новинка' },
  { id: 6, cat: 'coffee', name: 'Раф', desc: 'ванильный или солёная карамель', price: 290 },
  { id: 7, cat: 'authored', name: 'Какао', desc: 'на цельном молоке, шоколад 70%', price: 230 },
  { id: 8, cat: 'authored', name: 'Облепиховый чай', desc: 'с имбирём и мёдом, 400 мл', price: 280 },
  { id: 9, cat: 'authored', name: 'Лимонад «Груша и базилик»', desc: 'свежий, менее сладкий', price: 270, tag: 'новинка' },
  { id: 10, cat: 'authored', name: 'Молочный коктейль', desc: 'ваниль, шоколад или клубника', price: 320 },
  { id: 11, cat: 'dessert', name: 'Тирамису', desc: 'классический, с маскарпоне', price: 290, tag: 'хит' },
  { id: 12, cat: 'dessert', name: 'Сырник', desc: 'в сметане, с малиновым соусом', price: 240 },
  { id: 13, cat: 'dessert', name: 'Брауни', desc: 'шоколадный, с грецким орехом', price: 230 },
  { id: 14, cat: 'dessert', name: 'Морковный торт', desc: 'с кремом и апельсиновой цедрой', price: 260 },
]

export const origins = [
  { country: 'Эфиопия, Иргачефф', notes: 'ягода и жасмин', roast: 'light roast', use: 'фильтр' },
  { country: 'Бразилия, Серрадо', notes: 'шоколад и фундук', roast: 'medium roast', use: 'эспрессо' },
  { country: 'Колумбия, Уила', notes: 'карамель и красное яблоко', roast: 'medium roast', use: 'баланс' },
  { country: 'Кения, Ньери', notes: 'чёрная смородина', roast: 'light roast', use: 'фильтр' },
]
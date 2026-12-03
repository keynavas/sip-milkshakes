/* Sabores, textos e preços — edite aqui. */
/* price: troque 'R$ 00,00' pelo valor real de cada sabor. */
window.SIP_FLAVORS = (function () {
var FLAVORS = [
  { key: 'matcha', cat: 'cha', label: 'Milkshake de matcha', full: 'Matcha', word: 'MATCHA', cardBg: '#155201', price: 'R$ 00,00', n1: '', n2: 'Matcha', tag: 'Verde e refrescante', accent: '#B5E07A', bg: '#0F2A0C',
    desc: 'Matcha batido com leite cremoso e gelo, com fios de calda de matcha por dentro e chantilly por cima.',
    ing: ['Matcha', 'Leite cremoso', 'Chantilly', 'Calda de matcha'] },
  { key: 'coffee', cat: 'cafe', label: 'Milkshake de café', full: 'Coffee', word: 'COFFEE', cardBg: '#582B12', price: 'R$ 00,00', n1: '', n2: 'Coffee', tag: 'O clássico gelado', accent: '#E8B07A', bg: '#2A1810',
    desc: 'Espresso encorpado batido com leite cremoso e gelo, finalizado com chantilly e fios de calda de café.',
    ing: ['Espresso', 'Leite cremoso', 'Chantilly', 'Calda de café'] },
  { key: 'strawberry', cat: 'frutas', label: 'Milkshake de morango', full: 'Strawberry Crush', word: 'STRAWBERRY', cardBg: '#842732', price: 'R$ 00,00', n1: 'Strawberry', n2: 'Crush', tag: 'Doce e vibrante', accent: '#FFA3AE', bg: '#3A0D16',
    desc: 'Morangos frescos batidos com leite gelado, em camadas de calda de morango e chantilly por cima.',
    ing: ['Morango fresco', 'Calda de morango', 'Leite gelado', 'Chantilly'] },
  { key: 'tropical', cat: 'frutas', label: 'Milkshake tropical', full: 'Tropical Escape', word: 'TROPICAL', cardBg: '#AE6411', price: 'R$ 00,00', n1: 'Tropical', n2: 'Escape', tag: 'Férias num copo', accent: '#8FE0D2', bg: '#4A2A06',
    desc: 'Manga, maracujá e abacaxi sobre uma base cremosa, com um fio de calda de maracujá. Leve e ensolarado.',
    ing: ['Manga', 'Maracujá', 'Abacaxi', 'Calda de maracujá'] },
  { key: 'berry', cat: 'frutas', label: 'Milkshake de frutas vermelhas', full: 'Berry Dream', word: 'BERRY', cardBg: '#70265E', price: 'R$ 00,00', n1: 'Berry', n2: 'Dream', tag: 'Frutas vermelhas', accent: '#DDB0FF', bg: '#2C0F30',
    desc: 'Mirtilo, framboesa e amora batidos com leite, entremeados por calda de frutas vermelhas e chantilly.',
    ing: ['Mirtilo', 'Framboesa', 'Amora', 'Calda de frutas vermelhas'] },
  { key: 'mocha', cat: 'cafe', label: 'Milkshake de café e chocolate', full: 'Midnight Mocha', word: 'MOCHA', cardBg: '#1F1F23', price: 'R$ 00,00', n1: 'Midnight', n2: 'Mocha', tag: 'Para os noturnos', accent: '#DDB27E', bg: '#16120F',
    desc: 'Café e chocolate meio amargo num shake denso e sedoso, coberto de chantilly e calda de chocolate.',
    ing: ['Espresso', 'Chocolate meio amargo', 'Chantilly', 'Calda de chocolate'] }
];
var FOCUS = {
  matcha: { pick: [2, 5, 0], title: 'Folhas de chá verde', text: 'O matcha é feito de folhas de chá verde moídas até virar um pó fino. Batido com leite, ganha cor viva, um amargor delicado e final adocicado.', notes: ['Herbal', 'Suave', 'Cremoso'] },
  coffee: { pick: [2, 11, 12], title: 'Grãos de café', text: 'Os grãos torrados dão ao espresso o aroma intenso e o amargor equilibrado que contrastam com o leite gelado e o chantilly.', notes: ['Torrado', 'Intenso', 'Aromático'] },
  strawberry: { pick: [11, 1, 9], title: 'Morango', text: 'Doce e levemente ácido, o morango é a estrela do copo: vai batido na base e também em calda, desenhando as camadas vermelhas.', notes: ['Doce', 'Frutado', 'Fresco'] },
  tropical: { pick: [3, 6, 9], title: 'Maracujá, manga e abacaxi', text: 'Três frutas tropicais em equilíbrio: a acidez do maracujá, a doçura da manga e o frescor suculento do abacaxi.', notes: ['Cítrico', 'Tropical', 'Refrescante'] },
  berry: { pick: [1, 2, 11], title: 'Mirtilo, framboesa e amora', text: 'As frutas vermelhas trazem cor intensa e um sabor entre o doce e o azedinho, que se encaixa na base cremosa do shake.', notes: ['Frutado', 'Azedinho', 'Intenso'] },
  mocha: { pick: [6, 9, 3], title: 'Chocolate e café', text: 'Chocolate meio amargo e espresso se completam: um traz doçura e corpo, o outro profundidade e aroma.', notes: ['Chocolate', 'Encorpado', 'Torrado'] }
};
return { FLAVORS: FLAVORS, FOCUS: FOCUS };
})();

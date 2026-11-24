/* Datos de la galería de Camila Pérez (@letart.arlet).
 *
 * OBRAS: array global. Cada obra:
 *   id      identificador (coincide con el nombre del archivo de imagen)
 *   sala    id de una sala de SALAS
 *   titulo  título provisional
 *   tecnica técnica tal como aparece en el portafolio
 *   medidas "ancho × alto cm"; cadena vacía si no hay medidas (se omite en la cédula)
 *   img     ruta relativa a la imagen (jpg) dentro de img/
 *   alt     texto alternativo descriptivo en español
 *   nota    opcional: se muestra en cursiva bajo la cédula
 *
 * Las medidas se leen como "ancho x alto" para calcular la proporción del cuadro.
 */

// TODO: número de WhatsApp con código de país y solo dígitos (ej. '5215512345678').
// Mientras esté vacío, los botones de consulta enlazan al Instagram.
const WHATSAPP = '';

const INSTAGRAM = 'https://instagram.com/letart.arlet';

const ARTISTA = {
  nombre: 'Camila Pérez',
  marca: 'letart.arlet',
  instagram: INSTAGRAM,
};

// Salas en orden de recorrido. El subtítulo de MASCOTAS viene del portafolio;
// el de las demás salas es provisional.
const SALAS = [
  { id: 'mascotas',   nombre: 'MASCOTAS',     sub: 'CUADROS / LLAVEROS' },
  { id: 'naturaleza', nombre: 'NATURALEZA',   sub: 'PAISAJE Y FLORA' },
  { id: 'replicas',   nombre: 'RÉPLICAS',     sub: 'HOMENAJE A GRANDES MAESTROS' },
  { id: 'digital',    nombre: 'ARTE DIGITAL', sub: 'SERIE ILUSTRADA' },
  { id: 'libre',      nombre: 'ESTILO LIBRE', sub: 'TÉCNICAS VARIADAS' },
  { id: 'textiles',   nombre: 'TEXTILES',     sub: 'INTERVENCIONES EN PRENDAS' },
];

const OBRAS = [
  // ---- MASCOTAS ----
  {
    id: 'mascotas-husky',
    sala: 'mascotas',
    titulo: 'Husky al sol',
    tecnica: 'Pintura al óleo',
    medidas: '10 × 15 cm',
    img: 'img/mascotas-husky.jpg',
    alt: 'Pintura al óleo de un perro husky iluminado por el sol',
  },
  {
    id: 'mascotas-tiburon-gatos',
    sala: 'mascotas',
    titulo: 'Tormenta sobre el tiburón',
    tecnica: 'Óleo',
    medidas: '19 × 19 cm',
    img: 'img/mascotas-tiburon-gatos.jpg',
    alt: 'Pintura al óleo de un tiburón bajo un cielo de tormenta, con gatos',
  },
  {
    id: 'mascotas-caniches',
    sala: 'mascotas',
    titulo: 'Dúo en azul',
    tecnica: 'Óleo',
    medidas: '40 × 30 cm',
    img: 'img/mascotas-caniches.jpg',
    alt: 'Pintura al óleo de dos caniches sobre un fondo azul',
  },
  {
    id: 'mascotas-gata-alas',
    sala: 'mascotas',
    titulo: 'Gata de hadas',
    tecnica: 'Óleo',
    medidas: '40 × 30 cm',
    img: 'img/mascotas-gata-alas.jpg',
    alt: 'Pintura al óleo de una gata con alas de hada',
  },
  {
    id: 'mascotas-gato-atigrado',
    sala: 'mascotas',
    titulo: 'Mirada verde',
    tecnica: 'Óleo',
    medidas: '30 × 20 cm',
    img: 'img/mascotas-gato-atigrado.jpg',
    alt: 'Pintura al óleo de un gato atigrado de mirada verde',
  },
  {
    id: 'mascotas-perro-gris',
    sala: 'mascotas',
    titulo: 'Retrato con orejas',
    tecnica: 'Óleo',
    medidas: '10 × 15 cm',
    img: 'img/mascotas-perro-gris.jpg',
    alt: 'Pintura al óleo de un perro gris de orejas grandes',
  },
  {
    id: 'mascotas-llaveros',
    sala: 'mascotas',
    titulo: 'Llaveros de mascotas',
    tecnica: 'Pintura al óleo',
    medidas: '3.5 × 5 cm cada uno',
    img: 'img/mascotas-llaveros.jpg',
    alt: 'Llaveros pintados al óleo con retratos de mascotas',
  },

  // ---- NATURALEZA ----
  {
    id: 'naturaleza-lirios',
    sala: 'naturaleza',
    titulo: 'Lirios',
    tecnica: 'Óleo',
    medidas: '40 × 30 cm',
    img: 'img/naturaleza-lirios.jpg',
    alt: 'Pintura al óleo de un ramo de lirios',
  },
  {
    id: 'naturaleza-paisaje',
    sala: 'naturaleza',
    titulo: 'Prado y nube',
    tecnica: 'Pintura acrílica',
    medidas: '20 × 15 cm',
    img: 'img/naturaleza-paisaje.jpg',
    alt: 'Pintura acrílica de un prado bajo una nube',
  },

  // ---- RÉPLICAS ----
  {
    id: 'replicas-modigliani',
    sala: 'replicas',
    titulo: 'Young Girl with Loose Hair',
    tecnica: 'Óleo',
    medidas: '40 × 30 cm',
    img: 'img/replicas-modigliani.jpg',
    alt: 'Réplica al óleo de una joven de cabello suelto, al estilo de Amedeo Modigliani',
    nota: 'Réplica de Amedeo Modigliani',
  },
  {
    id: 'replicas-renoir',
    sala: 'replicas',
    titulo: 'Retrato de Madeleine Adam',
    tecnica: 'Lápices de madera',
    medidas: '40 × 30 cm',
    img: 'img/replicas-renoir.jpg',
    alt: 'Réplica con lápices de madera de un retrato de Madeleine Adam, al estilo de Pierre-Auguste Renoir',
    nota: 'Réplica de Pierre-Auguste Renoir',
  },

  // ---- ARTE DIGITAL ----
  {
    id: 'digital-escarabajo',
    sala: 'digital',
    titulo: 'Escarabajo',
    tecnica: 'Ilustración digital',
    medidas: '',
    img: 'img/digital-escarabajo.jpg',
    alt: 'Ilustración digital de un escarabajo',
  },
  {
    id: 'digital-pulpo',
    sala: 'digital',
    titulo: 'Pulpo',
    tecnica: 'Ilustración digital',
    medidas: '',
    img: 'img/digital-pulpo.jpg',
    alt: 'Ilustración digital de un pulpo',
  },
  {
    id: 'digital-cruz',
    sala: 'digital',
    titulo: 'La cruz en el pecho calibra mi cuerpo',
    tecnica: 'Ilustración digital',
    medidas: '',
    img: 'img/digital-cruz.jpg',
    alt: 'Ilustración digital de la serie con la frase «La cruz en el pecho calibra mi cuerpo»',
    nota: 'Serie de ilustraciones digitales',
  },
  {
    id: 'digital-corazon',
    sala: 'digital',
    titulo: 'Pero mi corazón nunca ha sido mío',
    tecnica: 'Ilustración digital',
    medidas: '',
    img: 'img/digital-corazon.jpg',
    alt: 'Ilustración digital de la serie con la frase «Pero mi corazón nunca ha sido mío»',
    nota: 'Serie de ilustraciones digitales',
  },
  {
    id: 'digital-alas',
    sala: 'digital',
    titulo: 'Aquí tienes este homenaje',
    tecnica: 'Ilustración digital',
    medidas: '',
    img: 'img/digital-alas.jpg',
    alt: 'Ilustración digital de la serie con la frase «Aquí tienes este homenaje»',
    nota: 'Serie de ilustraciones digitales',
  },
  {
    id: 'digital-perla',
    sala: 'digital',
    titulo: 'Es una perla, nadie se fía',
    tecnica: 'Ilustración digital',
    medidas: '',
    img: 'img/digital-perla.jpg',
    alt: 'Ilustración digital de la serie con la frase «Es una perla, nadie se fía»',
    nota: 'Serie de ilustraciones digitales',
  },
  {
    id: 'digital-mundo',
    sala: 'digital',
    titulo: 'Quisiera renegar de este mundo',
    tecnica: 'Ilustración digital',
    medidas: '',
    img: 'img/digital-mundo.jpg',
    alt: 'Ilustración digital de la serie con la frase «Quisiera renegar de este mundo»',
    nota: 'Serie de ilustraciones digitales',
  },

  // ---- ESTILO LIBRE ----
  {
    id: 'libre-figura',
    sala: 'libre',
    titulo: 'Figura en llamas',
    tecnica: 'Pintura acrílica',
    medidas: '40 × 30 cm',
    img: 'img/libre-figura.jpg',
    alt: 'Pintura acrílica de una figura envuelta en llamas',
  },
  {
    id: 'libre-pastel',
    sala: 'libre',
    titulo: 'Pastel de moras',
    tecnica: 'Acuarela',
    medidas: '20 × 15 cm',
    img: 'img/libre-pastel.jpg',
    alt: 'Acuarela de un pastel de moras',
  },
  {
    id: 'libre-silla',
    sala: 'libre',
    titulo: 'Silla roja',
    tecnica: 'Óleo',
    medidas: '20 × 15 cm',
    img: 'img/libre-silla.jpg',
    alt: 'Óleo de una silla roja',
  },

  // ---- TEXTILES ----
  {
    id: 'textiles-chaqueta',
    sala: 'textiles',
    titulo: 'Chaqueta negra',
    tecnica: 'Pintura sobre chaqueta de mezclilla',
    medidas: '',
    img: 'img/textiles-chaqueta.jpg',
    alt: 'Chaqueta de mezclilla negra intervenida con pintura',
  },
];

// Exposición explícita como globales para los demás scripts.
window.OBRAS = OBRAS;
window.SALAS = SALAS;

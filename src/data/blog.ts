import { ASSETS } from './brand';

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogArticle {
  slug: string;
  category: string;
  targetKeyword: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readTime: string;
  statusLabel: string;
  isProvisional: boolean;
  sections: BlogArticleSection[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'donde-comer-sushi-en-berango',
    category: 'Sushi en Berango',
    targetKeyword: 'Sushi en Berango',
    title: 'Dónde comer sushi en Berango',
    excerpt:
      'En el entorno comercial de Landaida Goikoa, URUMI reúne más de 200 propuestas de cocina japonesa y asiática con formato buffet y parking gratuito.',
    image: ASSETS.realUramakiChopsticks,
    imageAlt: 'Uramaki de salmón y aguacate servido en URUMI Berango',
    readTime: '3 min de lectura',
    statusLabel: 'Artículo URUMI',
    isProvisional: false,
    sections: [
      {
        heading: 'Una nueva referencia gastronómica en Uribe Kosta',
        paragraphs: [
          'Quienes buscan sushi en Berango o cerca de Getxo encuentran en URUMI (Errementariena Kalea, 6) un amplio restaurante asiático diseñado para disfrutar sin prisas y con comodidad de acceso gracias a su parking gratuito.',
          'Su propuesta combina piezas frías recién elaboradas con especialidades calientes de cocina asiática en un único recorrido gastronómico.',
        ],
      },
      {
        heading: 'Variedad para todos los gustos en la misma mesa',
        paragraphs: [
          'Desde uramaki y nigiri hasta sashimi, arroces, noodles y dim sum, el formato permite compartir diferentes estilos en pareja, con amigos o en familia.',
        ],
      },
    ],
  },
  {
    slug: 'que-es-un-buffet-japones-y-como-funciona',
    category: 'Buffet Japonés',
    targetKeyword: 'Buffet japonés',
    title: 'Qué es un buffet japonés y cómo funciona',
    excerpt:
      'Cómo disfrutar de un buffet asiático moderno pidiendo por rondas desde la mesa para saborear cada plato recién preparado.',
    image: ASSETS.realToastWineTable,
    imageAlt: 'Comida y brindis en mesa de URUMI Berango con dim sum, sashimi y sushi',
    readTime: '4 min de lectura',
    statusLabel: 'Artículo URUMI',
    isProvisional: false,
    sections: [
      {
        heading: 'Pedir en rondas para mantener la frescura',
        paragraphs: [
          'A diferencia de los buffets tradicionales con bandejas expositoras, los restaurantes asiáticos actuales permiten seleccionar los platos en rondas directamente desde la mesa, recibiendo cada propuesta recién hecha.',
          'Esta dinámica facilita probar pequeñas cantidades de más de 200 especialidades disponibles sin saturar la mesa desde el primer momento.',
        ],
      },
      {
        heading: 'Tarifas claras según franja y día',
        paragraphs: [
          'El precio se adapta al momento de la visita: mediodía entre semana, noches de lunes a jueves o fines de semana y festivos, con tarifas específicas para público infantil.',
        ],
      },
    ],
  },
  {
    slug: 'diferencias-entre-sushi-sashimi-y-nigiri',
    category: 'Tipos de Sushi',
    targetKeyword: 'Tipos de sushi',
    title: 'Diferencias entre sushi, sashimi y nigiri',
    excerpt:
      'Una guía clara para distinguir los cortes puros de sashimi, el equilibrio del nigiri clásico y la versatilidad de los uramakis.',
    image: ASSETS.realSashimiSalmon,
    imageAlt: 'Sashimi de salmón fresco en URUMI Berango',
    readTime: '3 min de lectura',
    statusLabel: 'Artículo URUMI',
    isProvisional: false,
    sections: [
      {
        heading: 'Sushi como familia gastronómica',
        paragraphs: [
          'Aunque solemos llamar sushi a cualquier pieza japonesa, el término define en realidad cualquier preparación que combina arroz sazonado con vinagre de arroz junto a pescado, marisco o vegetales.',
        ],
      },
      {
        heading: 'Nigiri, uramaki y sashimi: tres formas de disfrutarlo',
        paragraphs: [
          'El nigiri moldea a mano una base de arroz cubierta por una lámina de pescado; el uramaki sitúa el arroz en el exterior envolviendo el alga nori y el relleno; y el sashimi prescinde por completo del arroz para destacar la textura del corte.',
        ],
      },
    ],
  },
  {
    slug: 'donde-comer-en-berango-con-amigos-o-familia',
    category: 'Restaurantes en Berango',
    targetKeyword: 'Restaurantes en Berango',
    title: 'Dónde comer en Berango con amigos o familia',
    excerpt:
      'Por qué un restaurante asiático amplio con parking gratuito y menú variado facilita las reuniones de grupos, familias y comidas cerca de Getxo.',
    image: ASSETS.realInteriorSalon,
    imageAlt: 'Salón amplio de URUMI Berango preparado para grupos y familias',
    readTime: '3 min de lectura',
    statusLabel: 'Artículo URUMI',
    isProvisional: false,
    sections: [
      {
        heading: 'Comodidad de acceso y espacio amplio',
        paragraphs: [
          'Organizar una comida o cena en grupo resulta mucho más sencillo cuando el local ofrece amplitud entre mesas, ubicación práctica en Berango y aparcamiento gratuito para quienes llegan desde Getxo, Sopela o Bilbao.',
        ],
      },
      {
        heading: 'Una carta para gustos diversos',
        paragraphs: [
          'Al reunir sushi, platos calientes, arroces, noodles y opciones infantiles en el mismo formato, cada comensal encuentra propuestas a su medida sin tener que renunciar a compartir mesa.',
        ],
      },
    ],
  },
  {
    slug: 'descubre-la-gastronomia-asiatica-platos-imprescindibles',
    category: 'Comida Asiática',
    targetKeyword: 'Comida asiática',
    title: 'Descubre la gastronomía asiática: platos imprescindibles',
    excerpt:
      'Del dim sum al vapor a los arroces y fideos salteados: un recorrido por las propuestas calientes que complementan al sushi.',
    image: ASSETS.realDimSumChopsticks,
    imageAlt: 'Dim sum al vapor en cesta de bambú en URUMI Berango',
    readTime: '4 min de lectura',
    statusLabel: 'Artículo URUMI',
    isProvisional: false,
    sections: [
      {
        heading: 'Mucho más allá de las piezas frías',
        paragraphs: [
          'La cocina asiática destaca por la riqueza de sus contrastes térmicos y de textura. Combinar piezas frías de sushi con platos recién salteados al wok o cocinados al vapor convierte la comida en un recorrido completo.',
        ],
      },
      {
        heading: 'Dim sum, gyozas, arroces y noodles',
        paragraphs: [
          'Alternar bocados suaves de dim sum y gyozas doradas con arroces aromáticos y fideos asiáticos aporta ritmo y variedad en cada ronda en mesa.',
        ],
      },
    ],
  },
];

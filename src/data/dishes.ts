import { ASSETS } from './brand';

export const DISH_CATEGORIES = [
  'Sushi y uramaki',
  'Nigiri',
  'Sashimi',
  'Dim sum',
  'Gyozas',
  'Tempura',
  'Arroces',
  'Noodles',
  'Especialidades calientes',
] as const;

export type DishCategory = (typeof DISH_CATEGORIES)[number];

export interface DishItem {
  id: string;
  name: string;
  category: DishCategory;
  image: string;
  imageAlt: string;
  note: string;
  isProvisional: boolean;
}

export const FEATURED_DISHES: DishItem[] = [
  {
    id: 'sushi-uramaki',
    name: 'Sushi y Uramaki',
    category: 'Sushi y uramaki',
    image: ASSETS.realUramakiChopsticks,
    imageAlt: 'Uramaki de salmón y aguacate sostenido con palillos en URUMI Berango',
    note: 'Variedad de piezas japonesas en URUMI',
    isProvisional: false,
  },
  {
    id: 'nigiri-artesanal',
    name: 'Nigiri',
    category: 'Nigiri',
    image: ASSETS.realPlatosSpread,
    imageAlt: 'Bandejas de nigiris y rolls servidos en URUMI Berango',
    note: 'Selección de nigiris en URUMI',
    isProvisional: false,
  },
  {
    id: 'sashimi-pescado',
    name: 'Sashimi y Pescado',
    category: 'Sashimi',
    image: ASSETS.realSashimiSalmon,
    imageAlt: 'Corte de sashimi de salmón fresco sobre salsa de soja en URUMI',
    note: 'Especialidades de pescado en URUMI',
    isProvisional: false,
  },
  {
    id: 'dim-sum-bocados',
    name: 'Dim Sum',
    category: 'Dim sum',
    image: ASSETS.realDimSumChopsticks,
    imageAlt: 'Dim sum al vapor en cesta de bambú servido en URUMI Berango',
    note: 'Bocados y especialidades asiáticas',
    isProvisional: false,
  },
  {
    id: 'gyozas-plancha',
    name: 'Gyozas',
    category: 'Gyozas',
    image: ASSETS.gyozasTempura,
    imageAlt: 'Gyozas doradas servidas con salsa de acompañamiento',
    note: 'Propuesta caliente para compartir',
    isProvisional: false,
  },
  {
    id: 'tempura-crujiente',
    name: 'Tempura',
    category: 'Tempura',
    image: ASSETS.realToastWineTable,
    imageAlt: 'Mesa en URUMI con sushi, dim sum y especialidades crujientes',
    note: 'Crujiente al estilo japonés en URUMI',
    isProvisional: false,
  },
  {
    id: 'arroces-asiaticos',
    name: 'Arroces',
    category: 'Arroces',
    image: ASSETS.riceNoodles,
    imageAlt: 'Preparaciones de arroz asiático servidas en cuenco de gres',
    note: 'Distintas preparaciones asiáticas',
    isProvisional: false,
  },
  {
    id: 'fideos-noodles',
    name: 'Fideos y Noodles',
    category: 'Noodles',
    image: ASSETS.riceNoodles,
    imageAlt: 'Noodles asiáticos salteados al wok con verduras',
    note: 'Platos calientes asiáticos',
    isProvisional: false,
  },
  {
    id: 'especialidades-calientes',
    name: 'Especialidades Calientes',
    category: 'Especialidades calientes',
    image: ASSETS.realPlatosSpread,
    imageAlt: 'Especialidades de carne y platos asiáticos en URUMI Berango',
    note: 'Propuestas calientes y cortes en URUMI',
    isProvisional: false,
  },
];

export interface GallerySlide {
  id: string;
  title: string;
  tag: 'Platos' | 'Sushi' | 'Espacios' | 'Instalaciones' | 'Detalles gastronómicos';
  image: string;
  alt: string;
  isProvisional: boolean;
}

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-uramaki-real',
    title: 'Uramaki de salmón y aguacate en URUMI',
    tag: 'Sushi',
    image: ASSETS.realUramakiChopsticks,
    alt: 'Uramaki de salmón y aguacate sostenido con palillos en URUMI Berango',
    isProvisional: false,
  },
  {
    id: 'gal-salon-real',
    title: 'Salón principal y arquitectura interior de URUMI',
    tag: 'Espacios',
    image: ASSETS.realInteriorSalon,
    alt: 'Salón de URUMI Berango con sillones mostaza, celosías doradas y luminarias',
    isProvisional: false,
  },
  {
    id: 'gal-mesa-real',
    title: 'Brindis y variedad de platos en mesa',
    tag: 'Instalaciones',
    image: ASSETS.realToastWineTable,
    alt: 'Mesa en URUMI Berango con copas de vino tinto, dim sum, sashimi y sushi',
    isProvisional: false,
  },
  {
    id: 'gal-dimsum-real',
    title: 'Dim sum recién hecho al vapor en cesta de bambú',
    tag: 'Platos',
    image: ASSETS.realDimSumChopsticks,
    alt: 'Dim sum al vapor en cesta de bambú en URUMI Berango',
    isProvisional: false,
  },
  {
    id: 'gal-sashimi-real',
    title: 'Sashimi de salmón fresco con salsa de soja',
    tag: 'Sushi',
    image: ASSETS.realSashimiSalmon,
    alt: 'Corte de sashimi de salmón fresco en URUMI Berango',
    isProvisional: false,
  },
  {
    id: 'gal-platos-real',
    title: 'Sushi, nigiris y especialidades servidas en mesa',
    tag: 'Sushi',
    image: ASSETS.realPlatosSpread,
    alt: 'Bandejas de sushi, uramaki y carne en URUMI Berango',
    isProvisional: false,
  },
  {
    id: 'gal-brindis-real',
    title: 'Momentos para compartir en URUMI Berango',
    tag: 'Instalaciones',
    image: ASSETS.realDiningToast,
    alt: 'Mesa en URUMI Berango con brindis y selección de sushi y platos calientes',
    isProvisional: false,
  },
];

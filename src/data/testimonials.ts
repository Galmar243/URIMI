export interface TestimonialItem {
  id: string;
  author: string;
  authorMeta: string;
  timeAgo: string;
  visitContext?: string;
  quote: string;
  rating: number;
  source: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'adler-garcia',
    author: 'Adler Jhonaizker Garcia Figuera',
    authorMeta: '13 reseñas · 4 fotos',
    timeAgo: 'Hace un mes',
    visitContext: 'Comida · 20–30 €',
    quote:
      'Una experiencia de 10/10 🤩 La comida estaba exquisita, el ambiente era increíble y el servicio fue impecable de principio a fin. De esos sitios a los que vas con ganas y de los que te vas pensando en volver. ¡Totalmente recomendable! 🙌🏼',
    rating: 5,
    source: 'Google',
  },
  {
    id: 'aiseas-wings',
    author: 'Aiseas Wings',
    authorMeta: 'Local Guide · 49 reseñas · 29 fotos',
    timeAgo: 'Hace un mes',
    visitContext: 'Comida · 30–40 €',
    quote:
      'A mejorar que están las mesas muy pegadas unas a otras pero respecto a la comida, me parece que tiene muy buena relación calidad precio. Servicio amable y rápido. Repetiré!',
    rating: 5,
    source: 'Google',
  },
  {
    id: 'alazne-delgado',
    author: 'Alazne Delgado',
    authorMeta: '1 reseña · 9 fotos',
    timeAgo: 'Hace un mes',
    visitContext: 'Cena · 30–40 €',
    quote:
      'Excelente. Comida de calidad. Perfecto servicio. Camareros súper amables. Además había una promoción y nos regalaron un postre. Estaba todo de 10.',
    rating: 5,
    source: 'Google',
  },
  {
    id: 'adrian-crespo',
    author: 'Adrián Crespo',
    authorMeta: '3 reseñas · 5 fotos',
    timeAgo: 'Hace un mes',
    quote:
      'He ido con mi pareja y espectacular la verdad 5 de 5. Personal muy atento y amable, comida rica, servicio bastante rápido, el local sublime, simplemente increíble, repetiríamos.',
    rating: 5,
    source: 'Google',
  },
];

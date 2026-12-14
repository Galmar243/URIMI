export interface MenuTier {
  id: string;
  name: string;
  daysLabel: string;
  adultPrice: string;
  childPrice: string;
  schedule: string;
  includes: string;
  conditions: string;
}

export const MENU_TIERS: MenuTier[] = [
  {
    id: 'mediodia',
    name: 'Menú de mediodía',
    daysLabel: 'De lunes a viernes',
    adultPrice: '21,95 €',
    childPrice: '12,50 €',
    schedule: '13:00 – 16:30',
    includes: 'Selección buffet de más de 200 platos asiáticos y sushi',
    conditions: 'Condiciones específicas pendientes de confirmación con el local',
  },
  {
    id: 'noche',
    name: 'Menú de noche',
    daysLabel: 'De lunes a jueves',
    adultPrice: '25,55 €',
    childPrice: '13,50 €',
    schedule: '20:00 – 23:30',
    includes: 'Selección buffet de más de 200 platos asiáticos y sushi',
    conditions: 'Condiciones específicas pendientes de confirmación con el local',
  },
  {
    id: 'fin-de-semana',
    name: 'Menú de fin de semana y festivos',
    daysLabel: 'Viernes noche, sábados, domingos, festivos y vísperas',
    adultPrice: '29,95 €',
    childPrice: '14,50 €',
    schedule: 'S: 13:00–16:30 y 20:00–23:30 · D: 13:00–16:30 y 20:00–23:00',
    includes: 'Selección completa de buffet asiático y especialidades',
    conditions: 'Condiciones específicas pendientes de confirmación con el local',
  },
];

export interface ChildMenuPrice {
  id: string;
  label: string;
  price: string;
}

export const CHILD_MENU_PRICES: ChildMenuPrice[] = [
  {
    id: 'infantil-mediodia',
    label: 'Entre semana, mediodía',
    price: '12,50 €',
  },
  {
    id: 'infantil-noche',
    label: 'Lunes a jueves, noche',
    price: '13,50 €',
  },
  {
    id: 'infantil-finde',
    label: 'Fines de semana y festivos',
    price: '14,50 €',
  },
];

export const MENU_DISCLAIMER =
  'Tarifas publicadas de referencia (septiembre de 2026). Consulta las condiciones del buffet, horarios y posibles modificaciones de tarifas directamente con nuestro equipo antes de tu visita.';

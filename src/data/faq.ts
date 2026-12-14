export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'donde-esta',
    question: '¿Dónde está URUMI BERANGO?',
    answer:
      'URUMI está situado en Errementariena Kalea, 6, 48640 Berango, Bizkaia, en la zona comercial de Landaida Goikoa.',
  },
  {
    id: 'tipo-restaurante',
    question: '¿Qué tipo de restaurante es URUMI?',
    answer:
      'URUMI es un restaurante asiático con formato buffet, especializado en una amplia variedad de propuestas gastronómicas, incluyendo sushi y otras especialidades asiáticas.',
  },
  {
    id: 'que-platos',
    question: '¿Qué platos puedo encontrar en URUMI?',
    answer:
      'La propuesta gastronómica reúne más de 200 platos: sushi y uramaki, nigiri, sashimi, dim sum, gyozas, tempura, arroces, fideos y noodles, y especialidades calientes asiáticas.',
  },
  {
    id: 'cuanto-cuesta',
    question: '¿Cuánto cuesta comer en URUMI?',
    answer:
      'Las tarifas publicadas de referencia para adultos son 21,95 € (lunes a viernes mediodía), 25,55 € (lunes a jueves noche) y 29,95 € (viernes noche, fines de semana, festivos y vísperas), con menús infantiles desde 12,50 €. Confirma las tarifas vigentes antes de tu visita.',
  },
  {
    id: 'tiene-parking',
    question: '¿Tiene parking URUMI?',
    answer:
      'El establecimiento dispone de parking gratuito, según la información publicada.',
  },
  {
    id: 'como-reservar',
    question: '¿Cómo puedo reservar mesa?',
    answer:
      'Puedes realizar tu reserva a través de nuestro sistema de reservas online o contactar con nosotros por teléfono en el 944 26 71 41.',
  },
  {
    id: 'cual-horario',
    question: '¿Cuál es el horario de URUMI?',
    answer:
      'El horario publicado es de lunes a sábado de 13:00 a 16:30 y de 20:00 a 23:30, y domingos de 13:00 a 16:30 y de 20:00 a 23:00. Confirma los horarios antes de acudir.',
  },
];

import { imgSquare } from './images';

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Verma',
    role: 'Shopkeeper, Old Bazaar',
    avatar: imgSquare('avatar-rajesh', 200),
    quote:
      'The new smart road and drains mean my shop no longer floods every monsoon. Business is up, and customers can finally park without chaos.',
    rating: 5,
  },
  {
    name: 'Sunita Devi',
    role: 'Marigold Farmer',
    avatar: imgSquare('avatar-sunita', 200),
    quote:
      'Before the cooperative, middlemen set the price. Now we auction together and sell directly to temples. My daughter goes to college on flower money.',
    rating: 5,
  },
  {
    name: 'Mohammad Arif',
    role: 'Heritage Walk Guide',
    avatar: imgSquare('avatar-arif', 200),
    quote:
      'The heritage trail gave me a career telling the stories I grew up with. We host visitors from Delhi and Agra almost every weekend now.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Visitor from Noida',
    avatar: imgSquare('avatar-priya', 200),
    quote:
      'We came for a day and stayed three. The lake at sunrise, the chaat galli at night, and the warmth of the people — Jattari surprised us completely.',
    rating: 5,
  },
  {
    name: 'Imran Khan',
    role: 'Solar Vendor',
    avatar: imgSquare('avatar-imran', 200),
    quote:
      'The rooftop solar push has been professionally run. Clear paperwork, timely subsidies, and happy customers referring their neighbours.',
    rating: 4,
  },
];

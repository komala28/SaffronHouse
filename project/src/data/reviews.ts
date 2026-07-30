export interface Review {
  id: string;
  name: string;
  image: string;
  rating: number;
  text: string;
  date: string;
  role: string;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Aarav Mehta',
    role: 'Food Blogger',
    image: 'https://images.pexels.com/photos/6102841/pexels-photo-6102841.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    rating: 5,
    text: 'An absolutely transcendent evening. The herb-crusted steak was cooked to perfection and the service was impeccable. Saveur has set a new benchmark for fine dining in the city.',
    date: 'June 12, 2026',
  },
  {
    id: 'r2',
    name: 'Sophia Bennett',
    role: 'Marketing Director',
    image: 'https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    rating: 5,
    text: 'We celebrated our anniversary here and every detail was magical — from the candlelit ambiance to the dessert finale. The staff made us feel truly special.',
    date: 'May 28, 2026',
  },
  {
    id: 'r3',
    name: 'Daniel Okafor',
    role: 'Architect',
    image: 'https://images.pexels.com/photos/35681211/pexels-photo-35681211.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    rating: 5,
    text: 'The interior design alone is worth the visit, but the biryani kept me coming back three weekends in a row. Bold flavors, elegant plating, flawless execution.',
    date: 'May 15, 2026',
  },
  {
    id: 'r4',
    name: 'Liam Carter',
    role: 'Software Engineer',
    image: 'https://images.pexels.com/photos/35490803/pexels-photo-35490803.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    rating: 4,
    text: 'Solid experience overall. The pasta was rich and comforting, and the cocktail flight was a highlight. Slightly busy on a Friday night but worth the wait.',
    date: 'April 30, 2026',
  },
  {
    id: 'r5',
    name: 'Rajesh Kumar',
    role: 'Entrepreneur',
    image: 'https://images.pexels.com/photos/9271168/pexels-photo-9271168.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    rating: 5,
    text: 'Hosted a business dinner for eight and the private corner setup exceeded expectations. The chef even came out to greet us. First-class hospitality.',
    date: 'April 18, 2026',
  },
  {
    id: 'r6',
    name: 'Henry Walsh',
    role: 'Retired Professor',
    image: 'https://images.pexels.com/photos/35490806/pexels-photo-35490806.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    rating: 5,
    text: 'My wife and I come here every month for date night. Consistent quality, warm service, and the chocolate mousse trio is the best dessert in town.',
    date: 'March 22, 2026',
  },
];

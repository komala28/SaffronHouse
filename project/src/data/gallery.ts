export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  span: boolean; // tall cell in masonry
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    src: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    alt: 'Elegant restaurant interior with candlelit tables',
    span: true,
  },
  {
    id: 'g2',
    src: 'https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&h=600&w=700',
    alt: 'Luxurious gourmet plated dish with vegetables',
    span: false,
  },
  {
    id: 'g3',
    src: 'https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&h=600&w=700',
    alt: 'Atmospheric dark dining table with wine glasses',
    span: false,
  },
  {
    id: 'g4',
    src: 'https://images.pexels.com/photos/7627408/pexels-photo-7627408.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    alt: 'Assorted dishes with wine on a wooden table',
    span: true,
  },
  {
    id: 'g5',
    src: 'https://images.pexels.com/photos/18784859/pexels-photo-18784859.jpeg?auto=compress&cs=tinysrgb&h=600&w=700',
    alt: 'Gourmet strawberry dessert with garnish',
    span: false,
  },
  {
    id: 'g6',
    src: 'https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&h=600&w=700',
    alt: 'Wine setting with warm lighting',
    span: false,
  },
  {
    id: 'g7',
    src: 'https://images.pexels.com/photos/17237180/pexels-photo-17237180.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    alt: 'Chef serving gourmet plates',
    span: true,
  },
  {
    id: 'g8',
    src: 'https://images.pexels.com/photos/8856555/pexels-photo-8856555.jpeg?auto=compress&cs=tinysrgb&h=600&w=700',
    alt: 'Luxurious table setup with candle holders',
    span: false,
  },
];

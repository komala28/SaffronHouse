export type MenuCategory =
  | 'Starters'
  | 'Soups'
  | 'Main Course'
  | 'Biryani'
  | 'Pizza'
  | 'Burgers'
  | 'Pasta'
  | 'Chinese'
  | 'Desserts'
  | 'Ice Cream'
  | 'Beverages';

export type FoodType = 'veg' | 'non-veg';
export type Tag = 'Popular' | 'New' | 'Chef Special';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  type: FoodType;
  tags: Tag[];
  image: string;
  rating: number;
}

export const menuCategories: MenuCategory[] = [
  'Starters',
  'Soups',
  'Main Course',
  'Biryani',
  'Pizza',
  'Burgers',
  'Pasta',
  'Chinese',
  'Desserts',
  'Ice Cream',
  'Beverages',
];

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Seared Scallops',
    description: 'Pan-seared scallops with saffron beurre blanc, microgreens and citrus pearls.',
    price: 18,
    category: 'Starters',
    type: 'non-veg',
    tags: ['Chef Special'],
    image: 'https://images.pexels.com/photos/24289165/pexels-photo-24289165.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.9,
  },
  {
    id: 's2',
    name: 'Garden Bruschetta',
    description: 'Toasted artisan bread topped with heirloom tomatoes, basil and aged balsamic.',
    price: 11,
    category: 'Starters',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/23644633/pexels-photo-23644633.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 's3',
    name: 'Caviar Tasting',
    description: 'A trio of premium caviar served with blinis, crème fraîche and chives.',
    price: 32,
    category: 'Starters',
    type: 'non-veg',
    tags: ['New', 'Chef Special'],
    image: 'https://images.pexels.com/photos/26586541/pexels-photo-26586541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 5.0,
  },
  {
    id: 's4',
    name: 'Clams in Herbs',
    description: 'Steamed clams with white wine, garlic, parsley and sourdough on the side.',
    price: 16,
    category: 'Starters',
    type: 'non-veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/15671371/pexels-photo-15671371.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },

  // Soups
  {
    id: 'sp1',
    name: 'Velouté du Jour',
    description: 'Silky seasonal vegetable velouté with truffle oil and croutons.',
    price: 9,
    category: 'Soups',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/27381535/pexels-photo-27381535.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },
  {
    id: 'sp2',
    name: 'Seafood Bisque',
    description: 'Rich lobster bisque finished with cognac and a touch of cream.',
    price: 14,
    category: 'Soups',
    type: 'non-veg',
    tags: ['Chef Special'],
    image: 'https://images.pexels.com/photos/20802711/pexels-photo-20802711.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.9,
  },

  // Main Course
  {
    id: 'm1',
    name: 'Herb-Crusted Steak',
    description: 'Grilled tenderloin with herb butter, stuffed celery and a robust red wine jus.',
    price: 38,
    category: 'Main Course',
    type: 'non-veg',
    tags: ['Popular', 'Chef Special'],
    image: 'https://images.pexels.com/photos/5491046/pexels-photo-5491046.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 5.0,
  },
  {
    id: 'm2',
    name: 'Garden Harvest Plate',
    description: 'Seasonal roasted vegetables and plant protein plated with a light herb sauce.',
    price: 24,
    category: 'Main Course',
    type: 'veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'm3',
    name: 'Peppered Beef',
    description: 'Elevated beef served with a roasted pepper medley and caramelized shallots.',
    price: 36,
    category: 'Main Course',
    type: 'non-veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/5395180/pexels-photo-5395180.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },

  // Biryani
  {
    id: 'b1',
    name: 'Royal Chicken Biryani',
    description: 'Fragrant basmati layered with spiced chicken, saffron and fried onions.',
    price: 22,
    category: 'Biryani',
    type: 'non-veg',
    tags: ['Popular', 'Chef Special'],
    image: 'https://images.pexels.com/photos/28674660/pexels-photo-28674660.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.9,
  },
  {
    id: 'b2',
    name: 'Vegetable Biryani',
    description: 'Aromatic rice with garden vegetables, cashews and a touch of saffron.',
    price: 18,
    category: 'Biryani',
    type: 'veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/12669168/pexels-photo-12669168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },
  {
    id: 'b3',
    name: 'Lamb Biryani',
    description: 'Slow-cooked lamb biryani with warm spices, mint and lime.',
    price: 26,
    category: 'Biryani',
    type: 'non-veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/5695615/pexels-photo-5695615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },

  // Pizza
  {
    id: 'p1',
    name: 'Margherita Classica',
    description: 'Wood-fired pizza with San Marzano tomato, fresh mozzarella and basil.',
    price: 16,
    category: 'Pizza',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/31596394/pexels-photo-31596394.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },
  {
    id: 'p2',
    name: 'Neapolitan Special',
    description: 'Traditional Neapolitan with mozzarella, cherry tomatoes and fresh basil.',
    price: 19,
    category: 'Pizza',
    type: 'veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/29609013/pexels-photo-29609013.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'p3',
    name: 'Basil & Mozzarella',
    description: 'Crispy crust topped with basil, mozzarella and a drizzle of olive oil.',
    price: 17,
    category: 'Pizza',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/10802332/pexels-photo-10802332.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },

  // Burgers
  {
    id: 'bu1',
    name: 'Classic Cheeseburger',
    description: 'Juicy patty, melted cheddar, lettuce, tomato and house sauce with fries.',
    price: 15,
    category: 'Burgers',
    type: 'non-veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/36869509/pexels-photo-36869509.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'bu2',
    name: 'Double Stack Burger',
    description: 'Two patties, double cheese and crispy fries on a toasted brioche bun.',
    price: 18,
    category: 'Burgers',
    type: 'non-veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/29481861/pexels-photo-29481861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },
  {
    id: 'bu3',
    name: 'Bacon Cheese Combo',
    description: 'Bacon, cheese, fries and nuggets with smoky ketchup.',
    price: 17,
    category: 'Burgers',
    type: 'non-veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/19247558/pexels-photo-19247558.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },

  // Pasta
  {
    id: 'pa1',
    name: 'Spaghetti Carbonara',
    description: 'Classic carbonara with pancetta, egg, pepper and shaved Parmesan.',
    price: 19,
    category: 'Pasta',
    type: 'non-veg',
    tags: ['Popular', 'Chef Special'],
    image: 'https://images.pexels.com/photos/546945/pexels-photo-546945.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.9,
  },
  {
    id: 'pa2',
    name: 'Penne Alfredo',
    description: 'Penne in a creamy cheese sauce finished with fresh herbs.',
    price: 17,
    category: 'Pasta',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/262961/pexels-photo-262961.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'pa3',
    name: 'Mushroom Pesto Linguine',
    description: 'Linguine with sautéed mushrooms and a stylish pesto drizzle.',
    price: 18,
    category: 'Pasta',
    type: 'veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/8917285/pexels-photo-8917285.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },

  // Chinese
  {
    id: 'c1',
    name: 'Wok-Tossed Noodles',
    description: 'Flaming wok noodles with vegetables in a savory soy glaze.',
    price: 16,
    category: 'Chinese',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/28895978/pexels-photo-28895978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'c2',
    name: 'Chicken Chow Mein',
    description: 'Stir-fried noodles with chicken and crisp vegetables.',
    price: 17,
    category: 'Chinese',
    type: 'non-veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/24243345/pexels-photo-24243345.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },

  // Desserts
  {
    id: 'd1',
    name: 'Berry Delice',
    description: 'Gourmet dessert with strawberries, cream and an edible flower garnish.',
    price: 12,
    category: 'Desserts',
    type: 'veg',
    tags: ['Popular', 'Chef Special'],
    image: 'https://images.pexels.com/photos/18784859/pexels-photo-18784859.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.9,
  },
  {
    id: 'd2',
    name: 'Chocolate Mousse Trio',
    description: 'Chocolate mousse, cheesecake and strawberry compote on one plate.',
    price: 13,
    category: 'Desserts',
    type: 'veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/16544183/pexels-photo-16544183.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },
  {
    id: 'd3',
    name: 'Caramelized Banana',
    description: 'Warm banana with chocolate crisps and a caramel glaze.',
    price: 11,
    category: 'Desserts',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/28438607/pexels-photo-28438607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },

  // Ice Cream
  {
    id: 'ic1',
    name: 'Cherry Sundae',
    description: 'Creamy cherry ice cream with fresh cherries in three bowls to share.',
    price: 9,
    category: 'Ice Cream',
    type: 'veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/12861927/pexels-photo-12861927.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },
  {
    id: 'ic2',
    name: 'Chocolate Sundae',
    description: 'Indulgent chocolate ice cream sundae with wafers and sauce.',
    price: 10,
    category: 'Ice Cream',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/38371324/pexels-photo-38371324.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },
  {
    id: 'ic3',
    name: 'Berry Sundae',
    description: 'Ice cream sundae with red currants and shaved chocolate.',
    price: 9,
    category: 'Ice Cream',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/16068057/pexels-photo-16068057.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },

  // Beverages
  {
    id: 'bv1',
    name: 'Signature Cocktails',
    description: 'A curated flight of crafted cocktails with citrus and floral notes.',
    price: 14,
    category: 'Beverages',
    type: 'veg',
    tags: ['Popular', 'Chef Special'],
    image: 'https://images.pexels.com/photos/605408/pexels-photo-605408.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.9,
  },
  {
    id: 'bv2',
    name: 'Berry Spritz',
    description: 'Two vibrant cocktails with mixed berries and crushed ice.',
    price: 12,
    category: 'Beverages',
    type: 'veg',
    tags: ['New'],
    image: 'https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'bv3',
    name: 'Citrus Trio',
    description: 'Three crafted cocktails with lemon wedges and edible flowers.',
    price: 13,
    category: 'Beverages',
    type: 'veg',
    tags: ['Popular'],
    image: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },
];

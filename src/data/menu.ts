export const CATEGORIES = ['Rice', 'Grills', 'Drinks', 'Desserts'] as const;

export type Dish = {
  id: string;
  name: string;
  category: (typeof CATEGORIES)[number];
  description: string;
  price: number;
  image: string;
  showcaseImage?: string;
  badge?: 'Bestseller' | 'Customer Favourite' | 'Spicy';
  suggestWith?: string[];
};

const dishes: Omit<Dish, 'image'>[] = [
  { id: 'jollof', name: 'Smoky Jollof & Chicken', category: 'Rice', description: 'Party jollof, flame-grilled chicken and golden fried plantain.', price: 6500, badge: 'Bestseller', suggestWith: ['chapman', 'zobo', 'pineapple'] },
  { id: 'fried-rice', name: 'Nigerian Fried Rice', category: 'Rice', description: 'Wok-tossed rice with chopped vegetables, liver and spring onions.', price: 4500 },
  { id: 'ofada', name: 'Ofada & Ayamase', category: 'Rice', description: 'Local Ofada rice with green pepper stew, tender beef and egg.', price: 6800, badge: 'Spicy' },
  { id: 'coconut', name: 'Coconut Rice & Prawns', category: 'Rice', description: 'Fragrant coconut rice finished with juicy, peppered prawns.', price: 8500 },
  { id: 'chicken', name: 'Flame-Grilled Chicken', category: 'Grills', description: 'Charcoal-grilled chicken brushed with our house pepper glaze.', price: 5800, badge: 'Customer Favourite' },
  { id: 'suya', name: 'Street-Style Beef Suya', category: 'Grills', description: 'Charred beef skewers, yaji spice, fresh onions and tomatoes.', price: 4800, badge: 'Spicy' },
  { id: 'croaker', name: 'Peppered Grilled Croaker', category: 'Grills', description: 'Whole charcoal-grilled croaker with pepper sauce and lime.', price: 12500 },
  { id: 'turkey', name: 'Peppered Turkey', category: 'Grills', description: 'Tender turkey tossed in a rich, slow-cooked Scotch bonnet sauce.', price: 7200, badge: 'Spicy' },
  { id: 'chapman', name: 'Classic Chapman', category: 'Drinks', description: 'Our fizzy Nigerian classic with citrus, cucumber and plenty of ice.', price: 2500 },
  { id: 'zobo', name: 'Ginger Zobo', category: 'Drinks', description: 'Chilled hibiscus steeped with fresh ginger and cloves.', price: 2000 },
  { id: 'pineapple', name: 'Pineapple Ginger', category: 'Drinks', description: 'Cold pineapple juice with a bright kick of fresh ginger.', price: 2300 },
  { id: 'tigernut', name: 'Tigernut Milk', category: 'Drinks', description: 'Creamy tigernut milk naturally sweetened with dates.', price: 2800 },
  { id: 'chocolate', name: 'Chocolate Fudge Cake', category: 'Desserts', description: 'A deep cocoa sponge layered with silky chocolate fudge.', price: 3500 },
  { id: 'puff', name: 'Puff Puff & Vanilla', category: 'Desserts', description: 'Warm, golden puff puff served with a scoop of vanilla ice cream.', price: 3200 },
  { id: 'velvet', name: 'Red Velvet Slice', category: 'Desserts', description: 'Soft red velvet sponge with a layer of cream cheese frosting.', price: 3600 },
  { id: 'plantain', name: 'Caramel Plantain', category: 'Desserts', description: 'Ripe plantain with a buttery caramel and toasted coconut.', price: 2900 },
];

const showcaseImages: Record<string, string> = {
  jollof: '/images/showcase-jollof.webp',
  chicken: '/images/showcase-chicken.webp',
  suya: '/images/showcase-suya.webp',
  chapman: '/images/showcase-chapman.webp',
};

export const MENU: Dish[] = dishes.map((dish, index) => ({
  ...dish, image: '/images/food-' + String(index + 1).padStart(2, '0') + '.jpg', showcaseImage: showcaseImages[dish.id],
}));

export const FEATURED = ['jollof', 'chicken', 'suya', 'chapman'].map(id => MENU.find(dish => dish.id === id)!);
export const CATEGORY_PREVIEWS = {
  Rice: showcaseImages.jollof,
  Grills: showcaseImages.chicken,
  Drinks: showcaseImages.chapman,
  Desserts: MENU.find(dish => dish.id === 'velvet')!.image,
} satisfies Record<Dish['category'], string>;

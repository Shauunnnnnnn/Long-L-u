export interface Dish {
  id: string;
  name: string;
  vietnameseName: string;
  shortDescription: string;
  imageUrl: string;
}

export interface RecipeData {
  history: string;
  ingredients: string[];
  steps: string[];
  cookingTime: string;
  difficulty: string;
  flavorProfile: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const DISHES: Dish[] = [
  {
    id: 'pho',
    name: 'Pho (Beef Noodle Soup)',
    vietnameseName: 'Phở Bò',
    shortDescription: 'The national dish of Vietnam. A fragrant beef broth served with rice noodles and fresh herbs.',
    imageUrl: 'https://picsum.photos/seed/pho1/800/600'
  },
  {
    id: 'banh-mi',
    name: 'Banh Mi',
    vietnameseName: 'Bánh Mì',
    shortDescription: 'A crispy baguette filled with savory meats, pâté, pickled vegetables, and chili.',
    imageUrl: 'https://picsum.photos/seed/banhmi2/800/600'
  },
  {
    id: 'goi-cuon',
    name: 'Fresh Spring Rolls',
    vietnameseName: 'Gỏi Cuốn',
    shortDescription: 'Fresh rice paper rolls filled with shrimp, pork, herbs, and vermicelli, served with peanut sauce.',
    imageUrl: 'https://picsum.photos/seed/springroll3/800/600'
  },
  {
    id: 'banh-xeo',
    name: 'Sizzling Pancake',
    vietnameseName: 'Bánh Xèo',
    shortDescription: 'A crispy, turmeric-infused crepe stuffed with pork, shrimp, and bean sprouts.',
    imageUrl: 'https://picsum.photos/seed/pancake4/800/600'
  },
  {
    id: 'ca-phe-trung',
    name: 'Egg Coffee',
    vietnameseName: 'Cà Phê Trứng',
    shortDescription: 'A unique Hanoi specialty featuring strong robusta coffee topped with a creamy egg yolk foam.',
    imageUrl: 'https://picsum.photos/seed/coffee5/800/600'
  }
];
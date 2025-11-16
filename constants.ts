
import type { CakeOption, Decoration, PredefinedCake, User, DeliveryOption } from './types';

export const FLAVORS: CakeOption[] = [
  { id: 'fruits', name: 'Fruits', price: 2.00 },
  { id: 'choco', name: 'Choco', price: 3.00 },
  { id: 'cream', name: 'Cream', price: 1.50 },
];

export const SIZES: CakeOption[] = [
  { id: '6', name: '6"', price: 15.00 },
  { id: '8', name: '8"', price: 20.00 },
  { id: '12', name: '12"', price: 28.00 },
];

export const SHAPES: CakeOption[] = [
  { id: 'round', name: 'Round', price: 0.00 },
  { id: 'mickey', name: 'Mickey Mouse', price: 5.00 },
  { id: 'heart', name: 'Heart', price: 3.00 },
];

export const DECORATIONS: Decoration[] = [
  { id: 'd1', name: 'Happy Birthday Sign', price: 1.00, image: 'https://img.freepik.com/free-vector/realistic-happy-birthday-lettering_52683-88881.jpg?w=740' },
  { id: 'd2', name: 'Plates & Cutlery', price: 1.99, image: 'https://img.freepik.com/free-photo/top-view-colorful-birthday-tableware_23-2148493102.jpg?w=996' },
  { id: 'd3', name: 'Rainbow Sign', price: 1.00, image: 'https://img.freepik.com/free-vector/gradient-rainbow-background_23-2149021966.jpg?w=740' },
  { id: 'd4', name: 'Colorful Sprinkles', price: 1.00, image: 'https://images.pexels.com/photos/3809545/pexels-photo-3809545.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'd5', name: 'Candles (10 pack)', price: 1.00, image: 'https://images.pexels.com/photos/1055271/pexels-photo-1055271.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'd6', name: 'Sticker Set', price: 1.00, image: 'https://img.freepik.com/free-vector/flat-design-super-mario-sticker-collection_23-2149397696.jpg?w=740' },
];

export const MOCK_USER: User = {
    name: 'Sandra',
    mobile: 'xxx-xxx-xxxx',
    address: 'xxxx Street, City, Country',
    avatar: 'https://i.pravatar.cc/150?u=sandra'
};

export const TOP_CHOICES = [
    { name: 'Classic Cheese Cake', image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Chiffon Cake', image: 'https://images.pexels.com/photos/827513/pexels-photo-827513.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Mille Cake', image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Red Velvet Cake', image: 'https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Choco-peanut', image: 'https://images.pexels.com/photos/4110008/pexels-photo-4110008.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Oreo Cake', image: 'https://images.pexels.com/photos/574111/pexels-photo-574111.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

export const PREDEFINED_CAKES: PredefinedCake[] = [
    { id: 'mickey', name: 'Mickey Mouse Cake', description: 'Classic birthday cake with fruit and fresh cream, designing different images on the cake for your children.', image: 'https://img.freepik.com/free-photo/vibrant-cake-with-stars-balloons-celebrating-child-s-birthday_157027-3806.jpg?w=996' },
    { id: 'fiction', name: 'Fiction-style Cake', description: 'Chocolate flavor with jam and fresh cream cheese. Write down what you want to say to him/her.', image: 'https://images.pexels.com/photos/2067423/pexels-photo-2067423.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 'special', name: 'Special for Him or Her', description: 'Butter cream mix with vanilla extract cake, designing your her/him on the cake.', image: 'https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 'name', name: 'What is his/her name?', description: 'Vanilla flavor cake combine with fresh jam and cream, putting on his/her name on the cake.', image: 'https://images.pexels.com/photos/1854037/pexels-photo-1854037.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 'flower', name: 'Beautiful Flower on You Cake', description: 'Fresh creams with different colors of flowers will be the best combination for your cake.', image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=400' }
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  { id: 'standard', name: 'Standard Delivery', description: '3-5 business days', price: 5.00 },
  { id: 'express', name: 'Express Delivery', description: '1-2 business days', price: 12.00 },
];

export const TAX_RATE = 0.08;
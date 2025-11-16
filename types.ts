
export enum Page {
  Welcome,
  Home,
  BuildCake,
  Cart,
  Checkout,
  Confirmation,
  Profile,
  CakeList,
  OrderHistory,
}

export interface CakeOption {
  id: string;
  name: string;
  price: number;
}

export interface Decoration extends CakeOption {
  image: string;
}

export interface CustomCake {
  baseName: string;
  flavor: CakeOption;
  size: CakeOption;
  shape: CakeOption;
  decorations: Decoration[];
}

export interface Cart {
  item: CustomCake;
  total: number;
  tax: number;
  grandTotal: number;
}

export interface User {
  name: string;
  mobile: string;
  address: string;
  avatar: string;
}

export interface PredefinedCake {
    id: string;
    name: string;
    description: string;
    image: string;
}

export interface DeliveryOption {
  id: string;
  name: string;
  description: string;
  price: number;
}
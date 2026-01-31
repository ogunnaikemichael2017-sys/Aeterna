
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Clothing' | 'Footwear' | 'Headwear';
  subCategory: string;
  description: string;
  primaryImage: string;
  secondaryImage: string;
  isNewArrival?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

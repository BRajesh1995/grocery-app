export enum Category {
  FRUITS_VEGETABLES = "Fresh Fruits & Vegetables",
  OIL_GHEE = "Cooking Oil & Ghee",
  MEAT_FISH = "Meat & Fish",
  BAKERY_SNACKS = "Bakery & Snacks",
  DAIRY_EGGS = "Dairy & Eggs",
  BEVERAGES = "Beverages"
}

export enum OrderStatus {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  unit: string;
  nutrition: string;
  rating: number;
  reviewsCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  phoneNumber: string;
  zone: string;
  area: string;
}

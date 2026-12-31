export type AvailabilityStatus = 'in-stock' | 'low-stock';

export type ProductCategory =
  | 'Sneakers'
  | 'Sports Shoes'
  | 'Denim'
  | 'T-Shirts'
  | 'Sports Jerseys'
  | 'Winter Jackets'
  | 'Blazers';

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  material: string;
  materialDetail: string;
  description: string;
  price: number;
  sizes: string[];
  defaultSize: string;
  stock: number;
  availability: AvailabilityStatus;
  image: string;
  gallery: string[];
  featured?: boolean;
}

export interface BagItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  size: string;
  price: number;
  qty: number;
  image: string;
}

export interface PickupHold {
  code: string;
  customerName: string;
  itemCount: number;
  total: number;
  storeLocation: string;
  expiresAt: string;
}

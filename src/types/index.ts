export type ProductFeature = "Fast Delivery" | "Best Price" | "Shipping Today" | "Best Seller";

export interface ProductType {
  id: number;
  name: string;
  imageUrl: string;
  darkImageUrl: string;
  price: number;
  discount: number; // Percentage off
  rating: number; // e.g., 5.0, 4.9
  reviews: number; // Number of reviews
  features: ProductFeature[];
  isBestSeller: boolean;
}
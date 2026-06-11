export interface ApiProductCategory {
  id: number;
  slug: string;
  name: string | null;
}

export interface ApiProductPrice {
  amount: number;
  currency_code: string;
  formatted: string;
}

export interface ApiProductImage {
  url: string;
  alt: string | null;
  sort_order: number;
  is_featured: boolean;
}

export interface ApiFeaturedImage {
  url: string;
  alt: string | null;
}

export interface ApiProduct {
  id: number;
  slug: string;
  sku: string | null;
  name: string | null;
  description: string | null;
  image_path: string | null;
  featured_image: ApiFeaturedImage | null;
  images: ApiProductImage[];
  category: ApiProductCategory | null;
  price: ApiProductPrice | null;
  published_at: string | null;
}

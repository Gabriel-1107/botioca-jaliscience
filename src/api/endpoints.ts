export const ENDPOINTS = {
  categories:    '/categories',
  products:      '/products',
  productBySlug: (slug: string) => `/products/${slug}`,
  locations:     '/locations',
  siteSettings:  '/site-settings',
} as const;

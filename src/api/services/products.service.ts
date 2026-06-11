import http from '@/api/http';
import { ENDPOINTS } from '@/api/endpoints';
import type { ApiProduct } from '@/api/types/product';
import type { ApiPaginatedResponse, ApiItemResponse } from '@/api/types/shared';

export interface GetProductsParams {
  page?: number;
  category?: string;
  per_page?: number;
}

export async function getProducts(params: GetProductsParams = {}): Promise<ApiPaginatedResponse<ApiProduct>> {
  const query = new URLSearchParams();
  if (params.page)     query.set('page',     String(params.page));
  if (params.category) query.set('category', params.category);
  if (params.per_page) query.set('per_page', String(params.per_page));
  const qs = query.toString();
  return http<ApiPaginatedResponse<ApiProduct>>(`${ENDPOINTS.products}${qs ? `?${qs}` : ''}`);
}

export async function getProductBySlug(slug: string): Promise<ApiProduct> {
  const res = await http<ApiItemResponse<ApiProduct>>(ENDPOINTS.productBySlug(slug));
  return res.data;
}

import http from '@/api/http';
import { ENDPOINTS } from '@/api/endpoints';
import type { ApiCategory } from '@/api/types/category';
import type { ApiListResponse } from '@/api/types/shared';

export async function getCategories(): Promise<ApiCategory[]> {
  const res = await http<ApiListResponse<ApiCategory>>(ENDPOINTS.categories);
  return res.data;
}

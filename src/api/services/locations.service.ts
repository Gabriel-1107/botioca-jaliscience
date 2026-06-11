import http from '@/api/http';
import { ENDPOINTS } from '@/api/endpoints';
import type { ApiLocation } from '@/api/types/location';
import type { ApiListResponse } from '@/api/types/shared';

export async function getLocations(): Promise<ApiLocation[]> {
  const res = await http<ApiListResponse<ApiLocation>>(ENDPOINTS.locations);
  return res.data;
}

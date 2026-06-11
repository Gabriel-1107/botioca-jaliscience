import http from '@/api/http';
import { ENDPOINTS } from '@/api/endpoints';
import type { ApiSiteSettings } from '@/api/types/siteSettings';
import type { ApiItemResponse } from '@/api/types/shared';

export async function getSiteSettings(): Promise<ApiSiteSettings> {
  const res = await http<ApiItemResponse<ApiSiteSettings>>(ENDPOINTS.siteSettings);
  return res.data;
}

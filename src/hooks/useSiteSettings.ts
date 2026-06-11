import { useQuery } from '@tanstack/react-query';
import { getSiteSettings } from '@/api/services/siteSettings.service';

export function useSiteSettings() {
  return useQuery({
    queryKey: ['site-settings'],
    queryFn:  getSiteSettings,
  });
}

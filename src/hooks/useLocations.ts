import { useQuery } from '@tanstack/react-query';
import { getLocations } from '@/api/services/locations.service';

export function useLocations() {
  return useQuery({
    queryKey: ['locations'],
    queryFn:  getLocations,
  });
}

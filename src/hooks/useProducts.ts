import { useQuery } from '@tanstack/react-query';
import { getProducts, type GetProductsParams } from '@/api/services/products.service';

export function useProducts(params: GetProductsParams = {}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn:  () => getProducts(params),
  });
}

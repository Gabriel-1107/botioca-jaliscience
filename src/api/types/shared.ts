export interface ApiListResponse<T> {
  data: T[];
}

export interface ApiPaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    per_page: number;
    last_page: number;
  };
}

export interface ApiItemResponse<T> {
  data: T;
}

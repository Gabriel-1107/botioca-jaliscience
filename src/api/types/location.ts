export interface ApiLocation {
  id: number;
  slug: string;
  name: string | null;
  description: string | null;
  hours_text: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country_code: string;
  latitude: number | null;
  longitude: number | null;
  maps_url: string | null;
  whatsapp_url: string | null;
  phone: string | null;
  phones: string[];
  email: string | null;
  is_primary: boolean;
  sort_order: number;
}

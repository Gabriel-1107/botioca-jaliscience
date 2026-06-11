export interface ApiVisibilityFlags {
  phone: boolean;
  email: boolean;
  whatsapp: boolean;
  facebook: boolean;
  instagram: boolean;
  tiktok: boolean;
  youtube: boolean;
  x: boolean;
}

export interface ApiSocialLinks {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  youtube: string | null;
  x: string | null;
}

export interface ApiSiteSettings {
  phone: string | null;
  email: string | null;
  whatsapp: string | null;
  social: ApiSocialLinks;
  visibility_flags: ApiVisibilityFlags;
}

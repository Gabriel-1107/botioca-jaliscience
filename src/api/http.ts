const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1';

const TENANT_SLUG = import.meta.env.VITE_TENANT_SLUG;

if (!TENANT_SLUG) {
  throw new Error(
    'VITE_TENANT_SLUG no está definido en .env. ' +
    'Crea un archivo .env con VITE_TENANT_SLUG=botica-jaliscience.'
  );
}

export interface ApiError {
  message: string;
  status: number;
}

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Tenant-Slug': TENANT_SLUG,
      ...init?.headers,
    },
  });

  if (!res.ok) {
    let message = `Error ${res.status}`;
    try {
      const body = await res.json();
      message = body?.message ?? message;
    } catch {
      // ignore parse errors
    }
    const err: ApiError = { message, status: res.status };
    throw err;
  }

  return res.json() as Promise<T>;
}

export default http;

function getApiOrigin(): string {
  if (!BASE_URL.startsWith('http://') && !BASE_URL.startsWith('https://')) {
    return window.location.origin;
  }
  try {
    return new URL(BASE_URL).origin;
  } catch {
    return window.location.origin;
  }
}

export function resolveImageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;

  const cleanPath = path.replace(/^\/+/, '');
  const cdn = import.meta.env.VITE_CDN_URL?.replace(/\/$/, '') ?? '';

  if (cdn) return `${cdn}/${cleanPath}`;

  const origin = getApiOrigin().replace(/\/$/, '');
  return `${origin}/${cleanPath}`;
}

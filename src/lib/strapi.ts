const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

export function getStrapiURL(path = '') {
  return `${STRAPI_URL}${path}`;
}

export function getStrapiMedia(url: string | null | undefined) {
  if (!url) return '/logo.png';
  if (url.startsWith('http') || url.startsWith('//')) return url;
  return `${STRAPI_URL}${url}`;
}

interface FetchAPIOptions {
  populate?: string | Record<string, unknown>;
  filters?: Record<string, unknown>;
  sort?: string | string[];
  pagination?: { page?: number; pageSize?: number };
  fields?: string[];
}

export async function fetchAPI(path: string, options: FetchAPIOptions = {}) {
  const { populate, filters, sort, pagination, fields } = options;

  const queryParams = new URLSearchParams();

  if (populate) {
    if (typeof populate === 'string') {
      queryParams.append('populate', populate);
    } else {
      queryParams.append('populate', JSON.stringify(populate));
    }
  }

  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (typeof value === 'object' && value !== null) {
        Object.entries(value as Record<string, unknown>).forEach(([op, val]) => {
          queryParams.append(`filters[${key}][${op}]`, String(val));
        });
      } else {
        queryParams.append(`filters[${key}]`, String(value));
      }
    });
  }

  if (sort) {
    const sortVal = Array.isArray(sort) ? sort.join(',') : sort;
    queryParams.append('sort', sortVal);
  }

  if (pagination) {
    if (pagination.page) queryParams.append('pagination[page]', String(pagination.page));
    if (pagination.pageSize) queryParams.append('pagination[pageSize]', String(pagination.pageSize));
  }

  if (fields) {
    fields.forEach((f) => queryParams.append('fields', f));
  }

  const qs = queryParams.toString();
  const url = `${STRAPI_URL}/api${path}${qs ? `?${qs}` : ''}`;

  const headers: Record<string, string> = {};
  if (STRAPI_API_TOKEN) {
    headers['Authorization'] = `Bearer ${STRAPI_API_TOKEN}`;
  }

  const res = await fetch(url, {
    headers,
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    console.error(`Strapi fetch error: ${res.status} ${res.statusText} for ${url}`);
    return null;
  }

  const json = await res.json();
  return json;
}

// Convenience helpers
export async function getGlobal() {
  return fetchAPI('/global', { populate: '*' });
}

export async function getHomePage() {
  return fetchAPI('/home-page', { populate: '*' });
}

export async function getAboutPage() {
  return fetchAPI('/about-page', { populate: '*' });
}

export async function getContactPage() {
  return fetchAPI('/contact-page', { populate: '*' });
}

export async function getServices() {
  return fetchAPI('/services', {
    populate: '*',
    sort: 'createdAt:desc',
    pagination: { pageSize: 100 },
  });
}

export async function getServiceBySlug(slug: string) {
  return fetchAPI('/services', {
    populate: '*',
    filters: { slug: { $eq: slug } },
  });
}

export async function getArticles() {
  return fetchAPI('/articles', {
    populate: '*',
    sort: 'publishedAt:desc',
    pagination: { pageSize: 100 },
  });
}

export async function getArticleBySlug(slug: string) {
  return fetchAPI('/articles', {
    populate: '*',
    filters: { slug: { $eq: slug } },
  });
}

export async function createLead(data: { name: string; phone: string; message?: string; sourcePage?: string }) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (STRAPI_API_TOKEN) {
    headers['Authorization'] = `Bearer ${STRAPI_API_TOKEN}`;
  }

  const res = await fetch(`${STRAPI_URL}/api/leads`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ data }),
  });
  return res.json();
}

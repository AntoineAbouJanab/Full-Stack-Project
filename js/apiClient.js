const TMDB_CONFIG = {
  baseUrl: '/api',
  imageBaseUrl: 'https://image.tmdb.org/t/p/w500'
};

class ApiClient {
  constructor(config = TMDB_CONFIG) {
    this.baseUrl = config.baseUrl;
    this.imageBaseUrl = config.imageBaseUrl;
  }

  async get(endpoint, params = {}) {
    const response = await fetch(this.buildUrl(endpoint, params), {
      headers: { accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    return response.json();
  }

  buildUrl(endpoint, params = {}) {
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = new URL(`${this.baseUrl}${normalizedEndpoint}`, window.location.origin);

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, value);
      }
    });

    return url.toString();
  }

  getImageUrl(path) {
    return path ? `${this.imageBaseUrl}${path}` : '';
  }
}

if (typeof window !== 'undefined') {
  window.TMDB_CONFIG = TMDB_CONFIG;
  window.ApiClient = ApiClient;
}

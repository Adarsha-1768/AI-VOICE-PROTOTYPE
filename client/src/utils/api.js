const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const apiBaseUrl = rawBaseUrl.endsWith('/api') ? rawBaseUrl : `${rawBaseUrl}/api`;

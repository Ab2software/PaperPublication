import axios from 'axios';

export const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
export const APP_ENV = import.meta.env.VITE_APP_ENV || import.meta.env.MODE;

export const publicApi = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

export function resolveAssetUrl(url) {
  if (!url) return '';
  if ((url.startsWith('/uploads/') || url.startsWith('/api/images/')) && API_BASE_URL) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

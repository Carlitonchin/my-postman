import type { StoredRequest } from '../types/request.types';

const STORAGE_KEY = 'my-postman-requests';

export function loadRequests(): StoredRequest[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored) as StoredRequest[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load requests from localStorage:', error);
    return [];
  }
}

export function saveRequests(requests: StoredRequest[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  } catch (error) {
    if (error instanceof Error && error.name === 'QuotaExceededError') {
      console.error('localStorage quota exceeded. Consider deleting some requests.');
      throw new Error('Storage quota exceeded. Please delete some requests.');
    }
    console.error('Failed to save requests to localStorage:', error);
    throw error;
  }
}

export function clearRequests(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear requests from localStorage:', error);
  }
}

export function getStorageUsage(): { used: number; total: number } {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const used = stored ? new Blob([stored]).size : 0;
    // localStorage typically has 5-10MB limit, using 5MB as conservative estimate
    const total = 5 * 1024 * 1024;
    return { used, total };
  } catch {
    return { used: 0, total: 5 * 1024 * 1024 };
  }
}

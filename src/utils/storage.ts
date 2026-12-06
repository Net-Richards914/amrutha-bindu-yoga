export interface StoredEnquiry {
  id: string;
  createdAt: string;
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  sessionType: 'Individual' | 'Group';
  message: string;
}

const STORAGE_KEY = 'amrutha_bindu_demo_enquiries_v1';

export function getStoredEnquiries(): StoredEnquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDemoEnquiry(entry: Omit<StoredEnquiry, 'id' | 'createdAt'>): StoredEnquiry {
  const newEntry: StoredEnquiry = {
    ...entry,
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
  try {
    const existing = getStoredEnquiries();
    const updated = [newEntry, ...existing].slice(0, 10);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in demo mode
  }
  return newEntry;
}

export function clearStoredEnquiries(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

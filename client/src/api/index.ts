const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
const SESSION_STORAGE_KEY = 'mask-bee-upload-session';
let temporarySession = '';

function sessionHeaders(): Record<string, string> {
    try {
        const saved = localStorage.getItem(SESSION_STORAGE_KEY);
        if (saved && /^[0-9a-f]{64}$/.test(saved)) return { 'X-Mask-Bee-Session': saved };
    } catch {
        // A storage restriction still permits an in-memory session.
    }
    temporarySession ||= Array.from(crypto.getRandomValues(new Uint8Array(32)),
        byte => byte.toString(16).padStart(2, '0')).join('');
    try {
        localStorage.setItem(SESSION_STORAGE_KEY, temporarySession);
    } catch {
        // Keep the session for this page load.
    }
    return { 'X-Mask-Bee-Session': temporarySession };
}

async function request<T>(path: string, fallback: string, options?: RequestInit): Promise<T> {
    let response: Response;
    try {
        response = await fetch(`${API_BASE}${path}`, options);
    } catch {
        throw new Error('Could not reach the file server. Check your connection and try again.');
    }
    const data = await response.json().catch(() => null);
    if (!response.ok || !data) {
        throw new Error(typeof data?.error === 'string' ? data.error : fallback);
    }
    return data as T;
}

export function uploadFile(file: File): Promise<any> {
    const body = new FormData();
    body.append('file', file);
    return request('/upload', 'Upload failed.', { method: 'POST', body, headers: sessionHeaders() });
}

export function getFileByCode(code: string): Promise<any> {
    return request(`/files/${encodeURIComponent(code)}`, 'Could not retrieve the file.');
}

export function getDownloadUrl(code: string): string {
    return `${API_BASE}/files/${encodeURIComponent(code)}/download`;
}

export function getDashboard(): Promise<any> {
    return request('/dashboard', 'Could not load uploads.', { headers: sessionHeaders(), cache: 'no-store' });
}

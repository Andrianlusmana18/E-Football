export const API_BASE = import.meta.env.VITE_API_BASE ?? '/liga-api';

export async function api<T = any>(path: string, init?: RequestInit): Promise<T> {
	const res = await fetch(`${API_BASE}${path}`, {
		headers: { 'Content-Type': 'application/json' },
		...init,
	});
	if (!res.ok) throw new Error(await res.text());
	return (await res.json()) as T;
}

// optional: juga ekspor default supaya aman bila ada import default
export default api;
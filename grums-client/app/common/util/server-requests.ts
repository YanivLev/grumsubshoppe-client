import 'server-only';

const API_URL = process.env.API_URL;

async function request(path: string, options: RequestInit = {}) {
    const url = `${API_URL}/${path}`;

    const res = await fetch(url, {...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });
    
    if(!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
    }

    return res.json();
}

export const get = (path: string, options: RequestInit = {}) => request(path, options);
export const post = (path: string, body: unknown) => request(path, { method: 'POST', body: JSON.stringify(body) });
export const del = (path: string) => request(path, { method: 'DELETE' });

const base = process.env.NEXT_PUBLIC_API_BASE;

const request = async (url, options = {}) => {
  const res = await fetch(`${base}${url}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message = data?.message || data?.errors?.[0]?.message || 'Request failed';
    throw new Error(message);
  }
  return data;
};

export const register = (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
export const login = (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
export const fetchMe = () => request('/auth/me');
export const logout = () => request('/auth/logout', { method: 'POST' });

export const createTask = (payload) => request('/tasks', { method: 'POST', body: JSON.stringify(payload) });
export const fetchTasks = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const qs = query ? `?${query}` : '';
  return request(`/tasks${qs}`);
};
export const updateTask = (id, payload) => request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });

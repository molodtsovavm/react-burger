import { request } from './request.js';
import { fetchWithRefresh } from './tokens.js';

export async function getIngredients() {
  const result = await request('/api/ingredients');
  return result.data;
}

export async function createOrder(ingredientIds) {
  const result = await fetchWithRefresh('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      authorization: localStorage.getItem('accessToken'),
    },
    body: JSON.stringify({ ingredients: ingredientIds }),
  });

  if (!result.success) {
    throw new Error(result.message || 'Не удалось оформить заказ');
  }

  return result.order;
}

export async function register({ email, password, name }) {
  const result = await request('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password, name }),
  });

  localStorage.setItem('accessToken', result.accessToken);
  localStorage.setItem('refreshToken', result.refreshToken);

  return result;
}

export async function login({ email, password }) {
  const result = await request('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  localStorage.setItem('accessToken', result.accessToken);
  localStorage.setItem('refreshToken', result.refreshToken);

  return result;
}

export async function logout() {
  const result = await request('/api/auth/logout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token: localStorage.getItem('refreshToken'),
    }),
  });

  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');

  return result;
}

export function forgotPassword(email) {
  return request('/api/password-reset', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });
}

export function resetPassword({ password, token }) {
  return request('/api/password-reset/reset', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ password, token }),
  });
}

export function getUser() {
  return fetchWithRefresh('/api/auth/user', {
    method: 'GET',
    headers: {
      authorization: localStorage.getItem('accessToken'),
    },
  });
}

export function updateUser({ name, email, password }) {
  return fetchWithRefresh('/api/auth/user', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      authorization: localStorage.getItem('accessToken'),
    },
    body: JSON.stringify({ name, email, password }),
  });
}

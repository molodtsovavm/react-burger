import { API_DOMAIN } from './const';

async function checkResponse(response) {
  const result = await response.json();

  if (!response.ok || result.success === false) {
    const error = new Error(result.message || `HTTP ${response.status}`);

    error.statusCode = response.status;

    throw error;
  }

  return result;
}

export function request(url, options) {
  return fetch(`${API_DOMAIN}${url}`, options).then(checkResponse);
}

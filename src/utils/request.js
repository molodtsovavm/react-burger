import { API_DOMAIN } from './const';

function checkResponse(response) {
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

export function request(url, options) {
  return fetch(`${API_DOMAIN}${url}`, options).then(checkResponse);
}

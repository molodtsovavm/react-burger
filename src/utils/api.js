import { API_DOMAIN } from './const';

export async function getIngredients() {
  const response = await fetch(`${API_DOMAIN}/api/ingredients`);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const result = await response.json();
  return result.data;
}

export async function createOrder(ingredientIds) {
  const response = await fetch(`${API_DOMAIN}/api/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ingredients: ingredientIds }),
  });

  if (!response.ok) {
    throw new Error(`Не удалось оформить заказ. HTTP ${response.status}`);
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || 'Не удалось оформить заказ');
  }

  return result.order;
}

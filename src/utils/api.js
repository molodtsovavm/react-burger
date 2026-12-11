import { request } from './request.js';

export async function getIngredients() {
  const result = await request('/api/ingredients');
  return result.data;
}

export async function createOrder(ingredientIds) {
  const result = await request('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ingredients: ingredientIds }),
  });

  if (!result.success) {
    throw new Error(result.message || 'Не удалось оформить заказ');
  }

  return result.order;
}

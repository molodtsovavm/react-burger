import { createAsyncThunk } from '@reduxjs/toolkit';

import { createOrder } from '../../utils/api.js';

export const sendOrder = createAsyncThunk('order/sendOrder', async (ingredientIds) => {
  return createOrder(ingredientIds);
});

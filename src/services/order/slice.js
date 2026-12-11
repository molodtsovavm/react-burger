import { createSlice } from '@reduxjs/toolkit';

import { sendOrder } from './thunk.js';

export const orderSlice = createSlice({
  name: 'order',
  initialState: {
    order: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearOrder: (state) => {
      state.order = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
      })
      .addCase(sendOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось оформить заказ';
      });
  },
  selectors: {
    selectOrder: (state) => state.order,
    selectOrderLoading: (state) => state.loading,
    selectOrderError: (state) => state.error,
  },
});

export const { clearOrder } = orderSlice.actions;
export const { selectOrder, selectOrderLoading, selectOrderError } =
  orderSlice.selectors;

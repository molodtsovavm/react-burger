import { createSlice } from '@reduxjs/toolkit';

export const selectedIngredientSlice = createSlice({
  name: 'selectedIngredient',
  initialState: {
    item: null,
  },
  reducers: {
    setSelectedIngredient: (state, action) => {
      state.item = action.payload;
    },
  },
  selectors: {
    selectSelectedIngredient: (state) => state.item,
  },
});

export const { setSelectedIngredient } = selectedIngredientSlice.actions;
export const { selectSelectedIngredient } = selectedIngredientSlice.selectors;

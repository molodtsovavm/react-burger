import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { burgerConstructorSlice } from './burger-constructor/slice.js';
import { ingredientsSlice } from './ingredients/slice';
import { orderSlice } from './order/slice.js';
import { selectedIngredientSlice } from './selected-ingredient/slice.js';

const rootReducer = combineSlices(
  ingredientsSlice,
  selectedIngredientSlice,
  orderSlice,
  burgerConstructorSlice
);

export const store = configureStore({
  reducer: rootReducer,
});

import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { ingredientsSlice } from './ingredients/slice';
import { selectedIngredientSlice } from './selected-ingredient/slice.js';

const rootReducer = combineSlices(ingredientsSlice, selectedIngredientSlice);

export const store = configureStore({
  reducer: rootReducer,
});

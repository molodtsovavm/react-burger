import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { burgerConstructorSlice } from './burger-constructor/slice.js';
import { ingredientsSlice } from './ingredients/slice';
import { orderSlice } from './order/slice.js';

const rootReducer = combineSlices(ingredientsSlice, orderSlice, burgerConstructorSlice);

export const store = configureStore({
  reducer: rootReducer,
});

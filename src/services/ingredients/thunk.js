import { createAsyncThunk } from '@reduxjs/toolkit';

import { getIngredients } from '../../utils/api.js';

export const fetchIngredients = createAsyncThunk(
  'ingredients/fetchIngredients',
  async () => {
    return getIngredients();
  }
);

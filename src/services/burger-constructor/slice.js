import { createSlice, nanoid } from '@reduxjs/toolkit';

export const burgerConstructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState: {
    bun: null,
    ingredients: [],
  },
  reducers: {
    addBun: (state, action) => {
      state.bun = action.payload;
    },
    addIngredients: {
      prepare: (ingredient) => {
        return {
          payload: {
            ...ingredient,
            key: nanoid(),
          },
        };
      },
      reducer: (state, action) => {
        state.ingredients.push(action.payload);
      },
    },
    removeIngredient: (state, action) => {
      const key = action.payload;

      state.ingredients = state.ingredients.filter(
        (ingredient) => ingredient.key !== key
      );
    },
  },
  selectors: {
    selectBun: (state) => state.bun,
    selectBurgerIngredients: (state) => state.ingredients,
  },
});

export const { addBun, addIngredients, removeIngredient } =
  burgerConstructorSlice.actions;
export const { selectBun, selectBurgerIngredients } = burgerConstructorSlice.selectors;

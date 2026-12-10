import { createSelector, createSlice, nanoid } from '@reduxjs/toolkit';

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
    dragIngredient: (state, action) => {
      const { draggedKey, targetKey } = action.payload;

      const fromIndex = state.ingredients.findIndex(
        (ingredient) => ingredient.key === draggedKey
      );
      const toIndex = state.ingredients.findIndex(
        (ingredient) => ingredient.key === targetKey
      );

      if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
        return;
      }

      const [draggedIngredient] = state.ingredients.splice(fromIndex, 1);
      state.ingredients.splice(toIndex, 0, draggedIngredient);
    },
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    },
  },
  selectors: {
    selectBun: (state) => state.bun,
    selectBurgerIngredients: (state) => state.ingredients,
    selectIngredientCounts: createSelector(
      [(state) => state.bun, (state) => state.ingredients],
      (bun, ingredients) => {
        const counts = {};

        for (const ingredient of ingredients) {
          const id = ingredient._id;
          counts[id] = (counts[id] ?? 0) + 1;
        }

        if (bun) {
          counts[bun._id] = 2;
        }

        return counts;
      }
    ),
    selectTotalPrice: createSelector(
      [(state) => state.bun, (state) => state.ingredients],
      (bun, ingredients) => {
        let totalPrice = 0;

        if (bun) {
          totalPrice = bun.price * 2;
        }

        for (const ingredient of ingredients) {
          totalPrice += ingredient.price;
        }

        return totalPrice;
      }
    ),
  },
});

export const {
  addBun,
  addIngredients,
  removeIngredient,
  dragIngredient,
  clearConstructor,
} = burgerConstructorSlice.actions;
export const {
  selectBun,
  selectBurgerIngredients,
  selectIngredientCounts,
  selectTotalPrice,
} = burgerConstructorSlice.selectors;

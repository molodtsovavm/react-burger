import { IngredientDetails } from '@components/ingredient-details/ingredient-details';

import styles from './ingredient-page.module.css';

export function IngredientPage() {
  return (
    <main className={`${styles.page} mt-30`}>
      <h1 className="text text_type_main-large mb-5">Детали ингредиента</h1>

      <IngredientDetails />
    </main>
  );
}

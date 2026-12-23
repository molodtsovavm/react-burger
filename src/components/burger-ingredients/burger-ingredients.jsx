import { Counter, CurrencyIcon, Tab } from '@krgaa/react-developer-burger-ui-components';
import { useState, useRef } from 'react';
import { useDrag } from 'react-dnd';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import { selectIngredientCounts } from '../../services/burger-constructor/slice.js';
import { selectIngredients } from '../../services/ingredients/slice.js';

import styles from './burger-ingredients.module.css';

function DraggableIngredient({ ingredient, children }) {
  const [, dragRef] = useDrag({
    type: 'burger-ingredient',
    item: { ingredient },
  });

  return (
    <li ref={dragRef} className={styles.card}>
      {children}
    </li>
  );
}

export const BurgerIngredients = () => {
  const ingredients = useSelector(selectIngredients);

  const categories = [
    { type: 'bun', title: 'Булки' },
    { type: 'main', title: 'Начинки' },
    { type: 'sauce', title: 'Соусы' },
  ];

  const ingredientsByType = {
    bun: ingredients.filter((ingredient) => ingredient.type === 'bun'),
    main: ingredients.filter((ingredient) => ingredient.type === 'main'),
    sauce: ingredients.filter((ingredient) => ingredient.type === 'sauce'),
  };

  const [activeType, setActiveType] = useState('bun');

  const сatalogRef = useRef(null);
  const headingRefs = useRef({});

  function selectCategory(type) {
    setActiveType(type);
    document
      .getElementById(`ingredients-${type}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const location = useLocation();

  function handleIngredientsScroll() {
    const сatalog = сatalogRef.current;

    const сatalogTop = сatalog.getBoundingClientRect().top;
    let closestType = null;
    let minLength = null;

    for (const category of categories) {
      const type = category.type;
      const heading = headingRefs.current[type];

      const headingTop = heading.getBoundingClientRect().top;
      const scrollLength = Math.abs(headingTop - сatalogTop);

      if (minLength === null || scrollLength < minLength) {
        minLength = scrollLength;
        closestType = type;
      }
    }

    if (closestType !== null) {
      setActiveType(closestType);
    }
  }

  const ingredientCounts = useSelector(selectIngredientCounts);

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          <Tab
            value="bun"
            active={activeType === 'bun'}
            onClick={() => selectCategory('bun')}
          >
            Булки
          </Tab>
          <Tab
            value="main"
            active={activeType === 'main'}
            onClick={() => selectCategory('main')}
          >
            Начинки
          </Tab>
          <Tab
            value="sauce"
            active={activeType === 'sauce'}
            onClick={() => selectCategory('sauce')}
          >
            Соусы
          </Tab>
        </ul>
      </nav>

      <section
        ref={сatalogRef}
        className={`${styles.catalog} mt-10 custom-scroll`}
        onScroll={handleIngredientsScroll}
      >
        {categories.map(({ type, title }) => (
          <section key={type} id={`ingredients-${type}`}>
            <h2
              ref={(element) => {
                headingRefs.current[type] = element;
              }}
              className="text text_type_main-medium"
            >
              {title}
            </h2>
            <ul className={`${styles.cards} mt-6 mb-10 pr-4 pl-4`}>
              {ingredientsByType[type].map((ingredient) => (
                <DraggableIngredient key={ingredient._id} ingredient={ingredient}>
                  {ingredientCounts[ingredient._id] > 0 && (
                    <Counter count={ingredientCounts[ingredient._id]} size="default" />
                  )}
                  <Link
                    to={`/ingredients/${ingredient._id}`}
                    state={{ backgroundLocation: location }}
                    className={styles.card_link}
                  >
                    <img src={ingredient.image} alt={ingredient.name} />

                    <div className={`${styles.price} mt-1 mb-1`}>
                      <span className="text text_type_digits-default">
                        {ingredient.price}
                      </span>
                      <CurrencyIcon type="primary" />
                    </div>

                    <p className="text text_type_main-default">{ingredient.name}</p>
                  </Link>
                </DraggableIngredient>
              ))}
            </ul>
          </section>
        ))}
      </section>
    </section>
  );
};

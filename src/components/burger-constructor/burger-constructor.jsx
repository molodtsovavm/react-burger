import {
  Button,
  ConstructorElement,
  CurrencyIcon,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { useDrop } from 'react-dnd';
import { useDispatch, useSelector } from 'react-redux';

import {
  addBun,
  addIngredients,
  removeIngredient,
  selectBun,
  selectBurgerIngredients,
} from '../../services/burger-constructor/slice.js';
import {
  clearOrder,
  selectOrder,
  selectOrderError,
  selectOrderLoading,
} from '../../services/order/slice.js';
import { sendOrder } from '../../services/order/thunk.js';
import Modal from '../modal/modal.jsx';
import { OrderDetails } from '../order-details/order-details.jsx';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = () => {
  const bun = useSelector(selectBun);
  const ingredients = useSelector(selectBurgerIngredients);
  const totalPrice =
    (bun?.price ?? 0) * 2 +
    ingredients.reduce((sum, ingredient) => sum + ingredient.price, 0);

  const dispatch = useDispatch();
  const order = useSelector(selectOrder);
  const loading = useSelector(selectOrderLoading);
  const error = useSelector(selectOrderError);

  const [{ isHover, draggedType }, dropTarget] = useDrop({
    accept: 'burger-ingredient',
    drop: ({ ingredient }) => {
      if (ingredient.type === 'bun') {
        dispatch(addBun(ingredient));
      } else {
        dispatch(addIngredients(ingredient));
      }
    },
    collect: (monitor) => ({
      isHover: monitor.isOver(),
      draggedType: monitor.getItem()?.ingredient.type,
    }),
  });

  const highlightBun = isHover && draggedType === 'bun';
  const highlightIngredients = isHover && draggedType && draggedType !== 'bun';

  function handleOrderClick() {
    if (!bun || loading) return;

    const ingredientIds = [
      bun._id,
      ...ingredients.map((ingredient) => ingredient._id),
      bun._id,
    ];

    dispatch(sendOrder(ingredientIds));
  }

  return (
    <section ref={dropTarget} className={`${styles.burger_constructor} pl-4`}>
      {bun ? (
        <div className={'ml-8'}>
          <ConstructorElement
            isLocked
            price={bun.price}
            text={`${bun.name} (верх)`}
            thumbnail={bun.image_mobile}
            type="top"
          />
        </div>
      ) : (
        <div
          className={`${styles.placeholder} ${styles.placeholder_top} ${
            highlightBun ? styles.placeholder_active : ''
          } ml-8 p-6 text text_type_main-default`}
        >
          Выберите булки
        </div>
      )}

      <ul className={`${styles.other_ingredients} custom-scroll`}>
        {ingredients.length === 0 && (
          <li
            className={`${styles.placeholder} ${styles.placeholder_middle} ${
              highlightIngredients ? styles.placeholder_active : ''
            } ml-8 p-6 text text_type_main-default`}
          >
            Выберите начинку
          </li>
        )}

        {ingredients.map((ingredient) => (
          <li key={ingredient.key} className={styles.order_row}>
            <DragIcon type="primary" />
            <ConstructorElement
              text={ingredient.name}
              price={ingredient.price}
              thumbnail={ingredient.image_mobile}
              handleClose={() => dispatch(removeIngredient(ingredient.key))}
            />
          </li>
        ))}
      </ul>

      {bun ? (
        <div className={'ml-8'}>
          <ConstructorElement
            isLocked
            price={bun.price}
            text={`${bun.name} (низ)`}
            thumbnail={bun.image_mobile}
            type="bottom"
          />
        </div>
      ) : (
        <div
          className={`${styles.placeholder} ${styles.placeholder_bottom} ${
            highlightBun ? styles.placeholder_active : ''
          } ml-8 p-6 text text_type_main-default`}
        >
          Выберите булки
        </div>
      )}

      <div className={`${styles.footer} mt-10`}>
        <span className="text text_type_digits-medium mr-2">{totalPrice}</span>
        <CurrencyIcon type="primary" />
        <Button
          type="primary"
          size="large"
          htmlType="button"
          extraClass={'ml-10'}
          onClick={handleOrderClick}
          disabled={!bun || loading}
        >
          {loading ? 'Оформляем заказ…' : 'Оформить заказ'}
        </Button>
      </div>

      {error && <p role="alert">{error}</p>}

      {order && (
        <Modal onClose={() => dispatch(clearOrder())}>
          <OrderDetails orderNumber={order.number} />
        </Modal>
      )}
    </section>
  );
};

import { useDispatch, useSelector } from 'react-redux';
import { NavLink, Outlet } from 'react-router-dom';

import { selectUserLoading, selectUserError } from '../../services/user/slice.js';
import { logout } from '../../services/user/thunk.js';

import styles from './profile.module.css';

export function ProfilePage() {
  const dispatch = useDispatch();
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);

  function handleLogout() {
    dispatch(logout());
  }

  function getLinkClass({ isActive }) {
    return `${styles.link} text text_type_main-medium ${isActive ? styles.active : ''}`;
  }

  return (
    <main className={`${styles.page} mt-30`}>
      <aside className={styles.sidebar}>
        <nav className={styles.menu}>
          <NavLink to="/profile" end className={getLinkClass}>
            Профиль
          </NavLink>

          <NavLink to="/profile/orders" className={getLinkClass}>
            История заказов
          </NavLink>

          <button
            type="button"
            className={`${styles.link} text text_type_main-medium`}
            onClick={handleLogout}
            disabled={loading}
          >
            Выход
          </button>

          {error && <p role="alert">{error}</p>}
        </nav>

        <p className={`${styles.description} text text_type_main-default mt-20`}>
          В этом разделе вы можете изменить свои персональные данные
        </p>
      </aside>

      <Outlet />
    </main>
  );
}

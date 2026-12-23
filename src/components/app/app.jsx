import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header';

import { FeedPage } from '../../pages/feed-page/feed-page.jsx';
import { ForgotPasswordPage } from '../../pages/forgot-password-page/forgot-password-page.jsx';
import Home from '../../pages/home/home';
import { IngredientPage } from '../../pages/ingredient-page/ingredient-page.jsx';
import { LoginPage } from '../../pages/login-page/login-page.jsx';
import { NotFoundPage } from '../../pages/not-found-page/not-found-page.jsx';
import { ProfileOrderPage } from '../../pages/profile-order-page/profile-order-page.jsx';
import { ProfileForm } from '../../pages/profile/profile-form.jsx';
import { ProfilePage } from '../../pages/profile/profile-page.jsx';
import { RegisterPage } from '../../pages/register-page/register-page.jsx';
import { ResetPasswordPage } from '../../pages/reset-password-page/reset-password-page.jsx';
import { fetchIngredients } from '../../services/ingredients/thunk.js';
import { checkUserAuth } from '../../services/user/thunk.js';
import { IngredientDetails } from '../ingredient-details/ingredient-details.jsx';
import Modal from '../modal/modal.jsx';
import { ProtectedRoute } from '../protected-route/protected-route.jsx';

import styles from './app.module.css';

export const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const backgroundLocation = location.state?.backgroundLocation;

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchIngredients());
    dispatch(checkUserAuth());
  }, [dispatch]);

  function onDismiss() {
    navigate(-1);
  }

  return (
    <div className={styles.app}>
      <AppHeader />
      <Routes location={backgroundLocation || location}>
        <Route path="/" element={<Home />} />

        <Route path="/ingredients/:id" element={<IngredientPage />} />

        <Route
          path="/login"
          element={<ProtectedRoute onlyUnAuth component={<LoginPage />} />}
        />

        <Route
          path="/register"
          element={<ProtectedRoute onlyUnAuth component={<RegisterPage />} />}
        />

        <Route
          path="/forgot-password"
          element={<ProtectedRoute onlyUnAuth component={<ForgotPasswordPage />} />}
        />

        <Route
          path="/reset-password"
          element={<ProtectedRoute onlyUnAuth component={<ResetPasswordPage />} />}
        />

        <Route path="/profile" element={<ProtectedRoute component={<ProfilePage />} />}>
          <Route index element={<ProfileForm />} />
          <Route path="orders" element={<ProfileOrderPage />} />
        </Route>

        <Route path="/feed" element={<FeedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route
            path="/ingredients/:id"
            element={
              <Modal title="Детали ингредиента" onClose={onDismiss}>
                <IngredientDetails />
              </Modal>
            }
          />
        </Routes>
      )}
    </div>
  );
};

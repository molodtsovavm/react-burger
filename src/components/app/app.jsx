import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header';

import Home from '../../pages/home/home';
import { IngredientPage } from '../../pages/ingredient-page/ingredient-page.jsx';
import { fetchIngredients } from '../../services/ingredients/thunk.js';
import { IngredientDetails } from '../ingredient-details/ingredient-details.jsx';
import Modal from '../modal/modal.jsx';

import styles from './app.module.css';

export const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const backgroundLocation = location.state?.backgroundLocation;

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchIngredients());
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

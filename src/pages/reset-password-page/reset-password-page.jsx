import {
  Button,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import { resetPassword } from '../../utils/api.js';
import { PASSWORD_RESET_FLAG } from '../../utils/const.js';

import styles from '../auth.module.css';

export function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError(null);

    try {
      const result = await resetPassword({ password, token });

      if (!result.success) {
        throw new Error(result.message || 'Не удалось сбросить пароль');
      }

      localStorage.removeItem(PASSWORD_RESET_FLAG);

      navigate('/login', { replace: true });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (localStorage.getItem(PASSWORD_RESET_FLAG) !== 'true') {
    return <Navigate to="/forgot-password" replace />;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_main-medium mb-6">Восстановление пароля</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <PasswordInput
            name="password"
            placeholder="Введите новый пароль"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <Input
            type="text"
            name="token"
            placeholder="Введите код из письма"
            value={token}
            onChange={(event) => setToken(event.target.value)}
          />

          <Button htmlType="submit" type="primary" size="medium" disabled={loading}>
            {loading ? 'Сохраняем...' : 'Сохранить'}
          </Button>

          {error && <p role="alert">{error}</p>}
        </form>

        <div className={`${styles.links} mt-20`}>
          <p className="text text_type_main-default text_color_inactive">
            Вспомнили пароль?
            <Link to="/login" className={`${styles.link} ml-2`}>
              Войти
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

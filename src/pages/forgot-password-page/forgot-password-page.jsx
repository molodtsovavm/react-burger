import { Button, EmailInput } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useForm } from '@hooks/useForm.jsx';

import { forgotPassword } from '../../utils/api.js';
import { PASSWORD_RESET_FLAG } from '../../utils/const.js';

import styles from '../auth.module.css';

export function ForgotPasswordPage() {
  const { values, handleChange } = useForm({
    email: '',
  });
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    localStorage.removeItem(PASSWORD_RESET_FLAG);

    try {
      const result = await forgotPassword(values.email);

      if (!result.success) {
        throw new Error(result.message || 'Не удалось восстановить пароль');
      }

      localStorage.setItem(PASSWORD_RESET_FLAG, 'true');

      navigate('/reset-password');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_main-medium mb-6">Восстановление пароля</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <EmailInput
            name="email"
            placeholder="Укажите e-mail"
            value={values.email}
            onChange={handleChange}
          />

          <Button htmlType="submit" type="primary" size="medium" disabled={loading}>
            {loading ? 'Отправляем...' : 'Восстановить'}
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

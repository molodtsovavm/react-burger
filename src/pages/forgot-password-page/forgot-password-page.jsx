import { Button, EmailInput } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import styles from '../auth.module.css';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_main-medium mb-6">Восстановление пароля</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <EmailInput
            name="email"
            placeholder="Укажите e-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <Button htmlType="submit" type="primary" size="medium">
            Восстановить
          </Button>
        </form>

        <div className={styles.links}>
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

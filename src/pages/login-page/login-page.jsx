import {
  Button,
  EmailInput,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import styles from '../auth.module.css';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_main-medium mb-6">Вход</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <EmailInput
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <PasswordInput
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <Button htmlType="submit" type="primary" size="medium">
            Войти
          </Button>
        </form>

        <div className={`${styles.links} mt-20`}>
          <p className="text text_type_main-default text_color_inactive">
            Вы — новый пользователь?
            <Link to="/register" className={`${styles.link} ml-2`}>
              Зарегистрироваться
            </Link>
          </p>

          <p className="text text_type_main-default text_color_inactive">
            Забыли пароль?
            <Link to="/forgot-password" className={`${styles.link} ml-2`}>
              Восстановить пароль
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

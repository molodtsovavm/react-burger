import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import styles from '../auth.module.css';

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_main-medium mb-6">Регистрация</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            type="text"
            name="name"
            placeholder="Имя"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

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
            Зарегистрироваться
          </Button>
        </form>

        <div className={styles.links}>
          <p className="text text_type_main-default text_color_inactive">
            Уже зарегистрированы?
            <Link to="/login" className={`${styles.link} ml-2`}>
              Войти
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

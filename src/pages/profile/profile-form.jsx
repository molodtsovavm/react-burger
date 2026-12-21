import { Input } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import styles from './profile.module.css';

export function ProfileForm() {
  const [name, setName] = useState('Марк');
  const [email, setEmail] = useState('mail@stellar.burgers');
  const [password, setPassword] = useState('123456');

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        type="text"
        name="name"
        placeholder="Имя"
        icon="EditIcon"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <Input
        type="email"
        name="email"
        placeholder="Логин"
        icon="EditIcon"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <Input
        type="password"
        name="password"
        placeholder="Пароль"
        icon="EditIcon"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
    </form>
  );
}

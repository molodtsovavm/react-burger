import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { selectUser, selectUserLoading } from '../../services/user/slice.js';
import { updateUser } from '../../services/user/thunk.js';

import styles from './profile.module.css';

export function ProfileForm() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const loading = useSelector(selectUserLoading);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');

  const userChanged = name !== user.name || email !== user.email || password !== '';

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
    setPassword('');
  }, [user]);

  function handleCancel() {
    setName(user.name);
    setEmail(user.email);
    setPassword('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!userChanged || loading) return;

    dispatch(updateUser({ name, email, password }));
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
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      {userChanged && (
        <div className={styles.buttons}>
          <Button
            htmlType="button"
            type="secondary"
            size="medium"
            onClick={handleCancel}
            disabled={loading}
          >
            Отмена
          </Button>

          <Button htmlType="submit" type="primary" size="medium" disabled={loading}>
            {loading ? 'Сохраняем...' : 'Сохранить'}
          </Button>
        </div>
      )}
    </form>
  );
}

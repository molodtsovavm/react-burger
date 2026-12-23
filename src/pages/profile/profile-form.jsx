import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useForm } from '@hooks/useForm.jsx';

import { selectUser, selectUserLoading } from '../../services/user/slice.js';
import { updateUser } from '../../services/user/thunk.js';

import styles from './profile.module.css';

export function ProfileForm() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const loading = useSelector(selectUserLoading);

  const { values, handleChange, setValues } = useForm({
    name: user.name,
    email: user.email,
    password: '',
  });

  const userChanged =
    values.name !== user.name || values.email !== user.email || values.password !== '';

  useEffect(() => {
    setValues({
      name: user.name,
      email: user.email,
      password: '',
    });
  }, [user, setValues]);

  function handleCancel() {
    setValues({
      name: user.name,
      email: user.email,
      password: '',
    });
  }
  function handleSubmit(event) {
    event.preventDefault();

    if (!userChanged || loading) return;

    dispatch(updateUser(values));
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        type="text"
        name="name"
        placeholder="Имя"
        icon="EditIcon"
        value={values.name}
        onChange={(event) => handleChange(event)}
      />

      <Input
        type="email"
        name="email"
        placeholder="Логин"
        icon="EditIcon"
        value={values.email}
        onChange={(event) => handleChange(event)}
      />

      <Input
        type="password"
        name="password"
        placeholder="Пароль"
        icon="EditIcon"
        autoComplete="new-password"
        value={values.password}
        onChange={(event) => handleChange(event)}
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

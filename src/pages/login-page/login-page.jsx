import {
  Button,
  EmailInput,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { useForm } from '@hooks/useForm.jsx';

import { selectUserLoading, selectUserError } from '../../services/user/slice.js';
import { login } from '../../services/user/thunk.js';

import styles from '../auth.module.css';

export function LoginPage() {
  const { values, handleChange } = useForm({
    email: '',
    password: '',
  });

  const dispatch = useDispatch();
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);

  function handleSubmit(event) {
    event.preventDefault();

    dispatch(login(values));
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_main-medium mb-6">Вход</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <EmailInput name="email" value={values.email} onChange={handleChange} />

          <PasswordInput
            name="password"
            value={values.password}
            onChange={handleChange}
          />

          <Button htmlType="submit" type="primary" size="medium" disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </Button>

          {error && <p role="alert">{error}</p>}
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

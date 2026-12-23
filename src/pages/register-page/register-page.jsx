import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { useForm } from '@hooks/useForm.jsx';

import { selectUserLoading, selectUserError } from '../../services/user/slice.js';
import { register } from '../../services/user/thunk.js';

import styles from '../auth.module.css';

export function RegisterPage() {
  const { values, handleChange } = useForm({
    name: '',
    email: '',
    password: '',
  });

  const dispatch = useDispatch();
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);

  function handleSubmit(event) {
    event.preventDefault();

    dispatch(register(values));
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
            value={values.name}
            onChange={handleChange}
          />

          <EmailInput name="email" value={values.email} onChange={handleChange} />

          <PasswordInput
            name="password"
            value={values.password}
            onChange={handleChange}
          />

          <Button htmlType="submit" type="primary" size="medium" disabled={loading}>
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </Button>

          {error && <p role="alert">{error}</p>}
        </form>

        <div className={`${styles.links} mt-20`}>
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

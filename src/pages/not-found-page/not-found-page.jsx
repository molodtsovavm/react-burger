import { Link } from 'react-router-dom';

import styles from '../auth.module.css';

export function NotFoundPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_digits-large mb-6">Ошибка 404</h1>

        <p className="text text_type_main-medium mb-6">Извините, страница не найдена</p>

        <Link to="/" className={`${styles.link} text text_type_main-default`}>
          Вернуться к конструктору
        </Link>
      </div>
    </main>
  );
}

import styles from '../auth.module.css';

export function FeedPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className="text text_type_main-large mb-4">Лента заказов</h1>

        <p className="text text_type_main-default text_color_inactive">
          Страница находится в разработке
        </p>
      </div>
    </main>
  );
}

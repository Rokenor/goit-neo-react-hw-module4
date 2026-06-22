import styles from './LoadMoreBtn.module.css';

export default function LoadMoreBtn({ onClick }) {
  return (
    <div className={styles.wrapper}>
      <button className={styles.button} type="button" onClick={onClick}>
        Load more
      </button>
    </div>
  );
}

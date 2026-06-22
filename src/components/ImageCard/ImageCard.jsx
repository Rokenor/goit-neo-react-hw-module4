import styles from './ImageCard.module.css';

export default function ImageCard({ image, onClick }) {
  const { urls, alt_description } = image;

  return (
    <div className={styles.card} onClick={() => onClick(image)}>
      <img
        className={styles.image}
        src={urls.small}
        alt={alt_description ?? 'Unsplash image'}
        loading="lazy"
      />
    </div>
  );
}

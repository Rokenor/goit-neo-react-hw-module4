import Modal from 'react-modal';
import styles from './ImageModal.module.css';

Modal.setAppElement('#root');

export default function ImageModal({ isOpen, image, onClose }) {
  if (!image) {
    return null;
  }

  const { urls, alt_description, description, likes, user, created_at } = image;

  const createdDate = created_at
    ? new Date(created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={styles.modal}
      overlayClassName={styles.overlay}
      contentLabel={alt_description ?? 'Image preview'}
    >
      <button
        className={styles.close}
        type="button"
        onClick={onClose}
        aria-label="Close modal"
      >
        &times;
      </button>

      <img
        className={styles.image}
        src={urls.regular}
        alt={alt_description ?? 'Unsplash image'}
      />

      <div className={styles.info}>
        <div className={styles.author}>
          {user?.profile_image?.small && (
            <img
              className={styles.avatar}
              src={user.profile_image.small}
              alt={user.name}
            />
          )}
          <div>
            <p className={styles.name}>{user?.name ?? 'Unknown author'}</p>
            {user?.username && (
              <a
                className={styles.username}
                href={`https://unsplash.com/@${user.username}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{user.username}
              </a>
            )}
          </div>
        </div>

        {(description || alt_description) && (
          <p className={styles.description}>{description ?? alt_description}</p>
        )}

        <ul className={styles.meta}>
          <li>
            <span className={styles.metaLabel}>Likes</span>
            <span className={styles.metaValue}>{likes ?? 0}</span>
          </li>
          {createdDate && (
            <li>
              <span className={styles.metaLabel}>Published</span>
              <span className={styles.metaValue}>{createdDate}</span>
            </li>
          )}
        </ul>
      </div>
    </Modal>
  );
}

import { BeatLoader } from 'react-spinners';
import styles from './Loader.module.css';

export default function Loader() {
  return (
    <div className={styles.loader}>
      <BeatLoader color="#aa3bff" size={16} />
    </div>
  );
}

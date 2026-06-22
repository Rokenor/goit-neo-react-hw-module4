import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import SearchBar from '../SearchBar/SearchBar';
import ImageGallery from '../ImageGallery/ImageGallery';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import LoadMoreBtn from '../LoadMoreBtn/LoadMoreBtn';
import ImageModal from '../ImageModal/ImageModal';
import { searchImages } from '../../services/unsplash';
import styles from './App.module.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [images, setImages] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (query === '') {
      return;
    }

    const fetchImages = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await searchImages(query, page);

        if (data.results.length === 0 && page === 1) {
          toast('No images found for your request. Try another keyword.', {
            icon: '🔍',
          });
        }

        setImages(prev =>
          page === 1 ? data.results : [...prev, ...data.results]
        );
        setTotalPages(data.total_pages);
      } catch {
        setError('Failed to load images. Please try again.');
        toast.error('Failed to load images. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchImages();
  }, [query, page]);

  const handleSearch = newQuery => {
    if (newQuery === query) {
      return;
    }
    setQuery(newQuery);
    setPage(1);
    setImages([]);
    setTotalPages(0);
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  const openModal = image => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const hasImages = images.length > 0;
  const showLoadMore = hasImages && page < totalPages && !isLoading;

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSearch} />

      <main className={styles.main}>
        {hasImages && <ImageGallery images={images} onImageClick={openModal} />}

        {isLoading && <Loader />}

        {error && !hasImages && <ErrorMessage message={error} />}

        {showLoadMore && <LoadMoreBtn onClick={handleLoadMore} />}
      </main>

      <ImageModal
        isOpen={selectedImage !== null}
        image={selectedImage}
        onClose={closeModal}
      />

      <Toaster position="top-right" />
    </div>
  );
}

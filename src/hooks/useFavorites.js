import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage('bookFinder.favorites', []);

  const addToFavorites = useCallback((book) => {
    const favoriteBook = {
      key: book.key,
      title: book.title,
      author: book.author_name?.[0] || 'Unknown Author',
      cover_i: book.cover_i,
      addedAt: new Date().toISOString()
    };

    setFavorites(prev => {
      const exists = prev.some(fav => fav.key === book.key);
      if (exists) return prev;
      return [favoriteBook, ...prev];
    });
  }, [setFavorites]);

  const removeFromFavorites = useCallback((bookKey) => {
    setFavorites(prev => prev.filter(fav => fav.key !== bookKey));
  }, [setFavorites]);

  const isFavorite = useCallback((bookKey) => {
    return favorites.some(fav => fav.key === bookKey);
  }, [favorites]);

  const toggleFavorite = useCallback((book) => {
    if (isFavorite(book.key)) {
      removeFromFavorites(book.key);
    } else {
      addToFavorites(book);
    }
  }, [isFavorite, addToFavorites, removeFromFavorites]);

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    toggleFavorite
  };
}
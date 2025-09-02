import { useState, useCallback } from 'react';
import { searchBooks } from '../utils/api';

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const search = useCallback(async (filters, page = 1) => {
    // Don't search if no search terms provided
    if (!filters.title.trim() && !filters.author.trim() && !filters.subject.trim()) {
      setBooks([]);
      setTotalResults(0);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const response = await searchBooks(filters, page);
      setBooks(response.docs);
      setTotalResults(response.numFound);
      setCurrentPage(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while searching');
      setBooks([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMore = useCallback(async (filters) => {
    if (loading) return;
    
    const nextPage = currentPage + 1;
    setLoading(true);
    
    try {
      const response = await searchBooks(filters, nextPage);
      setBooks(prevBooks => [...prevBooks, ...response.docs]);
      setCurrentPage(nextPage);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while loading more books');
    } finally {
      setLoading(false);
    }
  }, [currentPage, loading]);

  const clearResults = useCallback(() => {
    setBooks([]);
    setTotalResults(0);
    setCurrentPage(1);
    setError(null);
  }, []);

  return {
    books,
    loading,
    error,
    totalResults,
    currentPage,
    search,
    loadMore,
    clearResults
  };
}
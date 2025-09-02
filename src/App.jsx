import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { BookGrid } from './components/BookGrid';
import { BookDetails } from './components/BookDetails';
import { FavoritesList } from './components/FavoritesList';
import { useBooks } from './hooks/useBooks';
import { useFavorites } from './hooks/useFavorites';

function App() {
  const [currentView, setCurrentView] = useState('search');
  const [selectedBook, setSelectedBook] = useState(null);
  const [currentFilters, setCurrentFilters] = useState({
    title: '',
    author: '',
    subject: '',
    yearFrom: '',
    yearTo: '',
    language: '',
    hasEbook: false
  });

  const { books, loading, error, totalResults, currentPage, search, loadMore, clearResults } = useBooks();
  const { favorites, isFavorite, toggleFavorite, removeFromFavorites } = useFavorites();

  const handleSearch = (filters) => {
    setCurrentFilters(filters);
    search(filters);
  };

  const handleLoadMore = () => {
    loadMore(currentFilters);
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setSelectedBook(null);
  };

  const handleViewDetails = (book) => {
    // Convert FavoriteBook to Book if needed
    if (book.addedAt) {
      // This is a FavoriteBook, we need to create a minimal Book object
      const bookData = {
        key: book.key,
        title: book.title,
        author_name: [book.author],
        cover_i: book.cover_i
      };
      setSelectedBook(bookData);
    } else {
      setSelectedBook(book);
    }
  };

  const hasMoreResults = books.length < totalResults && totalResults > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header 
        currentView={currentView} 
        onViewChange={handleViewChange}
        favoritesCount={favorites.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'search' ? (
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Discover Amazing Books
              </h2>
              <p className="text-xl text-gray-600">
                Search through millions of books to find your next favorite read. 
                Explore by title, author, subject, or any combination.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <SearchForm onSearch={handleSearch} loading={loading} />
            </div>

            <BookGrid
              books={books}
              loading={loading}
              error={error}
              totalResults={totalResults}
              onToggleFavorite={toggleFavorite}
              onViewDetails={handleViewDetails}
              onLoadMore={handleLoadMore}
              isFavorite={isFavorite}
              hasMoreResults={hasMoreResults}
            />
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <FavoritesList
              favorites={favorites}
              onRemoveFavorite={removeFromFavorites}
              onViewDetails={handleViewDetails}
            />
          </div>
        )}
      </main>

      {/* Book Details Modal */}
      {selectedBook && (
        <BookDetails
          book={selectedBook}
          isOpen={!!selectedBook}
          onClose={() => setSelectedBook(null)}
          isFavorite={isFavorite(selectedBook.key)}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  );
}

export default App;
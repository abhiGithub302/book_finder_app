import React from 'react';
import { BookCard } from './BookCard';
import { BookOpen, Search } from 'lucide-react';

export function BookGrid({ 
  books, 
  loading, 
  error, 
  totalResults, 
  onToggleFavorite, 
  onViewDetails,
  onLoadMore,
  isFavorite,
  hasMoreResults
}) {
  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-lg font-medium mb-2">Search Error</div>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!loading && books.length === 0 && totalResults === 0) {
    return (
      <div className="text-center py-16">
        <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-gray-900 mb-2">Start Your Book Discovery</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Enter a book title, author name, or subject to find your next great read from millions of books.
        </p>
      </div>
    );
  }

  if (!loading && books.length === 0) {
    return (
      <div className="text-center py-12">
        <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-gray-900 mb-2">No Books Found</h3>
        <p className="text-gray-600">
          Try adjusting your search terms or filters to find more books.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Summary */}
      {totalResults > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Found {totalResults.toLocaleString()} books
          </p>
          <p className="text-gray-500 text-sm">
            Showing {books.length} of {totalResults.toLocaleString()}
          </p>
        </div>
      )}

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            isFavorite={isFavorite(book.key)}
            onToggleFavorite={onToggleFavorite}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>

      {/* Load More Button */}
      {hasMoreResults && !loading && (
        <div className="text-center pt-8">
          <button
            onClick={onLoadMore}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Load More Books
          </button>
        </div>
      )}

      {/* Loading Indicator */}
      {loading && books.length > 0 && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-2">Loading more books...</p>
        </div>
      )}
    </div>
  );
}
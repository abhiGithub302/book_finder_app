import React from 'react';
import { X, Heart, ExternalLink, Calendar, User, BookOpen, Star, Globe, FileText } from 'lucide-react';
import { getCoverImageUrl, getBookUrl } from '../utils/api';
import { formatAuthors, formatPublishYear } from '../utils/helpers';

export function BookDetails({ book, isOpen, onClose, isFavorite, onToggleFavorite }) {
  if (!isOpen) return null;

  const coverUrl = book.cover_i ? getCoverImageUrl(book.cover_i, 'L') : null;
  const openLibraryUrl = getBookUrl(book.key);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-xl font-semibold text-gray-900">Book Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Book Cover */}
            <div className="flex-shrink-0">
              <div className="w-64 h-80 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl flex items-center justify-center mx-auto lg:mx-0">
                {coverUrl ? (
                  <img
                    src={coverUrl}
                    alt={`Cover of ${book.title}`}
                    className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="text-center text-gray-400">
                    <BookOpen className="h-20 w-20 mx-auto mb-3" />
                    <p className="text-sm">No cover available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Book Information */}
            <div className="flex-1 space-y-6">
              {/* Title and Author */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {book.title}
                </h1>
                <p className="text-xl text-gray-700 flex items-center gap-2">
                  <User className="h-5 w-5" />
                  {formatAuthors(book.author_name)}
                </p>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>Published: {formatPublishYear(book.first_publish_year)}</span>
                </div>
                
                {book.number_of_pages_median && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <FileText className="h-4 w-4" />
                    <span>{book.number_of_pages_median} pages</span>
                  </div>
                )}
                
                {book.language && book.language.length > 0 && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Globe className="h-4 w-4" />
                    <span>Languages: {book.language.join(', ')}</span>
                  </div>
                )}
                
                {book.ratings_average && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Star className="h-4 w-4" />
                    <span>
                      {book.ratings_average.toFixed(1)} 
                      {book.ratings_count && ` (${book.ratings_count} ratings)`}
                    </span>
                  </div>
                )}
              </div>

              {/* Publishers */}
              {book.publisher && book.publisher.length > 0 && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Publishers</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.publisher.slice(0, 5).map((publisher, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {publisher}
                      </span>
                    ))}
                    {book.publisher.length > 5 && (
                      <span className="text-sm text-gray-500">
                        +{book.publisher.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Subjects */}
              {book.subject && book.subject.length > 0 && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Subjects & Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.subject.slice(0, 8).map((subject, index) => (
                      <span
                        key={index}
                        className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                      >
                        {subject}
                      </span>
                    ))}
                    {book.subject.length > 8 && (
                      <span className="text-sm text-gray-500">
                        +{book.subject.length - 8} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* ISBN */}
              {book.isbn && book.isbn.length > 0 && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">ISBN</h3>
                  <p className="text-gray-700 font-mono text-sm">
                    {book.isbn[0]}
                  </p>
                </div>
              )}

              {/* eBook Availability */}
              {book.ebook_count_i && book.ebook_count_i > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">
                    📱 {book.ebook_count_i} digital version{book.ebook_count_i > 1 ? 's' : ''} available
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => onToggleFavorite(book)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    isFavorite
                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                  {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                
                <a
                  href={openLibraryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                >
                  <ExternalLink className="h-4 w-4" />
                  View on Open Library
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
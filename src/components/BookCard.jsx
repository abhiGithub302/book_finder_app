import React from 'react';
import { Heart, ExternalLink, Calendar, User, BookOpen } from 'lucide-react';
import { getCoverImageUrl, getBookUrl } from '../utils/api';
import { formatAuthors, formatPublishYear } from '../utils/helpers';

export function BookCard({ book, isFavorite, onToggleFavorite, onViewDetails }) {
  const coverUrl = book.cover_i ? getCoverImageUrl(book.cover_i, 'M') : null;
  const openLibraryUrl = getBookUrl(book.key);
  
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
      {/* Book Cover */}
      <div className="relative h-64 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="text-center text-gray-400">
            <BookOpen className="h-16 w-16 mx-auto mb-2" />
            <p className="text-sm">No cover available</p>
          </div>
        )}
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(book);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
            isFavorite 
              ? 'bg-red-100 text-red-600 hover:bg-red-200' 
              : 'bg-white/80 text-gray-400 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Book Information */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-gray-900 line-clamp-2 text-lg leading-tight">
            {book.title}
          </h3>
          <p className="text-gray-600 text-sm mt-1 flex items-center gap-1">
            <User className="h-3 w-3" />
            {formatAuthors(book.author_name)}
          </p>
        </div>

        {/* Publication Info */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatPublishYear(book.first_publish_year)}
          </span>
          {book.ebook_count_i && book.ebook_count_i > 0 && (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
              eBook
            </span>
          )}
        </div>

        {/* Subjects */}
        {book.subject && book.subject.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {book.subject.slice(0, 3).map((subject, index) => (
              <span
                key={index}
                className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full"
              >
                {subject}
              </span>
            ))}
            {book.subject.length > 3 && (
              <span className="text-xs text-gray-500">
                +{book.subject.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onViewDetails(book)}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
          >
            View Details
          </button>
          <a
            href={openLibraryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
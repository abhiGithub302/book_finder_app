import React from 'react';
import { Heart, BookOpen, Trash2 } from 'lucide-react';
import { getCoverImageUrl } from '../utils/api';

export function FavoritesList({ favorites, onRemoveFavorite, onViewDetails }) {
  if (favorites.length === 0) {
    return (
      <div className="text-center py-16">
        <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-gray-900 mb-2">No Favorite Books Yet</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Start exploring books and add them to your favorites to build your personal reading collection.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">My Favorite Books</h2>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
          {favorites.length} book{favorites.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites.map((favorite) => {
          const coverUrl = favorite.cover_i ? getCoverImageUrl(favorite.cover_i, 'S') : null;
          
          return (
            <div
              key={favorite.key}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 border border-gray-100 overflow-hidden group"
            >
              <div className="flex p-4 gap-4">
                {/* Small Cover */}
                <div className="flex-shrink-0 w-16 h-20 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
                  {coverUrl ? (
                    <img
                      src={coverUrl}
                      alt={`Cover of ${favorite.title}`}
                      className="max-h-full max-w-full object-contain rounded"
                    />
                  ) : (
                    <BookOpen className="h-6 w-6 text-gray-400" />
                  )}
                </div>

                {/* Book Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate" title={favorite.title}>
                    {favorite.title}
                  </h3>
                  <p className="text-sm text-gray-600 truncate" title={favorite.author}>
                    {favorite.author}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Added {new Date(favorite.addedAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex-shrink-0 flex flex-col gap-2">
                  <button
                    onClick={() => onViewDetails(favorite)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                    title="View details"
                  >
                    <BookOpen className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onRemoveFavorite(favorite.key)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    title="Remove from favorites"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
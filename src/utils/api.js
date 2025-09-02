const BASE_URL = 'https://openlibrary.org';
const ITEMS_PER_PAGE = 20;

export async function searchBooks(filters, page = 1) {
  const params = new URLSearchParams();
  
  // Build search query
  const searchTerms = [];
  
  if (filters.title.trim()) {
    searchTerms.push(`title:${filters.title.trim()}`);
  }
  
  if (filters.author.trim()) {
    searchTerms.push(`author:${filters.author.trim()}`);
  }
  
  if (filters.subject.trim()) {
    searchTerms.push(`subject:${filters.subject.trim()}`);
  }
  
  if (searchTerms.length === 0) {
    throw new Error('Please provide at least one search term');
  }
  
  params.append('q', searchTerms.join(' AND '));
  
  // Add filters
  if (filters.yearFrom && filters.yearTo) {
    params.append('first_publish_year', `[${filters.yearFrom} TO ${filters.yearTo}]`);
  } else if (filters.yearFrom) {
    params.append('first_publish_year', `[${filters.yearFrom} TO *]`);
  } else if (filters.yearTo) {
    params.append('first_publish_year', `[* TO ${filters.yearTo}]`);
  }
  
  if (filters.language) {
    params.append('language', filters.language);
  }
  
  if (filters.hasEbook) {
    params.append('has_fulltext', 'true');
  }
  
  // Pagination
  const offset = (page - 1) * ITEMS_PER_PAGE;
  params.append('limit', ITEMS_PER_PAGE.toString());
  params.append('offset', offset.toString());
  
  // Fields to return
  const fields = [
    'key', 'title', 'author_name', 'first_publish_year', 'isbn', 
    'cover_i', 'subject', 'language', 'publisher', 'publish_date',
    'number_of_pages_median', 'ratings_average', 'ratings_count',
    'ebook_count_i'
  ].join(',');
  params.append('fields', fields);
  
  const url = `${BASE_URL}/search.json?${params.toString()}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Search failed: ${response.statusText}`);
  }
  
  return response.json();
}

export function getCoverImageUrl(coverId, size = 'M') {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

export function getBookUrl(bookKey) {
  return `https://openlibrary.org${bookKey}`;
}
export function formatAuthors(authors) {
  if (!authors || authors.length === 0) return 'Unknown Author';
  if (authors.length === 1) return authors[0];
  if (authors.length === 2) return `${authors[0]} and ${authors[1]}`;
  return `${authors[0]} and ${authors.length - 1} others`;
}

export function formatPublishYear(year) {
  return year ? year.toString() : 'Unknown Year';
}

export function formatSubjects(subjects, limit = 3) {
  if (!subjects || subjects.length === 0) return '';
  const filtered = subjects.slice(0, limit);
  return filtered.join(', ');
}

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
}
import { words } from './wordsList';

export const getRandomWords = (count = 10) => {
  const shuffled = [...words].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const searchWords = (query, limit = 10) => {
  if (!query || query.length < 2) return [];
  const lowerQuery = query.toLowerCase();
  return words
    .filter(word => word.toLowerCase().startsWith(lowerQuery))
    .slice(0, limit);
};

export const getWordsByPrefix = (prefix, limit = 10) => {
  if (!prefix) return words.slice(0, limit);
  const lowerPrefix = prefix.toLowerCase();
  return words
    .filter(word => word.toLowerCase().startsWith(lowerPrefix))
    .slice(0, limit);
};

export const LANGUAGES = [
  { id: 'en', name: 'English' },
  { id: 'es', name: 'Spanish' },
  { id: 'fr', name: 'French' },
  { id: 'de', name: 'German' },
  { id: 'it', name: 'Italian' },
  { id: 'pt', name: 'Portuguese' },
  { id: 'zh', name: 'Chinese' },
  { id: 'ja', name: 'Japanese' },
  { id: 'ko', name: 'Korean' },
  { id: 'ru', name: 'Russian' },
];

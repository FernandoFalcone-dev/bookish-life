import type { Book } from '../types';

const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

export const searchBooks = async (query: string, startIndex: number = 0): Promise<{ items: Book[], totalItems: number }> => {
  if (!query) return { items: [], totalItems: 0 };
  try {
    const response = await fetch(`${BASE_URL}?q=${encodeURIComponent(query)}&maxResults=20&startIndex=${startIndex}`);
    if (!response.ok) {
      throw new Error('Failed to fetch books');
    }
    const data = await response.json();
    return { items: data.items || [], totalItems: data.totalItems || 0 };
  } catch (error) {
    console.error('Error searching books:', error);
    return { items: [], totalItems: 0 };
  }
};

export const getBookDetails = async (id: string): Promise<Book | null> => {
  try {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch book details');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching book details:', error);
    return null;
  }
};

import type { LoaderFunctionArgs } from 'react-router';
import { getBookDetails } from '../services/api';

export async function bookLoader({ params }: LoaderFunctionArgs) {
  const { bookId } = params;
  if (!bookId) throw new Error("Book ID is required");
  const book = await getBookDetails(bookId);
  return book;
}

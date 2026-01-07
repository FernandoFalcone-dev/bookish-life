import type { LoaderFunctionArgs } from 'react-router';
import { searchBooks } from '../services/api';

export async function homeLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") || "react programming";
  const startIndex = parseInt(url.searchParams.get("startIndex") || "0", 10);
  const { items, totalItems } = await searchBooks(query, startIndex);
  return { books: items, totalItems, query, startIndex };
}

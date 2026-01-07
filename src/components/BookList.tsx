import { Link, useSearchParams } from 'react-router';
import { ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import BookCard from './BookCard';
import type { Book } from '../types';

interface BookListProps {
  books: Book[];
  loading: boolean;
  totalItems: number;
  startIndex: number;
  query: string;
}

function BookList({ books, loading, totalItems, startIndex, query }: BookListProps) {
  const [, setSearchParams] = useSearchParams();

  const handlePrev = () => {
    if (startIndex >= 20) {
      const newIndex = startIndex - 20;
      setSearchParams(prev => {
        prev.set("startIndex", newIndex.toString());
        prev.set("q", query); // Ensure query persists
        return prev;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (startIndex + 20 < totalItems) {
      const newIndex = startIndex + 20;
      setSearchParams(prev => {
        prev.set("startIndex", newIndex.toString());
        prev.set("q", query); // Ensure query persists
        return prev;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-blue-600 mb-4"></div>
        <p className="text-slate-500 font-medium">Searching for books...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-20">
        <SearchX className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-slate-800 mb-2">No books found</h3>
        <p className="text-slate-500">Try adjusting your search terms or check for typos.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {books.map((book) => (
          <Link 
            key={book.id} 
            to={`/book/${book.id}?q=${query}&startIndex=${startIndex}`}
            className="block h-full"
          >
            <BookCard 
              book={book} 
              onClick={() => {}}
            />
          </Link>
        ))}
      </div>
      
      <div className="flex justify-center items-center gap-6 mt-16">
        <button
          onClick={handlePrev}
          disabled={startIndex === 0}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            startIndex === 0
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-500 hover:text-blue-600 hover:shadow-md'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>
        <span className="text-slate-500 font-medium bg-slate-100 px-4 py-2 rounded-lg">
          Page {Math.floor(startIndex / 20) + 1} of {Math.ceil(totalItems / 20)}
        </span>
        <button
          onClick={handleNext}
          disabled={startIndex + 20 >= totalItems}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            startIndex + 20 >= totalItems
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-500 hover:text-blue-600 hover:shadow-md'
          }`}
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </>
  );
};

export default BookList;

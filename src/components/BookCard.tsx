import React from 'react';
import type { Book } from '../types';
import { useCart } from '../context';

interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  const { addToCart } = useCart();
  const { volumeInfo, saleInfo } = book;
  
  const thumbnail = volumeInfo.imageLinks?.thumbnail || volumeInfo.imageLinks?.smallThumbnail || 'https://via.placeholder.com/128x192?text=No+Image';
  const price = saleInfo?.listPrice?.amount;
  const currency = saleInfo?.listPrice?.currencyCode;

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-slate-100 hover:-translate-y-1">
      <div 
        onClick={() => onClick(book)} 
        className="cursor-pointer relative h-64 overflow-hidden bg-slate-50 flex justify-center items-center p-4"
      >
        <img 
          src={thumbnail} 
          alt={volumeInfo.title} 
          className="h-full w-auto object-contain shadow-md group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <div 
          onClick={() => onClick(book)} 
          className="cursor-pointer mb-2"
        >
          <h3 className="font-bold text-lg text-slate-800 leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors" title={volumeInfo.title}>
            {volumeInfo.title}
          </h3>
        </div>
        <p className="text-slate-500 text-sm mb-4 line-clamp-1 font-medium">
          {volumeInfo.authors?.join(', ') || 'Unknown Author'}
        </p>
        <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-100">
          <span className="font-bold text-lg text-slate-900">
            {price ? (
              <span className="text-emerald-600">{price} {currency}</span>
            ) : (
              <span className="text-slate-400 text-sm uppercase tracking-wide">Not for sale</span>
            )}
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(book);
            }}
            disabled={!price}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
              price 
                ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-200 active:scale-95' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {price ? 'Add to Cart' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;

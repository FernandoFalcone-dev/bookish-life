import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { useCart } from '../context';
import { X } from 'lucide-react';
import { bookLoader } from '../pages/bookLoader';

const BookDetailsModal: React.FC = () => {
  const book = useLoaderData() as Awaited<ReturnType<typeof bookLoader>>;
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const onClose = () => {
    navigate(-1);
  };

  if (!book) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm transition-opacity" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 z-10 bg-white/80 backdrop-blur rounded-full p-2 transition-colors hover:bg-slate-100"
        >
          <X className="h-6 w-6" />
        </button>

        {book ? (
          <>
            <div className="md:w-1/3 bg-slate-50 p-8 flex justify-center items-start border-r border-slate-100">
              <img 
                src={book.volumeInfo.imageLinks?.thumbnail || book.volumeInfo.imageLinks?.smallThumbnail || 'https://via.placeholder.com/300x450?text=No+Image'} 
                alt={book.volumeInfo.title} 
                className="shadow-xl rounded-lg max-w-full object-contain sticky top-8 transform hover:scale-105 transition-transform duration-500" 
              />
            </div>
            
            <div className="md:w-2/3 p-8 md:p-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 leading-tight">{book.volumeInfo.title}</h2>
              <p className="text-xl text-slate-500 mb-6 font-medium">{book.volumeInfo.authors?.join(', ')}</p>
              
              <div className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-slate-100">
                <span className="text-3xl font-bold text-slate-900">
                  {book.saleInfo?.listPrice?.amount 
                    ? <span className="text-emerald-600">{book.saleInfo.listPrice.amount} {book.saleInfo.listPrice.currencyCode}</span>
                    : <span className="text-slate-400 text-lg uppercase tracking-wider">Not for sale</span>}
                </span>
                <button
                  onClick={() => {
                    addToCart(book);
                    onClose();
                  }}
                  disabled={!book.saleInfo?.listPrice?.amount}
                  className={`px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg ${
                    book.saleInfo?.listPrice?.amount 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-200 active:scale-95' 
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  Add to Cart
                </button>
              </div>
              <div className="prose prose-slate max-w-none mb-8 text-slate-600 leading-relaxed">
                <h3 className="text-lg font-bold text-slate-900 mb-3">Description</h3>
                <div dangerouslySetInnerHTML={{ __html: book.volumeInfo.description || 'No description available.' }} />
              </div>

              <div className="grid grid-cols-2 gap-6 text-sm text-slate-500 border-t border-slate-100 pt-8">
                <div>
                  <span className="font-bold text-slate-700 block mb-1">Publisher</span> 
                  {book.volumeInfo.publisher || 'N/A'}
                </div>
                <div>
                  <span className="font-bold text-slate-700 block mb-1">Published Date</span> 
                  {book.volumeInfo.publishedDate || 'N/A'}
                </div>
                <div>
                  <span className="font-bold text-slate-700 block mb-1">Pages</span> 
                  {book.volumeInfo.pageCount || 'N/A'}
                </div>
                <div>
                  <span className="font-bold text-slate-700 block mb-1">Categories</span> 
                  {book.volumeInfo.categories?.join(', ') || 'N/A'}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="p-12 text-center w-full text-slate-500">Book not found</div>
        )}
      </div>
    </div>
  );
};

export default BookDetailsModal;

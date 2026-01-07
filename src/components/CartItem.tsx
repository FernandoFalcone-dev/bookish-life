import React from 'react';
import type { CartItem as CartItemType } from '../types';
import { useCart } from '../context';
import { Minus, Plus, Trash2 } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();
  const { volumeInfo, saleInfo, id, quantity } = item;
  
  const thumbnail = volumeInfo.imageLinks?.smallThumbnail || 'https://via.placeholder.com/128x192?text=No+Image';
  const price = saleInfo?.listPrice?.amount || 0;
  const currency = saleInfo?.listPrice?.currencyCode;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <img 
        src={thumbnail} 
        alt={volumeInfo.title} 
        className="w-24 h-36 object-cover rounded-lg shadow-sm"
      />
      <div className="flex-grow text-center sm:text-left">
        <h3 className="font-bold text-xl text-slate-800 mb-1">{volumeInfo.title}</h3>
        <p className="text-slate-500 text-sm mb-2">{volumeInfo.authors?.join(', ')}</p>
        <p className="font-bold text-emerald-600 text-lg">
          {price} {currency}
        </p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
          <button 
            onClick={() => updateQuantity(id, quantity - 1)}
            className="px-4 py-2 hover:bg-slate-50 text-slate-600 transition-colors disabled:opacity-50"
            disabled={quantity <= 1}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-4 py-2 font-bold text-slate-800 bg-slate-50 min-w-[3rem] text-center">{quantity}</span>
          <button 
            onClick={() => updateQuantity(id, quantity + 1)}
            className="px-4 py-2 hover:bg-slate-50 text-slate-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <button 
          onClick={() => removeFromCart(id)}
          className="text-slate-400 hover:text-red-500 p-2 transition-colors rounded-full hover:bg-red-50"
          title="Remove"
        >
          <Trash2 className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;

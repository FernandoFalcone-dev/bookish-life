import React from 'react';
import { Link } from 'react-router';
import { useCart } from '../context';
import { BookOpen, ShoppingCart } from 'lucide-react';

const Header: React.FC = () => {
  const { totalItems } = useCart();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2 group">
          <BookOpen className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Bookish Life
          </span>
        </Link>
        <nav>
          <Link to="/cart" className="relative p-3 hover:bg-gray-100 rounded-full transition-all duration-300 group block">
            <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm transform scale-100 transition-transform">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

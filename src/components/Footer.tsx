import React from 'react';
import { BookOpen } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-2">
              <BookOpen className="w-6 h-6 text-blue-500" />
              Bookish Life
            </h3>
            <p className="text-slate-400 text-sm max-w-xs">
              Discover your next adventure with our curated collection of books.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">About Us</a>
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">Contact</a>
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Bookish Life. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

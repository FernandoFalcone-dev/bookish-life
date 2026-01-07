import { useLoaderData, useNavigation, Form, Outlet } from 'react-router';
import { Search } from 'lucide-react';
import { homeLoader } from './homeLoader';
import BookList from '../components/BookList';

function Home() {
  const { books, totalItems, query, startIndex } = useLoaderData() as Awaited<ReturnType<typeof homeLoader>>;
  const navigation = useNavigation();

  const loading = navigation.state === "loading" && navigation.location.pathname === "/";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-white to-slate-50 py-16 sm:py-24 border-b border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 tracking-tight">
            Find Your Next <span className="text-blue-600">Great Read</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Explore millions of books from the Google Books library. Search, discover, and build your personal collection.
          </p>
          <Form method="get" className="flex flex-col sm:flex-row justify-center gap-3 max-w-2xl mx-auto relative">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Search by title, author, or ISBN..."
                className="w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg transition-all"
              />
              {/* Reset startIndex on new search */}
              <input type="hidden" name="startIndex" value="0" />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all shadow-lg hover:shadow-blue-500/30 active:scale-95"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </Form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <BookList 
          books={books}
          loading={loading}
          totalItems={totalItems}
          startIndex={startIndex}
          query={query}
        />

        <Outlet />
      </div>
    </div>
  );
};

export default Home;

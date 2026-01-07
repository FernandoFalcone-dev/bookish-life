import { Outlet } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import { CartProvider, ToastProvider } from './context';

function App() {
  return (
    <CartProvider>
      <ToastProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-100 selection:text-blue-900">
          <Header />
          <main className="flex-grow w-full">
            <Outlet />
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </CartProvider>
  );
}

export default App;

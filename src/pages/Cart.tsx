import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useCart, useToast } from '../context';
import CartItem from '../components/CartItem';
import { ShoppingCart } from 'lucide-react';

const Cart: React.FC = () => {
  const { cart, clearCart, totalPrice } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleCheckout = () => {
    showToast('Transaction successful! Thank you for your purchase.', 'success');
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <ShoppingCart className="w-24 h-24 text-slate-200 mx-auto mb-6" />
        <h2 className="text-3xl font-bold mb-4 text-slate-800">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 text-lg">Looks like you haven't added any books yet.</p>
        <Link to="/" className="inline-block px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 hover:-translate-y-1">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-10 text-slate-900">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3 space-y-6">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <div className="flex justify-end mt-6">
            <button 
              onClick={clearCart}
              className="text-red-500 hover:text-red-700 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>
        
        <div className="lg:w-1/3">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 sticky top-28">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium">{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="border-t border-slate-100 pt-4 flex justify-between font-bold text-xl text-slate-900">
                <span>Total</span>
                <span>{totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200 hover:-translate-y-1 active:scale-95"
            >
              Proceed to Checkout
            </button>
            <p className="text-center text-xs text-slate-400 mt-4">
              Secure checkout powered by Stripe (Mock)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

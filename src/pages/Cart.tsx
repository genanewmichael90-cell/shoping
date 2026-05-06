import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-crete-sand pb-24">
        <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <ShoppingBag size={40} className="text-slate-200" />
        </div>
        <h2 className="serif text-2xl font-bold text-slate-800 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 text-center mb-8 max-w-[250px]">
          Looks like you haven't added any Cretan treasures to your cart yet.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="w-full bg-crete-blue text-white font-bold py-4 rounded-2xl shadow-lg shadow-crete-blue/20 uppercase tracking-widest text-xs"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-crete-sand pb-32">
      <header className="px-4 py-6 flex items-center gap-4 bg-white border-b border-slate-100 sticky top-0 z-40">
        <button onClick={() => navigate(-1)} className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600">
          <ArrowLeft size={20} />
        </button>
        <h1 className="serif text-2xl font-bold text-slate-900">Your Basket</h1>
        <span className="ml-auto bg-crete-blue/10 text-crete-blue px-3 py-1 rounded-full text-[10px] font-bold uppercase">
          {totalItems} items
        </span>
      </header>

      <main className="p-4 flex flex-col gap-4">
        {cart.map((item) => (
          <motion.div 
            key={item.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[24px] p-3 shadow-sm border border-slate-50 flex gap-4"
          >
            <div className="h-24 w-24 rounded-2xl overflow-hidden shadow-sm">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
            </div>
            
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-slate-900 text-sm leading-tight max-w-[120px]">
                    {item.name}
                  </h3>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <p className="text-crete-olive text-[10px] uppercase font-bold tracking-wider mt-1">
                  {item.category}
                </p>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <span className="font-bold text-crete-blue">€{(item.price * item.quantity).toFixed(2)}</span>
                
                <div className="flex items-center gap-3 bg-slate-50 px-2 py-1 rounded-xl">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="h-6 w-6 flex items-center justify-center text-slate-500"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="h-6 w-6 flex items-center justify-center text-slate-500"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </main>

      <div className="fixed bottom-16 left-0 right-0 p-4 bg-white border-t border-slate-100 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] md:static md:shadow-none md:bg-transparent md:border-none">
        <div className="flex flex-col gap-4 bg-slate-900 text-white rounded-[32px] p-6">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-sm">Subtotal</span>
            <span className="font-medium">€{totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-sm">Delivery</span>
            <span className="font-medium">€5.00</span>
          </div>
          <div className="h-[1px] bg-slate-800 my-1"></div>
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-bold text-crete-blue">€{(totalPrice + 5).toFixed(2)}</span>
          </div>
          
          <button className="w-full bg-crete-blue text-white font-bold py-4 rounded-2xl shadow-lg shadow-crete-blue/20 uppercase tracking-[0.2em] text-xs mt-2 transition-transform active:scale-95">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

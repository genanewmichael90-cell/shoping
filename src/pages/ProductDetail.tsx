import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Heart, Star, ShoppingBag, Plus, Minus, ShieldCheck, Truck } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-crete-sand pb-32">
      {/* Hero Image Section */}
      <div className="relative h-[450px] w-full">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
          <button 
            onClick={() => navigate(-1)} 
            className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-md text-white border border-white/30"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className={`h-10 w-10 flex items-center justify-center rounded-xl backdrop-blur-md border border-white/30 ${isFavorite ? 'bg-crete-orange text-white' : 'bg-white/20 text-white'}`}
          >
            <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative -mt-12 bg-white rounded-t-[48px] p-8 shadow-2xl min-h-[500px]">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-crete-olive text-[10px] uppercase font-bold tracking-[0.2em]">
            <span>{product.category}</span>
            <span className="h-1 w-1 bg-slate-300 rounded-full mx-1"></span>
            <span className="text-slate-400">Premium Quality</span>
          </div>
          <h1 className="serif text-3xl font-bold text-slate-900 mt-2">{product.name}</h1>
          
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-crete-blue">€{product.price.toFixed(2)}</span>
              <div className="bg-crete-sky/10 px-2 py-1 rounded-lg text-crete-blue text-[10px] font-bold">15% OFF</div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-bold text-slate-800">{product.rating}</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">({product.reviews} Reviews)</span>
            </div>
          </div>
        </div>

        <div className="h-[1px] bg-slate-100 my-8"></div>

        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-slate-900">About the Product</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            {product.description} This exquisite product captures the very essence of Crete. 
            Meticulously sourced from local producers who follow age-old traditions to provide 
            you with an authentic Mediterranean experience. Perfect for gifting or treating yourself 
            to a piece of island life.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="flex items-center gap-3 bg-crete-sand/50 p-4 rounded-3xl">
            <Truck size={20} className="text-crete-blue" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Delivery</span>
              <span className="text-xs font-bold text-slate-700">2-4 Days</span>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-crete-sand/50 p-4 rounded-3xl">
            <ShieldCheck size={20} className="text-crete-blue" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quality</span>
              <span className="text-xs font-bold text-slate-700">Certified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white flex items-center gap-4 border-t border-slate-100 z-50">
        <div className="flex items-center gap-4 bg-slate-50 px-3 py-3 rounded-2xl">
          <button 
            onClick={() => setQuantity(q => Math.max(1, q - 1))}
            className="h-8 w-8 flex items-center justify-center text-slate-500 bg-white rounded-lg shadow-sm"
          >
            <Minus size={16} />
          </button>
          <span className="font-bold text-lg min-w-[20px] text-center">{quantity}</span>
          <button 
            onClick={() => setQuantity(q => q + 1)}
            className="h-8 w-8 flex items-center justify-center text-slate-500 bg-white rounded-lg shadow-sm"
          >
            <Plus size={16} />
          </button>
        </div>
        
        <button 
          onClick={() => {
            for(let i=0; i<quantity; i++) addToCart(product);
            navigate('/cart');
          }}
          className="flex-1 bg-crete-blue text-white h-[60px] rounded-2xl flex items-center justify-center gap-3 font-bold uppercase tracking-[0.2em] text-xs shadow-xl shadow-crete-blue/20 transition-transform active:scale-95"
        >
          <ShoppingBag size={20} />
          Add to Basket
        </button>
      </div>
    </div>
  );
}

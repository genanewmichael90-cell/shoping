import React from 'react';
import { Star, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[24px] p-2 border border-slate-100 shadow-sm flex flex-col h-full"
    >
      <Link to={`/product/${product.id}`} className="relative h-44 overflow-hidden rounded-[20px]">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          <span className="text-[10px] font-bold text-slate-800">{product.rating}</span>
        </div>
      </Link>
      
      <div className="flex flex-col flex-1 p-2">
        <span className="text-[10px] uppercase tracking-wider font-bold text-crete-olive mt-1">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-sm text-slate-900 mt-1 line-clamp-2 leading-tight h-10">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="font-bold text-lg text-crete-blue">
            €{product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => addToCart(product)}
            className="h-9 w-9 bg-crete-blue text-white rounded-xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95 shadow-md shadow-crete-blue/20"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

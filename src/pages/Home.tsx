import { useState } from 'react';
import Header from '../components/Header';
import CategoryScroll from '../components/CategoryScroll';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { CategoryType } from '../types';
import { Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import DownloadBanner from '../components/DownloadBanner';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProducts = PRODUCTS.filter(p => p.isFeatured);

  return (
    <div className="pb-24">
      <Header />
      
      <main className="flex flex-col gap-6">
        {/* Search Bar */}
        <section className="px-4">
          <div className="relative flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Find local treasures..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-10 pr-4 bg-white border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-crete-blue/20 shadow-sm"
              />
            </div>
            <button className="h-12 w-12 flex items-center justify-center rounded-2xl bg-white border border-slate-100 shadow-sm text-slate-600">
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </section>

        {/* Hero Section / Banner */}
        <section className="px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative h-44 rounded-[32px] overflow-hidden bg-crete-blue shadow-xl shadow-crete-blue/20"
          >
            <img 
              src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1000" 
              alt="Mediterranean" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
            />
            <div className="absolute inset-0 p-6 flex flex-col justify-center">
              <span className="text-crete-sky font-bold text-[10px] uppercase tracking-[0.2em] mb-1">Authentic Experience</span>
              <h2 className="serif text-white text-3xl font-bold leading-tight max-w-[200px]">
                Taste the Heart of Crete
              </h2>
              <button className="mt-4 bg-white text-crete-blue font-bold text-[10px] uppercase tracking-wider px-4 py-2 rounded-full w-fit shadow-lg transition-transform hover:scale-105 active:scale-95">
                Explore local shops
              </button>
            </div>
          </motion.div>
        </section>

        {/* Categories */}
        <section>
          <div className="px-4 mb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Categories</h3>
            <button className="text-crete-blue text-xs font-bold uppercase tracking-wider">See all</button>
          </div>
          <CategoryScroll 
            selectedCategory={selectedCategory} 
            onSelect={setSelectedCategory} 
          />
        </section>

        {/* Products Grid */}
        <section className="px-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900">
              {selectedCategory === 'All' ? 'Popular Products' : `${selectedCategory} Specials`}
            </h3>
            <span className="text-slate-400 text-xs font-medium">{filteredProducts.length} items</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-2 py-12 text-center flex flex-col items-center gap-3">
                <Search size={48} className="text-slate-200" />
                <p className="text-slate-400 font-medium">No products found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Download App Banner */}
        <DownloadBanner />
      </main>
    </div>
  );
}

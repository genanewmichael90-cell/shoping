import Header from '../components/Header';
import { CATEGORIES, PRODUCTS } from '../constants';
import { ChevronRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import DownloadBanner from '../components/DownloadBanner';

export default function Categories() {
  return (
    <div className="pb-24 min-h-screen bg-crete-sand">
      <Header />
      
      <main className="flex flex-col gap-6 py-4">
        <section className="px-4">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search categories..." 
              className="w-full h-12 pl-10 pr-4 bg-white border border-slate-100 rounded-2xl text-sm shadow-sm"
            />
          </div>
          
          <div className="flex flex-col gap-3">
            {CATEGORIES.map((cat) => {
              const Icon = (Icons as any)[cat.icon] || Icons.HelpCircle;
              const productCount = PRODUCTS.filter(p => p.category === cat.id).length;
              
              return (
                <div key={cat.id} className="bg-white rounded-[24px] p-4 border border-slate-50 shadow-sm flex items-center justify-between group h-20 transition-all hover:bg-crete-blue/5">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-crete-sand flex items-center justify-center text-crete-blue">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{cat.name}</h3>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{productCount} Products</p>
                    </div>
                  </div>
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-300 group-hover:bg-crete-blue group-hover:text-white transition-colors">
                    <ChevronRight size={20} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="px-4">
          <h3 className="serif text-xl font-bold text-slate-900 mb-4 px-1">Curated Collections</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-48 rounded-[32px] overflow-hidden group shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1541093317350-d44697960fc5?auto=format&fit=crop&q=80&w=600" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt="Summer Essentials"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                <h4 className="text-white font-bold text-sm">Beach Vibe 2024</h4>
                <p className="text-white/60 text-[10px] uppercase font-bold tracking-widest">34 Items</p>
              </div>
            </div>
            <div className="relative h-48 rounded-[32px] overflow-hidden group shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&q=80&w=600" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt="Traditional Food"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                <h4 className="text-white font-bold text-sm">Authentic Tastes</h4>
                <p className="text-white/60 text-[10px] uppercase font-bold tracking-widest">18 Items</p>
              </div>
            </div>
          </div>
        </section>

        <DownloadBanner />
      </main>
    </div>
  );
}

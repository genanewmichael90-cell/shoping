import * as Icons from 'lucide-react';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';
import { CategoryType } from '../types';

interface CategoryScrollProps {
  selectedCategory: CategoryType | 'All';
  onSelect: (category: CategoryType | 'All') => void;
}

export default function CategoryScroll({ selectedCategory, onSelect }: CategoryScrollProps) {
  return (
    <div className="flex gap-4 overflow-x-auto px-4 py-2 hide-scrollbar">
      <button
        onClick={() => onSelect('All')}
        className={cn(
          "flex flex-col items-center gap-2 min-w-[70px] transition-all",
          selectedCategory === 'All' ? "text-crete-blue" : "text-slate-400 opacity-60"
        )}
      >
        <div className={cn(
          "h-14 w-14 rounded-2xl flex items-center justify-center transition-all border",
          selectedCategory === 'All' 
            ? "bg-crete-blue border-crete-blue shadow-lg shadow-crete-blue/20" 
            : "bg-white border-slate-100"
        )}>
          <Icons.LayoutGrid size={24} className={selectedCategory === 'All' ? "text-white" : "text-slate-500"} />
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider">All</span>
      </button>

      {CATEGORIES.map((cat) => {
        const Icon = (Icons as any)[cat.icon] || Icons.HelpCircle;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={cn(
              "flex flex-col items-center gap-2 min-w-[70px] transition-all",
              selectedCategory === cat.id ? "text-crete-blue" : "text-slate-400 opacity-60"
            )}
          >
            <div className={cn(
              "h-14 w-14 rounded-2xl flex items-center justify-center transition-all border",
              selectedCategory === cat.id 
                ? "bg-crete-blue border-crete-blue shadow-lg shadow-crete-blue/20" 
                : "bg-white border-slate-100"
            )}>
              <Icon size={24} className={selectedCategory === cat.id ? "text-white" : "text-slate-500"} />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider">{cat.name.split(' ')[0]}</span>
          </button>
        );
      })}
    </div>
  );
}

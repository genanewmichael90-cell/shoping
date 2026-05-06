import { MapPin, Bell } from 'lucide-react';

export default function Header() {
  return (
    <header className="px-4 py-4 md:px-8 bg-crete-sand flex items-center justify-between sticky top-0 z-40 backdrop-blur-sm bg-crete-sand/80">
      <div className="flex flex-col">
        <div className="flex items-center gap-1 text-slate-500">
          <MapPin size={14} className="text-crete-blue" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">Chania, Crete</span>
        </div>
        <h1 className="serif text-2xl font-bold text-slate-900 leading-tight">CreteShop</h1>
      </div>
      
      <div className="flex items-center gap-3">
        <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-slate-100 shadow-sm relative">
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-crete-orange rounded-full border-2 border-white"></span>
        </button>
        <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" 
            alt="User" 
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}

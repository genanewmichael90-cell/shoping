import { Settings, CreditCard, Package, Heart, LogOut, ChevronRight, HelpCircle, Share2, Download } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

export default function Profile() {
  const { canInstall, install } = usePWA();
  const menuItems = [
    { icon: Package, label: 'My Orders', color: 'text-blue-500' },
    { icon: Heart, label: 'Wishlist', color: 'text-pink-500' },
    { icon: CreditCard, label: 'Payment Methods', color: 'text-emerald-500' },
    { icon: Share2, label: 'Invite Friends', color: 'text-purple-500' },
    { icon: HelpCircle, label: 'Support Center', color: 'text-slate-500' },
    { icon: Settings, label: 'Account Settings', color: 'text-slate-500' },
  ];

  return (
    <div className="pb-24 min-h-screen bg-crete-sand">
      {/* ... header remains same ... */}
      <header className="px-6 pt-12 pb-8 bg-white rounded-b-[48px] shadow-sm flex flex-col items-center">
        <div className="relative">
          <div className="h-28 w-28 rounded-full border-4 border-crete-sand overflow-hidden shadow-xl mb-4">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300" 
              alt="Profile" 
              className="h-full w-full object-cover"
            />
          </div>
          <button className="absolute bottom-6 right-0 h-8 w-8 bg-crete-blue text-white rounded-full flex items-center justify-center border-2 border-white">
            <Settings size={14} />
          </button>
        </div>
        
        <h2 className="serif text-2xl font-bold text-slate-900">Manolis Papadakis</h2>
        <p className="text-slate-400 font-medium text-sm">Chania, Crete • Joined May 2024</p>
        
        <div className="flex gap-4 mt-6 w-full px-4">
          <div className="flex-1 bg-crete-sand/50 p-4 rounded-3xl flex flex-col items-center gap-1">
            <span className="font-bold text-crete-blue">€450</span>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total spent</span>
          </div>
          <div className="flex-1 bg-crete-sand/50 p-4 rounded-3xl flex flex-col items-center gap-1">
            <span className="font-bold text-crete-blue">12</span>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Orders</span>
          </div>
          <div className="flex-1 bg-crete-sand/50 p-4 rounded-3xl flex flex-col items-center gap-1">
            <span className="font-bold text-crete-blue">84</span>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Points</span>
          </div>
        </div>
      </header>

      <main className="px-4 py-8 flex flex-col gap-3">
        {canInstall && (
          <div className="px-2 mb-4">
            <button 
              onClick={install}
              className="w-full p-4 bg-crete-blue text-white rounded-[24px] flex items-center gap-4 shadow-lg shadow-crete-blue/20 transition-transform active:scale-95"
            >
              <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Download size={20} />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-bold text-sm">Download App</span>
                <span className="text-[10px] opacity-80 uppercase tracking-wider font-bold">Install to your phone</span>
              </div>
            </button>
          </div>
        )}

        <h3 className="font-bold text-slate-900 mb-2 px-2">Account Hub</h3>
        
        <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-50">
          {menuItems.map((item, idx) => (
            <button 
              key={idx} 
              className={`w-full p-5 flex items-center justify-between group ${idx !== menuItems.length - 1 ? 'border-b border-slate-50' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className={`h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <span className="font-semibold text-slate-700 text-sm">{item.label}</span>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:text-crete-blue group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>

        <button className="mt-4 w-full p-5 flex items-center justify-center gap-2 bg-red-50 text-red-500 font-bold rounded-[24px] transition-colors hover:bg-red-100">
          <LogOut size={20} />
          <span className="text-sm uppercase tracking-widest">Logout Account</span>
        </button>
      </main>
    </div>
  );
}

import { Home, Search, ShoppingBag, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';

export default function BottomNav() {
  const { totalItems } = useCart();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Explore', path: '/categories' },
    { icon: ShoppingBag, label: 'Cart', path: '/cart', badge: totalItems },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-2 flex justify-between items-center z-50 h-16 md:hidden">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-1 transition-colors relative',
              isActive ? 'text-crete-blue' : 'text-slate-400'
            )
          }
        >
          <item.icon size={22} />
          <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
          {item.badge !== undefined && item.badge > 0 && (
            <span className="absolute -top-1 -right-1 bg-crete-orange text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
              {item.badge}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

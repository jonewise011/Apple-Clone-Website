import { Link, useLocation } from 'react-router';
import { Store, Laptop, Smartphone, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function MobileNav() {
  const location = useLocation();
  const { totalItems } = useCart();

  const links = [
    { to: '/', icon: Store, label: 'Store' },
    { to: '/mac', icon: Laptop, label: 'Mac' },
    { to: '/iphone', icon: Smartphone, label: 'iPhone' },
    { to: '/bag', icon: ShoppingBag, label: 'Bag', badge: totalItems },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 md:hidden bg-white/90 backdrop-blur-xl border-t border-[#d2d2d7] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center px-2 py-2 pb-[max(8px,env(safe-area-inset-bottom))]">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          const Icon = link.icon;
          return (
            <Link
              key={link.label}
              to={link.to}
              className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-[#0066cc] scale-105'
                  : 'text-[#6e6e73] active:bg-[#f5f5f7] active:scale-95'
              }`}
            >
              <div className="relative">
                <Icon size={22} strokeWidth={isActive ? 2 : 1.5} />
                {link.badge && link.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#0066cc] text-white text-[9px] font-medium w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {link.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium mt-0.5">{link.label}</span>
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute -bottom-2 w-1 h-1 rounded-full bg-[#0066cc]"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

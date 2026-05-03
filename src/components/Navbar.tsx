import { Link, useLocation } from 'react-router';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Store', path: '/' },
  { label: 'Mac', path: '/mac' },
  { label: 'iPad', path: '#' },
  { label: 'iPhone', path: '/iphone' },
  { label: 'Watch', path: '#' },
  { label: 'Vision', path: '#' },
];

export default function Navbar() {
  const location = useLocation();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-[#d2d2d7] transition-all duration-300">
        <div className="flex items-center justify-between max-w-[980px] mx-auto px-4 h-12 w-full">
          <Link
            to="/"
            className="text-xl font-semibold text-[#1d1d1f] tracking-tight hover:opacity-80 transition-opacity"
          >
            Store
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`text-sm font-normal tracking-tight transition-colors duration-200 ${
                    isActive
                      ? 'text-[#6e6e73]'
                      : 'text-[#1d1d1f] hover:text-[#0066cc]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <button className="text-[#1d1d1f] hover:text-[#0066cc] transition-colors p-1">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link
              to="/bag"
              className="text-[#1d1d1f] hover:text-[#0066cc] transition-colors p-1 relative"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0066cc] text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              className="md:hidden text-[#1d1d1f] p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-12 left-0 w-full z-[99] bg-white/95 backdrop-blur-xl border-b border-[#d2d2d7] md:hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base font-normal py-2 border-b border-[#f5f5f7] ${
                    location.pathname === link.path
                      ? 'text-[#6e6e73]'
                      : 'text-[#1d1d1f]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

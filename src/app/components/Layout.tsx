import React from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';
import { useCart, CartProvider } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { cart } = useCart();
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const isDarkNav = location.pathname === '/'; // Example: dark nav on home hero, wait, let's keep it simple

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="sm:hidden p-2 -ml-2 text-gray-900">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/" className="hidden sm:block text-2xl font-['Playfair_Display'] font-medium tracking-widest text-black">
              LUMIÈRE
            </Link>
          </div>
          
          <Link to="/" className="sm:hidden text-xl font-['Playfair_Display'] font-medium tracking-widest text-black">
            LUMIÈRE
          </Link>

          <div className="hidden sm:flex items-center space-x-12">
            <Link to="/shop" className="text-sm font-['Inter'] tracking-[0.2em] uppercase text-gray-900 hover:text-black hover:underline underline-offset-4 transition-all">
              Collections
            </Link>
            <Link to="/shop?category=Watches" className="text-sm font-['Inter'] tracking-[0.2em] uppercase text-gray-500 hover:text-black hover:underline underline-offset-4 transition-all">
              Watches
            </Link>
            <Link to="/shop?category=Bags" className="text-sm font-['Inter'] tracking-[0.2em] uppercase text-gray-500 hover:text-black hover:underline underline-offset-4 transition-all">
              Bags
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <button className="text-gray-900 hover:text-gray-600 transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link to="/login" className="text-gray-900 hover:text-gray-600 transition-colors">
              <User size={20} strokeWidth={1.5} />
            </Link>
            <Link to="/cart" className="relative text-gray-900 hover:text-gray-600 transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cart.itemCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-['Inter'] font-medium">
                  {cart.itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden bg-white border-b border-gray-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col items-center">
              <Link to="/shop" onClick={() => setIsOpen(false)} className="text-sm font-['Inter'] tracking-[0.2em] uppercase text-gray-900">Collections</Link>
              <Link to="/shop?category=Watches" onClick={() => setIsOpen(false)} className="text-sm font-['Inter'] tracking-[0.2em] uppercase text-gray-500">Watches</Link>
              <Link to="/shop?category=Bags" onClick={() => setIsOpen(false)} className="text-sm font-['Inter'] tracking-[0.2em] uppercase text-gray-500">Bags</Link>
              <Link to="/shop?category=Jewelry" onClick={() => setIsOpen(false)} className="text-sm font-['Inter'] tracking-[0.2em] uppercase text-gray-500">Jewelry</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-['Playfair_Display'] font-medium tracking-widest mb-6">LUMIÈRE</h2>
            <p className="text-gray-400 font-['Inter'] text-sm leading-relaxed max-w-sm">
              Discover a curated selection of the finest luxury pieces from around the globe. Elevated aesthetics for the modern connoisseur.
            </p>
          </div>
          <div>
            <h3 className="font-['Inter'] tracking-[0.2em] text-xs uppercase mb-6">Discover</h3>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-gray-400 hover:text-white text-sm transition-colors">All Collections</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-white text-sm transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-white text-sm transition-colors">Exclusives</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-['Inter'] tracking-[0.2em] text-xs uppercase mb-6">Client Services</h3>
            <ul className="space-y-4">
              <li><button className="text-gray-400 hover:text-white text-sm transition-colors">Contact Us</button></li>
              <li><button className="text-gray-400 hover:text-white text-sm transition-colors">Shipping & Returns</button></li>
              <li><button className="text-gray-400 hover:text-white text-sm transition-colors">Care Guide</button></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-['Inter'] tracking-wider">
          <p>&copy; 2026 LUMIÈRE. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="hover:text-white transition-colors">TERMS</button>
            <button className="hover:text-white transition-colors">PRIVACY</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = () => {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-gray-900 font-['Inter'] selection:bg-black selection:text-white">
        <Navbar />
        <main className="flex-grow flex flex-col pt-20">
          <Outlet />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
};
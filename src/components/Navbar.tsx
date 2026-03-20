import { useState } from 'react';
import { Search, Menu, X, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'programs', label: 'Programs' },
    { id: 'get-involved', label: 'Get Involved' },
    { id: 'news', label: 'News' },
    { id: 'about', label: 'About' },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.04)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
        <button 
          onClick={() => handleNavClick('home')}
          className="text-2xl font-black text-emerald-900 dark:text-emerald-50 tracking-tighter font-headline z-50"
        >
          EmpowerNG
        </button>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-headline tracking-tight font-bold transition-colors ${
                currentPage === item.id
                  ? 'text-emerald-700 dark:text-emerald-400 border-b-2 border-emerald-600 pb-1'
                  : 'text-stone-600 dark:text-stone-400 hover:text-emerald-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="p-2 hover:bg-stone-100/50 dark:hover:bg-stone-800/50 rounded-lg transition-all">
            <Search className="w-5 h-5 text-on-surface-variant" />
          </button>
          <button 
            onClick={() => handleNavClick('get-involved')}
            className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-headline font-bold text-sm hover:scale-95 transition-all shadow-sm"
          >
            Donate Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2 z-50">
          <button className="p-2 hover:bg-stone-100/50 dark:hover:bg-stone-800/50 rounded-lg transition-all">
            <Search className="w-5 h-5 text-on-surface-variant" />
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-on-surface-variant hover:bg-stone-100/50 dark:hover:bg-stone-800/50 rounded-lg transition-all"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-20 left-0 w-full bg-white dark:bg-stone-900 shadow-xl border-t border-stone-100 dark:border-stone-800 md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left font-headline tracking-tight font-bold text-lg py-3 px-4 rounded-xl transition-colors ${
                    currentPage === item.id
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
                      : 'text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 mt-2 border-t border-stone-100 dark:border-stone-800">
                <button 
                  onClick={() => handleNavClick('get-involved')}
                  className="w-full bg-primary text-on-primary px-6 py-4 rounded-xl font-headline font-bold text-lg hover:bg-primary-dim transition-all shadow-sm mb-6"
                >
                  Donate Now
                </button>
                
                <div className="flex flex-col gap-3 text-sm text-stone-500 dark:text-stone-400 mb-6">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" /> info@empowerng.org
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" /> +234 800 EMPOWER
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Lagos, Nigeria
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <a href="#" className="p-2 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-600 dark:text-stone-400 hover:bg-primary hover:text-white transition-colors">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-600 dark:text-stone-400 hover:bg-primary hover:text-white transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-600 dark:text-stone-400 hover:bg-primary hover:text-white transition-colors">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-600 dark:text-stone-400 hover:bg-primary hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

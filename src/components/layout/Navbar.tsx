import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useExperience } from '../../context/ExperienceContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { presentationMode, setPresentationMode } = useExperience();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'About', path: '/about' },
    { name: 'Feedback', path: '/feedback' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          presentationMode 
            ? '-translate-y-full opacity-0' 
            : isScrolled
              ? 'bg-bg-section/80 backdrop-blur-md shadow-lg py-4'
              : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold tracking-widest text-text-highlight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            HIDDEN CULTURES
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm uppercase tracking-widest text-text-secondary hover:text-accent-glow transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            <div className="w-[1px] h-4 bg-white/10 mx-2"></div>
            
            <button 
              onClick={() => setPresentationMode(true)}
              className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-accent text-xs uppercase tracking-widest font-bold hover:bg-accent hover:text-bg-base transition-all group"
            >
              <Play size={14} className="fill-current group-hover:scale-110 transition-transform" />
              Demo
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-text-primary hover:text-accent focus:outline-none"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-bg-base/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button
                className="text-text-primary hover:text-accent p-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={32} />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center flex-1 gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-2xl uppercase tracking-widest text-text-highlight hover:text-accent-glow transition-colors"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {link.name}
                </Link>
              ))}
              <button 
                onClick={() => setPresentationMode(true)}
                className="flex items-center gap-4 mt-4 text-accent text-xl uppercase tracking-[0.2em] font-bold"
              >
                <Play size={24} className="fill-current" />
                Presentation
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

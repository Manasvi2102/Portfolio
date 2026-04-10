import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Services', to: 'services' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out flex justify-center mt-6 px-4`}
    >
      <div 
        className={`relative flex justify-between items-center w-full max-w-5xl px-6 py-4 transition-all duration-500 ${
          scrolled 
            ? 'glass rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.37)] border-slate-700/50 backdrop-blur-xl bg-slate-900/70' 
            : 'bg-transparent'
        }`}
      >


        <div className="text-2xl font-black text-white cursor-pointer tracking-tighter flex items-center gap-1 z-10">
          <Link to="home" smooth duration={500} onClick={() => setActiveTab('Home')}>
            M<span className="text-purple-500">.</span>J
          </Link>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-2 items-center relative z-10">
          {navLinks.map((link) => (
            <li key={link.name} className="relative">
              <Link
                to={link.to}
                smooth
                duration={500}
                spy={true}
                offset={-80}
                onSetActive={() => setActiveTab(link.name)}
                onClick={() => setActiveTab(link.name)}
                className={`relative px-4 py-2 text-sm font-semibold rounded-full cursor-pointer transition-colors duration-300 ${
                  activeTab === link.name ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeTab === link.name && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-white/10 border border-white/20 rounded-full -z-10 shadow-[0_0_15px_rgba(168,85,247,0.3)] backdrop-blur-sm"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Let's connect button */}
        <div className="hidden md:block z-10">
          <Link
            to="contact"
            smooth
            duration={500}
            className="group relative inline-flex items-center justify-center px-6 py-2 text-sm font-bold text-white bg-slate-800 rounded-full overflow-hidden cursor-pointer shadow-[0_0_10px_rgba(0,0,0,0.5)] border border-slate-700 hover:border-purple-500 transition-colors"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-purple-600 group-hover:opacity-100 transition-opacity duration-300"></span>
            <span className="relative">Hire Me</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-300 hover:text-white relative z-10 p-2 glass rounded-full"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-24 left-4 right-4 glass border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl z-40 md:hidden"
          >
            <ul className="flex flex-col py-4 px-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    smooth
                    duration={500}
                    onClick={() => {
                      setIsOpen(false);
                      setActiveTab(link.name);
                    }}
                    className={`block px-6 py-3 rounded-xl transition-all cursor-pointer font-medium ${
                      activeTab === link.name 
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

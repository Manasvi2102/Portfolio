import { Link } from 'react-scroll';

const Github = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.5 5.5 0 0 0 19 4.81a5.1 5.1 0 0 0-.5-3.81s-1.4-.45-4.5 1.66a15.8 15.8 0 0 0-8 0C2.9 1.55 1.5 2 1.5 2a5.1 5.1 0 0 0-.5 3.81 5.5 5.5 0 0 0 1.9 3.01c0 5.76 3.35 6.78 6.5 7.16a4.8 4.8 0 0 0-1 3.03V22" />
    <path d="M9 20c-5 1.5-5-2.5-7-3" />
  </svg>
);

const Linkedin = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-xl font-bold text-gradient">
          <Link to="home" smooth className="cursor-pointer text-gradient">Manasvi<span className="text-slate-100">Jetavat</span></Link>
        </div>

        <p className="text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} Manasvi Jetavat. All rights reserved.
        </p>

        <div className="flex gap-4">
          <a href="https://github.com/Manasvi2102" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:bg-purple-600/20 p-2 rounded-full transition-all">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/manasvi-jetavat-7496b3330/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:bg-blue-500/20 p-2 rounded-full transition-all">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}


import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Search, 
  Puzzle, 
  GraduationCap, 
  Menu, 
  X,
  ChevronRight
} from 'lucide-react';
import { THEME } from '../constants';

const SidebarLink: React.FC<{ to: string, icon: React.ReactNode, label: string, onClick?: () => void }> = ({ to, icon, label, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} onClick={onClick}>
      <motion.div
        whileHover={{ x: 5, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
        className={`flex items-center gap-4 px-6 py-4 transition-all border-r-2 ${
          isActive 
            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400' 
            : 'border-transparent text-gray-400'
        }`}
      >
        {icon}
        <span className="font-orbitron text-xs tracking-wider uppercase font-semibold">{label}</span>
        {isActive && <ChevronRight className="ml-auto w-4 h-4" />}
      </motion.div>
    </Link>
  );
};

const Layout: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/media', icon: <ShieldAlert size={20} />, label: 'Media Analyzer' },
    { to: '/text', icon: <Search size={20} />, label: 'Text Verifier' },
    { to: '/extension', icon: <Puzzle size={20} />, label: 'Extension Demo' },
    { to: '/quiz', icon: <GraduationCap size={20} />, label: 'Truth Quiz' },
  ];

  return (
    <div className="flex min-h-screen bg-black text-white selection:bg-cyan-500/30">
      {/* Mobile Nav Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-black/80 backdrop-blur-md border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm flex items-center justify-center rotate-45">
            <ShieldAlert className="-rotate-45 text-black" size={18} />
          </div>
          <span className="font-orbitron font-bold text-lg tracking-tighter">VERI<span className="text-cyan-500">FACT</span></span>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-cyan-500">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 fixed top-0 bottom-0 border-r border-white/10 bg-black/50 backdrop-blur-xl z-40">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center rotate-45 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <ShieldAlert className="-rotate-45 text-black" size={24} />
          </div>
          <span className="font-orbitron font-black text-xl tracking-tighter">VERI<span className="text-cyan-500">FACT</span></span>
        </div>
        
        <nav className="mt-8 flex-1">
          {navItems.map(item => <SidebarLink key={item.to} {...item} />)}
        </nav>

        <div className="p-6">
          <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20">
            <p className="text-[10px] text-cyan-400 font-orbitron mb-2 uppercase tracking-widest">System Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold">Nodes Active</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              className="lg:hidden fixed top-0 bottom-0 left-0 w-64 bg-black border-r border-cyan-500/30 z-50 pt-20"
            >
              <nav>
                {navItems.map(item => (
                  <SidebarLink key={item.to} {...item} onClick={() => setIsOpen(false)} />
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 relative pt-20 lg:pt-0">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

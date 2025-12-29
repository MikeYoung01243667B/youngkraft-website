import React from 'react';
import { Briefcase, LayoutDashboard, Menu, Zap } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

interface NavbarProps {
  onCartClick: () => void;
  onLogoClick: () => void;
  onDashboardClick: () => void;
  hasActiveProject: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onCartClick, 
  onLogoClick, 
  onDashboardClick,
  hasActiveProject
}) => {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/60 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-12">
            <div 
              onClick={onLogoClick}
              className="text-2xl font-extrabold tracking-tight text-slate-900 cursor-pointer flex items-center gap-3 group"
            >
              <div className="w-10 h-10 bg-[#111827] rounded-xl flex items-center justify-center group-hover:bg-emerald-600 transition-all border border-gray-100 shadow-sm">
                <div className="w-2.5 h-5 bg-[#C9F270] rounded-full rotate-45"></div>
              </div>
              Youngkraft
            </div>
            
            <div className="hidden lg:flex items-center space-x-10">
              <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors">Lab</a>
              <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors">Ecosystem</a>
              <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors">Process</a>
              <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors">About</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onCartClick}
              className="p-3 relative text-slate-600 hover:text-slate-900 transition-all bg-gray-50 rounded-2xl border border-gray-100"
            >
              <Briefcase size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[10px] font-black px-2 py-0.5 rounded-full min-w-[20px] text-center shadow-lg">
                  {totalItems}
                </span>
              )}
            </button>
            
            {hasActiveProject && (
              <button 
                onClick={onDashboardClick}
                className="hidden sm:flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-900 hover:bg-gray-50 rounded-full border border-gray-200 transition-all"
              >
                <LayoutDashboard size={14} />
                Client Hub
              </button>
            )}

            <button className="pill-btn bg-[#C9F270] text-slate-900 px-8 py-3.5 text-xs font-black uppercase tracking-[0.15em] shadow-sm hover:brightness-95 active:scale-95 transition-all">
              Initialize Project
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
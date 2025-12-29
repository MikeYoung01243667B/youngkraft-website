import React from 'react';
import { X, Briefcase, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onCheckout }) => {
  const { items, removeItem, getTotalPrice } = useCartStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform transition-all duration-500 ease-in-out">
          <div className="flex h-full flex-col bg-white shadow-2xl rounded-l-[4rem] overflow-hidden border-l border-gray-100">
            <div className="flex items-center justify-between px-12 py-12 border-b border-gray-50">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Project Scope</h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Architecture Mapping</p>
              </div>
              <button onClick={onClose} className="p-4 text-slate-400 hover:text-slate-900 transition-colors bg-gray-50 rounded-3xl">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-12 py-12 custom-scrollbar space-y-10">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
                  <div className="w-24 h-24 bg-gray-50 rounded-[2.5rem] flex items-center justify-center border border-gray-100">
                    <Briefcase size={40} className="text-slate-300" />
                  </div>
                  <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em]">Ecosystem undefined</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-6 group animate-in slide-in-from-right-8 duration-500">
                    <div className="h-24 w-24 flex-shrink-0 rounded-[2rem] bg-gray-50 overflow-hidden border border-gray-100">
                      <img src={item.image_url} alt={item.title} className="h-full w-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-black text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">{item.title}</h3>
                        <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-rose-500 transition-colors"><X size={18} /></button>
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">GH₵{item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-12 py-16 bg-gray-50/50 space-y-10 rounded-t-[4rem] border-t border-gray-100">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Total Estimated Budget</p>
                    <p className="text-5xl font-black text-slate-900 tracking-tighter">GH₵{getTotalPrice().toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-emerald-50 rounded-[2.5rem] border border-emerald-100">
                   <ShieldCheck size={24} className="text-emerald-600 flex-shrink-0" />
                   <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest leading-relaxed">Infrastructure initiation includes 30 days of high-availability monitoring protocol.</p>
                </div>

                <button
                  onClick={onCheckout}
                  className="w-full flex items-center justify-center gap-4 rounded-full bg-[#111827] px-10 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white shadow-2xl hover:opacity-95 active:scale-95 transition-all"
                >
                  Init Build Discovery <ArrowRight size={24} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
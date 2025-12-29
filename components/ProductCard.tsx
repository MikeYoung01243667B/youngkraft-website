import React from 'react';
import { Star, Plus, Code2, Cpu } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/useCartStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="group bg-white rounded-[2.5rem] border border-gray-100 p-8 text-left transition-all duration-500 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] hover:border-emerald-100 hover:-translate-y-2 flex flex-col">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 bg-[#E7F3EF] rounded-3xl flex items-center justify-center text-emerald-600 shadow-inner border border-emerald-50">
          {product.category_id.includes('web') ? <Code2 size={32} /> : <Cpu size={32} />}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{product.title}</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{product.category_name}</p>
        </div>
      </div>

      <p className="text-slate-500 leading-relaxed mb-10 flex-1 font-medium">
        {product.description}
      </p>

      <div className="relative rounded-[2rem] overflow-hidden mb-10 h-56 bg-gray-50 group-hover:bg-[#E7F3EF] transition-colors border border-gray-100">
        <img 
          src={product.image_url} 
          alt={product.title} 
          className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent" />
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Service Tier</p>
          <p className="text-3xl font-bold text-slate-900 tracking-tighter">GH₵{product.price.toLocaleString()}</p>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex text-amber-500">
              <Star size={12} fill="currentColor" />
            </div>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{product.rating} Performance Score</span>
          </div>
        </div>
        <button 
          onClick={() => addItem(product)}
          className="bg-slate-900 text-white p-5 rounded-[1.5rem] hover:bg-[#C9F270] hover:text-slate-900 transition-all active:scale-95 flex items-center gap-3 group/btn shadow-xl shadow-slate-200"
        >
          <Plus size={24} strokeWidth={3} />
          <span className="text-xs font-black uppercase tracking-widest hidden group-hover/btn:block">Add to Scope</span>
        </button>
      </div>
    </div>
  );
};
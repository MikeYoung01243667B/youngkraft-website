import React, { useState } from 'react';
import { Laptop, Send, ChevronRight, ArrowLeft, Terminal } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { processCheckout } from '../services/api';

interface CheckoutProps {
  onBack: () => void;
  onSuccess: (orderId: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onBack, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const { items, getTotalPrice } = useCartStore();
  
  const [formData, setFormData] = useState<any>({
    email: '',
    companyName: '',
    contactName: '',
    projectDescription: '',
    timeline: '3-6 months',
    budgetRange: 'GH₵50k - GH₵100k',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(prev => prev + 1);
      return;
    }

    setIsProcessing(true);
    const result = await processCheckout(items, formData);
    setIsProcessing(false);

    if (result.success && result.orderId) {
      onSuccess(result.orderId);
    } else {
      alert(result.error || "Connection failed. Please check your uplink.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 text-slate-900">
      <button 
        onClick={onBack}
        className="mb-12 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Ecosystem
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Project Node Initialization</h1>
            <p className="mt-4 text-slate-500 font-medium">Map your vision to our high-performance architecture.</p>
          </div>

          <div className="flex items-center gap-6">
            <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center text-sm font-black transition-all ${step >= 1 ? 'bg-slate-900 text-white shadow-lg' : 'bg-gray-100 text-slate-400'}`}>01</div>
            <div className="h-px w-12 bg-gray-100" />
            <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center text-sm font-black transition-all ${step >= 2 ? 'bg-slate-900 text-white shadow-lg' : 'bg-gray-100 text-slate-400'}`}>02</div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {step === 1 ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
                <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
                  <Laptop size={20} className="text-emerald-600" /> Identity Protocols
                </h2>
                <input required name="contactName" placeholder="Node Lead (Full Name)" className="w-full p-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400" value={formData.contactName} onChange={handleInputChange} />
                <input required name="companyName" placeholder="Organization / Stealth Startup" className="w-full p-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400" value={formData.companyName} onChange={handleInputChange} />
                <input required type="email" name="email" placeholder="Uplink Email Address" className="w-full p-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400" value={formData.email} onChange={handleInputChange} />
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
                <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
                  <Terminal size={20} className="text-emerald-600" /> Technical Brief
                </h2>
                <textarea required name="projectDescription" rows={5} placeholder="Describe the architectural requirements and goal state..." className="w-full p-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none resize-none placeholder:text-slate-400" value={formData.projectDescription} onChange={handleInputChange} />
                <div className="grid grid-cols-2 gap-6">
                  <select name="timeline" className="p-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer" value={formData.timeline} onChange={handleInputChange}>
                    <option>Rapid: 1-2 Months</option>
                    <option>Standard: 3-6 Months</option>
                    <option>Ecosystem: 6+ Months</option>
                  </select>
                  <select name="budgetRange" className="p-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer" value={formData.budgetRange} onChange={handleInputChange}>
                    <option>GH₵50k - GH₵100k</option>
                    <option>GH₵100k - GH₵250k</option>
                    <option>GH₵250k - GH₵500k</option>
                    <option>GH₵500k+</option>
                  </select>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full mt-10 bg-slate-900 text-white py-6 rounded-[1.5rem] font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:opacity-90 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
            >
              {isProcessing ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {step === 1 ? 'Next: Architectural Specs' : 'Initiate Project Node'}
                  <ChevronRight size={20} />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="bg-[#111827] border border-gray-100 p-12 rounded-[4rem] h-fit sticky top-32 shadow-2xl text-white">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-slate-400">Scoped Ecosystem</h3>
          <div className="space-y-6 mb-12">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm border-b border-white/5 pb-6">
                <div>
                  <p className="font-bold text-lg tracking-tight">{item.title}</p>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">{item.category_name}</p>
                </div>
                <p className="font-mono font-bold text-emerald-400">GH₵{item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="pt-8 space-y-4">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
              <span>Discovery Node</span>
              <span>Enabled</span>
            </div>
            <div className="flex justify-between text-4xl font-black pt-6 border-t border-white/10 tracking-tighter">
              <span>Estimate</span>
              <span className="text-[#C9F270]">GH₵{getTotalPrice().toLocaleString()}</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-10 leading-relaxed italic font-bold uppercase tracking-widest">
              * Non-binding architectural projection. Pricing finalized post-discovery protocol.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
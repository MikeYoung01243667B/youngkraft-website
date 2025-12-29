
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { Checkout } from './components/Checkout';
import { AIAssistant } from './components/AIAssistant';
import { Dashboard } from './components/Dashboard';
import { fetchProducts, fetchCategories } from './services/api';
import { Product, Category, ViewState } from './types';
import { useCartStore } from './store/useCartStore';
import { CheckCircle2, ArrowRight, Star, Globe, Cpu, Zap, Code2 } from 'lucide-react';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<ViewState>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(() => localStorage.getItem('active_project_id'));

  const clearCart = useCartStore(state => state.clearCart);

  useEffect(() => {
    const init = async () => {
      try {
        const [pData, cData] = await Promise.all([fetchProducts(), fetchCategories()]);
        setProducts(pData.products);
        setCategories(cData);
      } catch (err) {
        console.error("Fetch failed:", err);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

  const handleCheckoutSuccess = (id: string) => {
    setOrderId(id);
    localStorage.setItem('active_project_id', id);
    setView('success');
    clearCart();
  };

  if (view === 'dashboard' && orderId) {
    return <><Dashboard projectId={orderId} onBack={() => setView('home')} /><AIAssistant products={products} /></>;
  }

  if (view === 'checkout') {
    return <div className="bg-[#F9FBFA] min-h-screen"><Checkout onBack={() => setView('home')} onSuccess={handleCheckoutSuccess} /><AIAssistant products={products} /></div>;
  }

  if (view === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="text-center max-w-md space-y-8 view-enter">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-[#E7F3EF] rounded-[2.5rem] text-emerald-600 mb-2 shadow-inner border border-emerald-100">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Initialized</h1>
          <p className="text-slate-500 font-medium leading-relaxed">Infrastructure mapping active. Project Node: <span className="font-mono font-bold text-slate-900">{orderId}</span>.</p>
          <div className="pt-4 space-y-4">
            <button onClick={() => setView('dashboard')} className="w-full bg-[#111827] text-white py-5 rounded-full font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-2xl">Access Console <ArrowRight size={20} /></button>
            <button onClick={() => setView('home')} className="w-full bg-slate-50 text-slate-500 py-5 rounded-full font-black uppercase tracking-widest hover:bg-slate-100 transition-all">Back to Ecosystem</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-slate-900 selection:bg-[#C9F270]">
      <Navbar 
        onCartClick={() => setIsCartOpen(true)}
        onLogoClick={() => setView('home')}
        onDashboardClick={() => setView('dashboard')}
        hasActiveProject={!!orderId}
      />

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-24 lg:pt-52 lg:pb-40 bg-soft-gradient overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-20">
            <div className="max-w-2xl text-center lg:text-left view-enter">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] mb-10 shadow-xl">
                <Zap size={14} fill="#C9F270" /> System Online & Scalable
              </div>
              <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-[0.95] tracking-tighter mb-10">
                Precision <br/><span className="text-emerald-600">Engineering.</span>
              </h1>
              <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
                We architect high-performance digital ecosystems for the next generation of global industry leaders. Performance by design.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                <button className="pill-btn bg-[#C9F270] text-slate-900 px-12 py-5 font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-emerald-200 hover:scale-105 active:scale-95 flex items-center gap-3">
                  Initiate Build <ArrowRight size={20} />
                </button>
                <button className="text-slate-900 font-black uppercase tracking-[0.2em] text-xs px-8 py-5 hover:underline">Full Capability Doc</button>
              </div>
              
              <div className="mt-20 flex items-center gap-6 justify-center lg:justify-start border-t border-gray-100 pt-10">
                <div className="flex -space-x-4">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/150?u=${i+10}`} className="w-14 h-14 rounded-full border-4 border-white shadow-xl grayscale" alt="Engineer" />
                  ))}
                </div>
                <div>
                  <p className="text-3xl font-black text-slate-900 tracking-tighter">840+ Nodes</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Live Production Deployments</p>
                </div>
              </div>
            </div>

            <div className="relative w-full max-w-md lg:max-w-xl group view-enter" style={{ animationDelay: '0.2s' }}>
              <div className="absolute inset-0 bg-emerald-100 rounded-full blur-[120px] opacity-30 -z-10 animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" 
                alt="Tech Interface" 
                className="rounded-[3rem] shadow-2xl transition-transform group-hover:rotate-1 duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute -bottom-10 -left-10 glass p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-6 border border-white/50">
                <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-[#C9F270] shadow-xl">
                  <Code2 size={32} />
                </div>
                <div>
                  <p className="text-lg font-black text-slate-900 uppercase tracking-tighter">99.9% Uptime</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global SRE Standards</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="py-24 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-20">
            {[
              { val: 'GH₵12M', desc: 'Client Revenue Optimized' },
              { val: '40+', desc: 'Infrastructure Partners' },
              { val: '1.2s', desc: 'Avg. Load Velocity' },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <p className="text-7xl font-black text-slate-900 mb-3 group-hover:text-emerald-600 transition-all tracking-tighter">{stat.val}</p>
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">{stat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ECOSYSTEM CARDS */}
        <section className="py-32 bg-[#F9FBFA]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-24">
            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.4em] mb-4">Core Capabilities</p>
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-6">Simple, Fast & Scalable</h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">Our standardized engineering blocks allow for rapid deployment without compromising architectural integrity.</p>
          </div>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
            {isLoading ? (
              [1, 2].map(i => <div key={i} className="h-[500px] bg-white rounded-[3rem] animate-pulse" />)
            ) : (
              products.slice(0, 2).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>

        {/* INFRASTRUCTURE SECTION */}
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 bg-[#111827] rounded-[4rem] p-16 lg:p-28 relative overflow-hidden group shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent"></div>
             <div className="relative z-10 max-w-2xl">
                <h2 className="text-5xl lg:text-6xl font-black text-white mb-10 tracking-tighter leading-[0.95]">Architect your <br/>vision in weeks.</h2>
                <p className="text-slate-400 mb-12 text-lg font-medium leading-relaxed">We leverage modular codebases and AI-accelerated development to bring enterprise-grade products to the Ghanaian tech hub faster than ever.</p>
                <div className="flex items-center gap-10">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl">
                    <p className="text-5xl font-black text-[#C9F270] mb-2 tracking-tighter">14 Days</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Avg. MVP Sprint</p>
                  </div>
                  <div className="flex -space-x-4">
                    {[1, 2, 3].map(i => <div key={i} className="w-14 h-14 rounded-full bg-slate-800 border-4 border-[#111827] shadow-xl" />)}
                  </div>
                </div>
             </div>
             <div className="hidden lg:block absolute right-[-5%] top-[-5%] h-[110%] w-1/2 opacity-20 group-hover:opacity-30 transition-opacity duration-1000">
               <Globe className="w-full h-full p-10 text-emerald-400" strokeWidth={0.5} />
             </div>
          </div>
        </section>

        {/* CLIENT PROOF */}
        <section className="py-40">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-24">
            <div className="relative w-full lg:w-[500px] flex-shrink-0">
               <div className="absolute -inset-4 bg-emerald-100 rounded-[4rem] blur-2xl opacity-50"></div>
               <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" className="relative w-full rounded-[3.5rem] shadow-2xl grayscale" alt="Partner" />
            </div>
            <div className="max-w-2xl">
              <div className="w-12 h-1 text-emerald-500 mb-10"></div>
              <h2 className="text-5xl font-black text-slate-900 mb-10 leading-[0.95] tracking-tighter">Engineering standard trusted by the industry leaders.</h2>
              <p className="text-2xl text-slate-500 font-medium italic mb-12 leading-relaxed">"Youngkraft Digital's architectural audit saved us GH₵40,000 in monthly infrastructure overhead. Their depth of tech knowledge is unparalleled in the region."</p>
              <div>
                <p className="text-2xl font-black text-slate-900 tracking-tight">Kofi Mensah</p>
                <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mt-1">CTO, Pan-African Fintech Hub</p>
              </div>
            </div>
          </div>
        </section>

        {/* LOGO STRIP */}
        <section className="py-24 bg-gray-50/50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
             <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-16">Integrated with Modern Stack Nodes</p>
             <div className="flex flex-wrap justify-center items-center gap-16 lg:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
                <div className="text-xl font-black text-slate-900 tracking-tighter">VERCEL</div>
                <div className="text-xl font-black text-slate-900 tracking-tighter">SUPABASE</div>
                <div className="text-xl font-black text-slate-900 tracking-tighter">PRISMA</div>
                <div className="text-xl font-black text-slate-900 tracking-tighter">AWS</div>
                <div className="text-xl font-black text-slate-900 tracking-tighter">TERRAFORM</div>
             </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-40">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="bg-[#111827] rounded-[4rem] p-20 lg:p-32 text-center text-white relative overflow-hidden shadow-2xl">
               <div className="absolute inset-0 bg-emerald-600/10 backdrop-blur-[100px]"></div>
               <div className="relative z-10">
                 <h2 className="text-6xl lg:text-7xl font-black mb-10 tracking-tighter leading-[0.95]">Ready to deploy <br/>excellence?</h2>
                 <p className="text-slate-400 mb-14 max-w-xl mx-auto text-lg font-medium">Join our next architecture cycle. Limited slots for Q4 builds.</p>
                 <button className="bg-[#C9F270] text-slate-900 px-16 py-6 rounded-full font-black uppercase tracking-[0.2em] text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all">
                    Initiate Connection
                 </button>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-20">
          <div className="col-span-2">
            <div className="text-2xl font-black tracking-tighter text-slate-900 mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#111827] rounded-xl flex items-center justify-center">
                <div className="w-2.5 h-5 bg-[#C9F270] rounded-full rotate-45"></div>
              </div>
              Youngkraft
            </div>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed font-medium">Ghana's premier artisanal engineering studio. We build the infrastructure for the tomorrow's giants.</p>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-900 mb-8">Ecosystem</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-400">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Stack Audit</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Nodes</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-900 mb-8">Process</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-400">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Sprints</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Engineering</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Monitoring</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-900 mb-8">Contact</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-400">
              <li><a href="mailto:mikeyoungsnoop@gmail.com" className="hover:text-emerald-600 transition-colors lowercase">mikeyoungsnoop@gmail.com</a></li>
              <li><a href="tel:+233542415430" className="hover:text-emerald-600 transition-colors tracking-widest">+233 54 241 5430</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Accra, Ghana</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-24 pt-10 border-t border-gray-50 flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
          <p>&copy; {new Date().getFullYear()} YOUNGKRAFT_ARCH_V2.0</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-slate-900 transition-colors">Protocols</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Security</a>
          </div>
        </div>
      </footer>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onCheckout={() => { setIsCartOpen(false); setView('checkout'); }} />
      <AIAssistant products={products} />
    </div>
  );
};

export default App;

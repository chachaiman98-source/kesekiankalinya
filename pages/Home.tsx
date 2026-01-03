
import React, { useState, useEffect } from 'react';
import { ArrowRight, X, Play, Layers, CheckCircle2, ShoppingBag, Eye, Zap, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CategoryDetail, Product } from '../types';

const Home: React.FC = () => {
  const { products, siteSettings, t, addToCart } = useAppContext();
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<CategoryDetail | null>(null);
  
  const vrAnims = [
    siteSettings.vrAnimationUrl,
    siteSettings.vrAnimationUrl2,
    siteSettings.vrAnimationUrl3
  ].filter(Boolean) as string[];

  useEffect(() => {
    if (expandedCategory || isVideoOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [expandedCategory, isVideoOpen]);

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const isVideoSource = (url: string) => {
    if (!url) return false;
    return url.startsWith('data:video') || url.toLowerCase().includes('.mp4') || url.toLowerCase().includes('.webm');
  };

  return (
    <div className="flex flex-col gap-20 pb-32 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-500">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-60">
           {isVideoSource(siteSettings.promoVideoUrl) ? (
             <video src={siteSettings.promoVideoUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
           ) : (
             <img src={siteSettings.promoVideoUrl || siteSettings.heroImage} className="w-full h-full object-cover animate-bg-pan" alt="Hero" />
           )}
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center gap-6 px-4">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter opacity-0 animate-fly-down drop-shadow-2xl italic">
            Vision Pro.
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-xl font-light opacity-0 animate-fly-up [animation-delay:300ms]">
            Selamat datang di era komputasi spasial. Rasakan kacamata yang belum pernah ada sebelumnya.
          </p>
          <div className="flex gap-4 opacity-0 animate-fly-up [animation-delay:600ms] mt-6">
            <a href="#/products" onClick={navigateTo('#/products')} className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-sm tracking-widest transition-all glow-on-hover shadow-2xl shadow-blue-500/30 active:scale-95">
              BELANJA SEKARANG <ArrowRight size={20} className="ml-2" />
            </a>
            <button 
              onClick={() => setIsVideoOpen(true)} 
              className="px-12 py-5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-2xl font-black uppercase text-sm tracking-widest transition-all border border-white/20 flex items-center gap-2 active:scale-95"
            >
              <Play size={20} className="fill-white" /> TONTON FILM
            </button>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES GRID */}
      <div className="container mx-auto px-4 -mt-24 relative z-20">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {siteSettings.categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={() => setExpandedCategory(cat)} 
              className="group relative h-[580px] overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl border border-zinc-800/50 cursor-pointer opacity-0 animate-fly-up transition-all duration-700 hover:border-blue-500/40 hover:-translate-y-2" 
              style={{ animationDelay: `${200 + (idx * 150)}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
              <img src={cat.img} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-70" alt={cat.title} />
              <div className="absolute inset-0 flex flex-col justify-end p-10 text-white z-20">
                <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] mb-4">Premium Series</span>
                <h3 className="text-4xl font-black tracking-tighter leading-none mb-4 italic uppercase">{cat.title}</h3>
                <div className="flex items-center gap-3 font-black text-[10px] uppercase tracking-[0.3em] text-zinc-400 group-hover:text-white transition-all">
                  LIHAT DETAIL <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* 3. INNOVATION HUB (Semua 3 Animasi VR Dimunculkan) */}
      <section className="container mx-auto px-4 py-20 flex flex-col gap-32">
        <div className="text-center flex flex-col items-center gap-4">
           <span className="text-blue-600 font-black uppercase tracking-[0.5em] text-[11px]">Innovation Hub</span>
           <h2 className="text-5xl md:text-8xl font-black tracking-tighter italic uppercase">Teknologi Vision.</h2>
           <div className="h-1 w-24 bg-blue-600 rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-6">
               <span className="text-8xl font-black text-zinc-100 dark:text-zinc-900 leading-none">01</span>
               <h3 className="text-4xl font-black tracking-tight leading-none italic uppercase">Virtual Reality</h3>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-xl font-light leading-relaxed">
              Dilengkapi dengan layar <span className="text-blue-600 font-bold">Micro-OLED</span> 4K. Teknologi ini memungkinkan Anda melihat dunia digital dengan ketajaman luar biasa.
            </p>
            <div className="grid grid-cols-2 gap-6">
               <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex flex-col gap-1 shadow-sm">
                  <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Resolusi</span>
                  <p className="text-3xl font-black text-blue-600 tracking-tighter">4K Ultra</p>
               </div>
               <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex flex-col gap-1 shadow-sm">
                  <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Field of View</span>
                  <p className="text-3xl font-black text-blue-600 tracking-tighter">110°</p>
               </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 h-[600px]">
             <div className="rounded-3xl overflow-hidden shadow-2xl bg-zinc-900 border border-white/5 relative group h-full">
                <img src={vrAnims[0]} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000" alt="VR Innovation 1" />
             </div>
             <div className="flex flex-col gap-4 h-full">
                <div className="flex-1 rounded-3xl overflow-hidden shadow-2xl bg-zinc-900 border border-white/5 relative group">
                  <img src={vrAnims[1]} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000" alt="VR Innovation 2" />
                </div>
                <div className="flex-1 rounded-3xl overflow-hidden shadow-2xl bg-zinc-900 border border-white/5 relative group">
                  <img src={vrAnims[2]} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000" alt="VR Innovation 3" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. DYNAMICS HUB (Cycling) */}
      <section className="bg-zinc-950 py-32 overflow-hidden text-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl h-[600px] order-2 lg:order-1 relative group border border-white/5">
             <img src={siteSettings.cyclingAnimationUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]" alt="Cycling Dynamics" />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          </div>
          <div className="flex flex-col gap-10 order-1 lg:order-2">
            <div className="flex items-center gap-6">
               <span className="text-8xl font-black text-white/5 leading-none">02</span>
               <h3 className="text-4xl font-black tracking-tight leading-none italic uppercase">Aero Dynamics</h3>
            </div>
            <p className="text-zinc-400 text-xl font-light leading-relaxed">
              Didesain khusus untuk kecepatan. Setiap lengkungan pada seri kacamata sepeda kami diuji dalam terowongan angin.
            </p>
            <div className="flex flex-col gap-6">
               <div className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-default group">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"><Zap size={24} /></div>
                  <div><h4 className="font-black text-lg uppercase italic">Ultra Lightweight</h4><p className="text-zinc-500 text-xs">Hanya 24 gram, hampir tak terasa.</p></div>
               </div>
               <div className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-default group">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"><Layers size={24} /></div>
                  <div><h4 className="font-black text-lg uppercase italic">Photochromic Tech</h4><p className="text-zinc-500 text-xs">Lensa beradaptasi otomatis dengan cahaya matahari.</p></div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED COLLECTION */}
      <section className="container mx-auto px-4 py-20 flex flex-col gap-16">
         <div className="flex justify-between items-end">
            <div>
               <span className="text-blue-600 font-black uppercase tracking-[0.5em] text-[11px]">Exclusive Collection</span>
               <h2 className="text-4xl font-black tracking-tighter mt-4 italic uppercase">Koleksi Terbaru.</h2>
            </div>
            <a href="#/products" onClick={navigateTo('#/products')} className="flex items-center gap-2 font-black uppercase text-[10px] tracking-widest text-zinc-500 hover:text-blue-600 transition-colors">
               Lihat Semua <ArrowRight size={16} />
            </a>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {products.slice(0, 4).map((p, i) => (
               <div key={p.id} className="group flex flex-col gap-6 animate-fly-up" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl cursor-pointer" onClick={() => window.location.hash = `#/product/${p.id}`}>
                     <img src={p.image} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt={p.name} />
                     <div className="absolute top-6 right-6 p-4 bg-white/90 dark:bg-black/80 backdrop-blur-md rounded-full text-zinc-900 dark:text-white opacity-0 group-hover:opacity-100 transition-all active:scale-90" onClick={(e) => { e.stopPropagation(); addToCart(p); alert('Ditambahkan!'); }}>
                        <ShoppingBag size={20} />
                     </div>
                  </div>
                  <div className="px-4">
                     <div className="flex justify-between items-start mb-2">
                        <h4 className="font-black text-lg uppercase italic tracking-tight">{p.name}</h4>
                        <span className="text-[10px] font-black text-blue-600">NEW</span>
                     </div>
                     <p className="text-xl font-light tracking-tighter">Rp {p.price.toLocaleString('id-ID')}</p>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* MODAL VIDEO UTAMA */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[150000] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4 md:p-10 animate-page-reveal">
           <div className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,113,227,0.3)] border border-white/10">
              <button onClick={() => setIsVideoOpen(false)} className="absolute top-8 right-8 p-4 bg-black/60 hover:bg-black text-white rounded-full z-20 border border-white/10 transition-all active:scale-90"><X size={28} /></button>
              {isVideoSource(siteSettings.promoVideoUrl) ? (
                <video src={siteSettings.promoVideoUrl} controls autoPlay className="w-full h-full object-contain" />
              ) : (
                <div className="w-full h-full flex items-center justify-center flex-col gap-6 text-center p-12"><div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse"><Play size={40} className="text-white fill-white ml-1" /></div><h2 className="text-4xl font-black italic uppercase">Vision Pro Experience</h2><p className="text-zinc-500 max-w-md">Menghubungkan masa depan...</p></div>
              )}
           </div>
        </div>
      )}

      {/* MODAL DETAIL KATEGORI */}
      {expandedCategory && (
        <div className="fixed inset-0 z-[160000] flex items-center justify-center bg-black/90 backdrop-blur-2xl p-4 animate-page-reveal">
           <div className="w-full max-w-5xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
              <div className="flex-1 relative">
                 <img src={expandedCategory.img} className="w-full h-full object-cover" alt={expandedCategory.title} />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
              </div>
              <div className="flex-1 p-10 md:p-16 flex flex-col gap-10 overflow-y-auto">
                 <div className="flex justify-between items-start">
                    <div>
                       <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">Detail Seri</span>
                       <h2 className="text-4xl font-black tracking-tighter italic uppercase mt-2">{expandedCategory.title}</h2>
                    </div>
                    <button onClick={() => setExpandedCategory(null)} className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"><X size={24} /></button>
                 </div>
                 <p className="text-zinc-500 dark:text-zinc-400 text-lg font-light leading-relaxed">{expandedCategory.description}</p>
                 <div className="flex flex-col gap-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400">Fitur Utama</h4>
                    <div className="grid grid-cols-1 gap-4">
                       {expandedCategory.features.map((f, i) => (
                          <div key={i} className="flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800"><div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white"><CheckCircle2 size={14} /></div><span className="font-bold text-xs uppercase">{f}</span></div>
                       ))}
                    </div>
                 </div>
                 <button onClick={() => { setExpandedCategory(null); window.location.hash = `#/products?category=${expandedCategory.category}`; }} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg uppercase tracking-widest shadow-2xl shadow-blue-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all">JELAJAHI KOLEKSI</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Home;

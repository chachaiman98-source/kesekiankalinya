
import React, { useState, useMemo, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  X, Trash2, Check, DollarSign, ShoppingBag, 
  Users, Layers, Plus, Ban, CheckCircle, Video, Upload, 
  BarChart3, Shield, Mail, PackageCheck, UserCircle, Store, Edit3, ImageIcon, Type, Link2, 
  TrendingUp, Clock, Wallet, ArrowUpRight, ChevronRight, AlertCircle, Trash, FileVideo, Wind, Banknote, ShieldCheck, UserPlus, UserMinus, ShieldAlert, Save, Package, Search, Monitor, UserCheck, UserX,
  // Fix missing MapPin import
  MapPin
} from 'lucide-react';
import { Product, LensType, GlassCategory, Order, User, SiteSettings, Withdrawal, Role } from '../types';

// --- SELLER DASHBOARD ---
export const SellerDashboard: React.FC = () => {
  const { products, setProducts, orders, user, withdrawals, addWithdrawal, updateOrderStatus, t } = useAppContext();
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'finance'>('products');
  
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '', price: 0, category: 'Vision Original', lensType: ['normal'], brand: 'Vision', stock: 10, image: '', description: ''
  });

  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [withdrawForm, setWithdrawForm] = useState({ amount: '', bank: '', account: '' });

  const sellerProducts = useMemo(() => 
    products.filter(p => p.sellerId === user?.id || (user?.email === 'seller@gmail.com' && (p.sellerId === 'u2' || p.sellerId === 'seller1'))),
    [products, user]
  );

  const sellerOrders = useMemo(() => 
    orders.filter(o => o.sellerId === user?.id || (user?.email === 'seller@gmail.com' && (o.sellerId === 'u2' || o.sellerId === 'seller1'))),
    [orders, user]
  );

  const sellerWithdrawals = useMemo(() => 
    withdrawals.filter(w => w.sellerId === user?.id || (user?.email === 'seller@gmail.com' && w.sellerId === 'u2')),
    [withdrawals, user]
  );

  const stats = useMemo(() => {
    const balance = sellerOrders.filter(o => o.status === 'selesai').reduce((a, b) => a + b.total, 0);
    const withdrawnOrPending = sellerWithdrawals
      .filter(w => w.status === 'selesai' || w.status === 'pending')
      .reduce((a, b) => a + b.amount, 0);
    return { available: balance - withdrawnOrPending, totalSales: balance };
  }, [sellerOrders, sellerWithdrawals]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setProductForm({ name: '', price: 0, category: 'Vision Original', lensType: ['normal'], brand: 'Vision', stock: 10, image: '', description: '' });
    setIsProductModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setProductForm(p);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...editingProduct, ...productForm } as Product : p));
    } else {
      const newProduct: Product = {
        ...productForm as Product,
        id: 'P-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
        sellerId: user?.id || 'u2'
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    setIsProductModalOpen(false);
  };

  const handleRequestWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseInt(withdrawForm.amount);
    if (isNaN(amountNum) || amountNum <= 0) return alert('Masukkan nominal valid');
    if (amountNum > stats.available) return alert('Saldo tidak mencukupi');
    
    addWithdrawal({
      id: 'WD-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      sellerId: user?.id || 'u2',
      amount: amountNum,
      bankName: withdrawForm.bank,
      accountNumber: withdrawForm.account,
      status: 'pending',
      createdAt: new Date().toISOString()
    });
    setIsWithdrawModalOpen(false);
    setWithdrawForm({ amount: '', bank: '', account: '' });
    alert('Permintaan terkirim!');
  };

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col gap-10 bg-black min-h-screen animate-page-reveal text-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">Vision Seller</h1>
          <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-[0.4em] mt-1">Enterprise Hub</p>
        </div>
        <div className="flex bg-zinc-900/60 p-1 rounded-full border border-zinc-800 shadow-2xl overflow-x-auto w-full md:w-auto">
          {(['products', 'orders', 'finance'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 md:flex-none px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white text-black shadow-xl' : 'text-zinc-500 hover:text-white'}`}>
              {tab === 'products' ? 'Produk' : tab === 'orders' ? 'Pesanan' : 'Keuangan'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1">
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fly-up">
            <button onClick={handleOpenAdd} className="p-5 border border-dashed border-zinc-800 rounded-3xl flex flex-col items-center justify-center gap-4 text-zinc-500 hover:text-blue-500 hover:border-blue-500/30 transition-all h-[350px] bg-zinc-900/10">
               <Plus size={40} />
               <span className="font-black uppercase text-[10px] tracking-widest">Tambah Unit</span>
            </button>
            {sellerProducts.map(p => (
              <div key={p.id} className="p-4 bg-zinc-900/30 rounded-3xl border border-zinc-800 group hover:border-blue-500/50 transition-all shadow-2xl flex flex-col">
                <div className="relative aspect-square overflow-hidden rounded-2xl mb-4 bg-black">
                  <img src={p.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" alt={p.name} />
                </div>
                <h4 className="font-black text-sm truncate px-1">{p.name}</h4>
                <p className="text-blue-500 font-black text-lg px-1 mt-1">Rp {p.price.toLocaleString('id-ID')}</p>
                <div className="mt-auto pt-4 flex gap-2">
                   <button onClick={() => handleOpenEdit(p)} className="flex-1 py-2.5 bg-zinc-800 rounded-xl text-[9px] font-black uppercase hover:bg-zinc-700 flex items-center justify-center gap-2"><Edit3 size={12}/> Edit</button>
                   <button onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))} className="p-2.5 text-red-500 bg-red-500/10 rounded-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="flex flex-col gap-4 animate-fly-up">
            {sellerOrders.map(o => (
              <div key={o.id} className="p-6 bg-zinc-900/40 rounded-3xl border border-zinc-800 flex flex-col lg:flex-row justify-between items-center gap-6 shadow-2xl hover:border-blue-500/20 transition-all">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-black rounded-2xl overflow-hidden border border-zinc-800">
                    <img src={o.items[0]?.image} className="w-full h-full object-cover" alt="Order" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black tracking-tighter uppercase italic">ORD-#{o.id}</h3>
                    <p className="text-blue-500 font-black text-lg mt-0.5">Rp {o.total.toLocaleString('id-ID')}</p>
                    <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mt-1.5">{o.items.length} ITEM • {o.customerId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${o.status === 'selesai' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-blue-500/10 text-blue-500 border-blue-500/20'}`}>{o.status}</span>
                  <div className="flex gap-2">
                    {o.status === 'pending' && <button onClick={() => updateOrderStatus(o.id, 'diproses')} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest">Terima</button>}
                    {o.status === 'diproses' && <button onClick={() => updateOrderStatus(o.id, 'dikirim')} className="px-6 py-3 bg-white text-black rounded-xl font-black text-[10px] uppercase tracking-widest">Kirim</button>}
                    {o.status === 'dikirim' && <button onClick={() => updateOrderStatus(o.id, 'selesai')} className="px-6 py-3 bg-green-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest">Selesai</button>}
                    <button className="p-3 bg-zinc-800 text-white rounded-xl hover:bg-zinc-700 transition-all"><ArrowUpRight size={18} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'finance' && (
          <div className="flex flex-col gap-6 animate-fly-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-8 bg-blue-600 rounded-3xl shadow-2xl shadow-blue-500/30 relative overflow-hidden">
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-blue-200">Saldo Tersedia</p>
                <h2 className="text-5xl font-black mt-2 tracking-tighter">Rp {stats.available.toLocaleString('id-ID')}</h2>
                <div className="mt-8 flex gap-3">
                   <button onClick={() => setIsWithdrawModalOpen(true)} className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl">TARIK TUNAI</button>
                </div>
              </div>
              <div className="p-8 bg-zinc-900/50 rounded-3xl border border-zinc-800 shadow-2xl">
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-500">Total Omzet</p>
                <h2 className="text-5xl font-black mt-2 tracking-tighter">Rp {stats.totalSales.toLocaleString('id-ID')}</h2>
              </div>
            </div>
            
            <div className="bg-zinc-900/30 rounded-3xl border border-zinc-800 overflow-hidden shadow-2xl">
               <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
                  <h3 className="text-lg font-black uppercase tracking-widest italic">Riwayat WD</h3>
               </div>
               <table className="w-full text-left">
                  <thead className="bg-zinc-800/50 text-[9px] font-black uppercase text-zinc-500">
                    <tr><th className="p-6">Ref</th><th className="p-6">Bank</th><th className="p-6">Nominal</th><th className="p-6">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/30 font-bold text-sm">
                    {sellerWithdrawals.map(w => (
                      <tr key={w.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-mono text-xs text-zinc-400">{w.id}</td>
                        <td className="p-6 text-xs">{w.bankName}<br/><span className="text-zinc-500">{w.accountNumber}</span></td>
                        <td className="p-6">Rp {w.amount.toLocaleString('id-ID')}</td>
                        <td className="p-6">
                           <span className={`px-3 py-1 rounded-full text-[8px] uppercase font-black tracking-widest border ${
                             w.status === 'selesai' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                             'bg-orange-500/10 text-orange-500 border-orange-500/20'
                           }`}>{w.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        )}
      </div>

      {/* MODAL PRODUCT (ADD/EDIT) */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-[150000] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-zinc-900 rounded-3xl border border-white/5 p-8 animate-modal-enter shadow-2xl my-auto">
            <div className="flex justify-between items-center mb-8">
               <h2 className="text-3xl font-black italic tracking-tighter uppercase">{editingProduct ? 'Edit Produk' : 'Tambah Produk'}</h2>
               <button onClick={() => setIsProductModalOpen(false)} className="p-2 bg-zinc-800 rounded-full hover:bg-white hover:text-black transition-all"><X size={18} /></button>
            </div>
            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Nama Unit</label>
                <input required value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-bold" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Harga (Rp)</label>
                <input type="number" required value={productForm.price} onChange={e => setProductForm({...productForm, price: parseInt(e.target.value)})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-bold" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Kategori</label>
                <select value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value as GlassCategory})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-bold">
                  <option value="VR">Realitas VR</option>
                  <option value="Cycling">Kacamata Sepeda</option>
                  <option value="Vision Original">Vision Asli</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Stok Unit</label>
                <input type="number" required value={productForm.stock} onChange={e => setProductForm({...productForm, stock: parseInt(e.target.value)})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-bold" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">URL Gambar (Unsplash/Imgur)</label>
                <input required value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 text-xs" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Deskripsi Produk</label>
                <textarea rows={3} value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 text-xs resize-none" />
              </div>
              <button type="submit" className="md:col-span-2 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all">
                <Save size={18}/> {editingProduct ? 'PERBARUI PRODUK' : 'TERBITKAN UNIT'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL WD SELLER */}
      {isWithdrawModalOpen && (
        <div className="fixed inset-0 z-[150000] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4">
          <div className="w-full max-w-lg bg-zinc-900 rounded-3xl border border-white/5 p-8 animate-modal-enter shadow-2xl">
            <div className="flex justify-between items-center mb-8">
               <h2 className="text-3xl font-black italic tracking-tighter uppercase">Request Penarikan</h2>
               <button onClick={() => setIsWithdrawModalOpen(false)} className="p-2 bg-zinc-800 rounded-full hover:bg-white hover:text-black transition-all"><X size={18} /></button>
            </div>
            <form onSubmit={handleRequestWithdraw} className="flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 tracking-widest ml-1">Nominal Tarik</label>
                <div className="relative">
                   <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 font-black">Rp</div>
                   <input type="number" required placeholder="0" value={withdrawForm.amount} onChange={e => setWithdrawForm({...withdrawForm, amount: e.target.value})} className="w-full pl-12 pr-6 py-4 bg-black border border-zinc-800 rounded-2xl outline-none focus:ring-1 focus:ring-blue-600 font-black text-lg" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="flex flex-col gap-1.5">
                   <label className="text-[9px] font-black uppercase text-zinc-500 tracking-widest ml-1">Bank</label>
                   <input type="text" required placeholder="BCA/MANDIRI" value={withdrawForm.bank} onChange={e => setWithdrawForm({...withdrawForm, bank: e.target.value})} className="w-full px-5 py-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-black text-xs uppercase" />
                 </div>
                 <div className="flex flex-col gap-1.5">
                   <label className="text-[9px] font-black uppercase text-zinc-500 tracking-widest ml-1">No Rekening</label>
                   <input type="text" required placeholder="000111222" value={withdrawForm.account} onChange={e => setWithdrawForm({...withdrawForm, account: e.target.value})} className="w-full px-5 py-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-black text-xs" />
                 </div>
              </div>
              <button type="submit" className="w-full py-5 bg-blue-600 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl mt-2 active:scale-95 transition-all">AJUKAN SEKARANG</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- ADMIN DASHBOARD ---
export const AdminDashboard: React.FC = () => {
  const { products, setProducts, orders, registeredUsers, setRegisteredUsers, withdrawals, updateWithdrawalStatus, updateOrderStatus, siteSettings, updateSiteSettings } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'catalog' | 'orders' | 'users' | 'withdrawals' | 'branding'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [brandingForm, setBrandingForm] = useState<SiteSettings>(siteSettings);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({});

  const filteredProducts = useMemo(() => 
    products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [products, searchQuery]
  );

  const handleToggleBlock = (userId: string) => {
    setRegisteredUsers(prev => prev.map(u => u.id === userId ? { ...u, isBlocked: !u.isBlocked } : u));
  };

  const handleUpdateRole = (userId: string, role: Role) => {
    setRegisteredUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u));
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setProductForm(p);
    setIsEditModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...editingProduct, ...productForm } as Product : p));
      setIsEditModalOpen(false);
      alert('Produk berhasil diperbarui');
    }
  };

  const handleSaveBranding = () => {
    updateSiteSettings(brandingForm);
    alert('Pengaturan visual diperbarui!');
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBrandingForm({...brandingForm, promoVideoUrl: reader.result as string});
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 p-6 md:p-12 animate-page-reveal flex flex-col gap-10">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <div className="flex items-center gap-5">
           <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl"><Shield size={24} /></div>
           <div>
              <h1 className="text-3xl font-black uppercase italic tracking-tighter">Vision Admin</h1>
              <p className="text-zinc-500 font-black text-[9px] uppercase tracking-[0.4em] mt-0.5">Core System</p>
           </div>
        </div>
        <div className="flex bg-zinc-900/60 p-1 rounded-full border border-zinc-800 shadow-2xl overflow-x-auto w-full lg:w-auto">
           {(['overview', 'catalog', 'orders', 'users', 'withdrawals', 'branding'] as const).map(t => (
             <button key={t} onClick={() => setActiveTab(t)} className={`px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === t ? 'bg-white text-black shadow-xl' : 'text-zinc-500 hover:text-white'}`}>
               {t === 'overview' ? 'Analitik' : t === 'catalog' ? 'Katalog' : t === 'orders' ? 'Pesanan' : t === 'users' ? 'User' : t === 'withdrawals' ? 'WD' : 'Branding'}
             </button>
           ))}
        </div>
      </div>

      <div className="flex-1">
        {activeTab === 'overview' && (
           <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-fly-up">
              {[
                { label: 'Omzet Sistem', val: `Rp ${orders.filter(o => o.status === 'selesai').reduce((a, b) => a + b.total, 0).toLocaleString('id-ID')}`, icon: DollarSign, color: 'text-green-500' },
                { label: 'Produk Aktif', val: products.length, icon: Layers, color: 'text-blue-500' },
                { label: 'Total Pengguna', val: registeredUsers.length, icon: Users, color: 'text-purple-500' },
                { label: 'Pending WD', val: withdrawals.filter(w => w.status === 'pending').length, icon: Banknote, color: 'text-orange-500' }
              ].map((s, idx) => (
                <div key={idx} className="p-8 bg-zinc-900/30 rounded-3xl border border-zinc-800 flex flex-col gap-2">
                   <s.icon className={s.color} size={28} />
                   <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{s.label}</p>
                   <h2 className="text-3xl font-black tracking-tighter">{s.val}</h2>
                </div>
              ))}
           </div>
        )}

        {activeTab === 'catalog' && (
          <div className="flex flex-col gap-8 animate-fly-up">
            <div className="relative group max-w-xl">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-blue-500 transition-colors" size={20} />
               <input 
                 type="text" placeholder="Cari unit dalam katalog..." 
                 value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                 className="w-full pl-14 pr-6 py-4 bg-zinc-900/40 border border-zinc-800 rounded-2xl outline-none focus:ring-1 focus:ring-blue-600 transition-all font-bold text-sm"
               />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map(p => (
                <div key={p.id} className="p-4 bg-zinc-900/30 rounded-3xl border border-zinc-800 flex flex-col group hover:border-blue-500/30 transition-all">
                  <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-black border border-zinc-800/50">
                    <img src={p.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700" alt={p.name} />
                  </div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-black text-sm truncate">{p.name}</h4>
                    <span className="text-[8px] font-black uppercase text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-full">{p.category}</span>
                  </div>
                  <p className="text-blue-500 font-black text-lg mb-4">Rp {p.price.toLocaleString('id-ID')}</p>
                  <div className="mt-auto grid grid-cols-2 gap-2">
                     <button onClick={() => handleOpenEdit(p)} className="py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-[9px] font-black uppercase flex items-center justify-center gap-2"><Edit3 size={14}/> Edit</button>
                     <button onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))} className="py-2.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl text-[9px] font-black uppercase flex items-center justify-center gap-2 transition-all"><Trash2 size={14}/> Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="flex flex-col gap-4 animate-fly-up">
            {orders.map(o => (
              <div key={o.id} className="p-6 bg-zinc-900/30 rounded-3xl border border-zinc-800 flex flex-col lg:flex-row justify-between items-center gap-6 shadow-2xl">
                 <div className="flex items-center gap-6">
                    <div className="px-4 py-2 bg-zinc-800 rounded-xl font-mono text-[10px] text-blue-500 font-black">#{o.id}</div>
                    <div>
                       <p className="text-xl font-black tracking-tighter">Rp {o.total.toLocaleString('id-ID')}</p>
                       <p className="text-[9px] text-zinc-500 font-black uppercase tracking-widest">CUST: {o.customerId} • SELLER: {o.sellerId}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as any)} className="bg-zinc-800 border-none rounded-xl px-4 py-2 text-[10px] font-black uppercase outline-none focus:ring-1 focus:ring-blue-600 transition-all">
                       <option value="pending">PENDING</option>
                       <option value="diproses">PROSES</option>
                       <option value="dikirim">KIRIM</option>
                       <option value="selesai">SELESAI</option>
                       <option value="ditolak">TOLAK</option>
                    </select>
                    <span className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase border ${o.status === 'selesai' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-blue-500/10 text-blue-500 border-blue-500/20'}`}>{o.status}</span>
                 </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="flex flex-col gap-6 animate-fly-up">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                 <Users className="text-blue-500" size={24} />
                 <h2 className="text-2xl font-black italic tracking-tighter uppercase">Directory Pengguna</h2>
              </div>
              <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-500">
                Total: {registeredUsers.length} Account
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {registeredUsers.map(u => (
                <div key={u.id} className={`group p-6 bg-zinc-900/40 rounded-3xl border border-zinc-800/60 flex flex-col md:flex-row justify-between items-center gap-6 transition-all hover:bg-zinc-900/80 hover:border-zinc-700 ${u.isBlocked ? 'opacity-40 grayscale' : ''}`}>
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl shadow-xl transition-all border-2 ${u.isBlocked ? 'bg-zinc-800 border-zinc-700' : 'bg-zinc-950 border-blue-600/30 text-white'}`}>
                        {u.name[0]}
                      </div>
                      <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full border-2 border-black shadow-lg ${u.isBlocked ? 'bg-red-600' : 'bg-green-500'}`}>
                         {u.isBlocked ? <UserX size={10} className="text-white" /> : <UserCheck size={10} className="text-white" />}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h4 className={`text-xl font-black tracking-tight ${u.isBlocked ? 'line-through' : ''}`}>{u.name}</h4>
                        <span className={`px-3 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border ${
                          u.role === 'admin' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]' :
                          u.role === 'seller' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]' :
                          'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                        }`}>
                          {u.role}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-1.5">
                        <div className="flex items-center gap-1.5 text-zinc-500">
                           <Mail size={12} />
                           <span className="text-[10px] font-bold uppercase tracking-wider">{u.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-zinc-500">
                           <MapPin size={12} />
                           <span className="text-[10px] font-bold uppercase tracking-wider">{u.location || 'Unknown'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="flex flex-col gap-1 flex-1 md:flex-none min-w-[120px]">
                      <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest ml-1">Ubah Otoritas</span>
                      <select 
                        value={u.role} onChange={(e) => handleUpdateRole(u.id, e.target.value as Role)} 
                        className="w-full bg-zinc-950 border border-zinc-800 text-[10px] font-black p-3 rounded-2xl outline-none uppercase tracking-widest transition-all focus:ring-1 focus:ring-blue-600"
                      >
                        <option value="customer">Pelanggan</option>
                        <option value="seller">Penjual</option>
                        <option value="admin">Administrator</option>
                      </select>
                    </div>
                    <div className="flex gap-2 items-end">
                      <button 
                        onClick={() => handleToggleBlock(u.id)} 
                        title={u.isBlocked ? 'Unblock' : 'Block'}
                        className={`p-3 rounded-2xl transition-all border ${u.isBlocked ? 'bg-green-600 text-white border-green-500 shadow-lg' : 'bg-zinc-800 text-red-500 border-zinc-700 hover:bg-red-600 hover:text-white'}`}
                      >
                        {u.isBlocked ? <UserCheck size={20} /> : <Ban size={20} />}
                      </button>
                      <button 
                        onClick={() => setRegisteredUsers(prev => prev.filter(x => x.id !== u.id))}
                        className="p-3 bg-zinc-800 text-zinc-500 border border-zinc-700 rounded-2xl hover:text-white hover:bg-red-600/20 transition-all"
                      >
                        <UserMinus size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'withdrawals' && (
          <div className="flex flex-col gap-4 animate-fly-up">
            {withdrawals.filter(w => w.status === 'pending').map(w => (
              <div key={w.id} className="p-8 bg-zinc-900/30 rounded-3xl border border-zinc-800 flex flex-col lg:flex-row justify-between items-center gap-6 shadow-2xl">
                <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-blue-600/10 border border-blue-500/20 text-blue-500 rounded-2xl flex items-center justify-center shadow-lg"><Wallet size={24} /></div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tighter">Rp {w.amount.toLocaleString('id-ID')}</h3>
                    <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mt-1">SELLER: {w.sellerId} • {w.bankName} ({w.accountNumber})</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => updateWithdrawalStatus(w.id, 'ditolak')} className="px-6 py-3 bg-zinc-800 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all hover:bg-red-600">TOLAK</button>
                  <button onClick={() => updateWithdrawalStatus(w.id, 'selesai')} className="px-6 py-3 bg-green-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">KONFIRMASI DANA</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'branding' && (
          <div className="flex flex-col gap-8 animate-fly-up">
             <div className="p-8 bg-zinc-900/30 rounded-3xl border border-zinc-800 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                   <Video className="text-blue-500" size={20} />
                   <h3 className="text-xl font-black italic uppercase tracking-tighter">Site Branding & Content</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 ml-1">Video Promo (URL atau Unggah)</label>
                      <div className="flex gap-2">
                         <input type="text" value={brandingForm.promoVideoUrl} onChange={e => setBrandingForm({...brandingForm, promoVideoUrl: e.target.value})} className="flex-1 p-3 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 text-xs font-bold" />
                         <label className="p-3 bg-zinc-800 rounded-xl cursor-pointer hover:bg-zinc-700 transition-colors"><Upload size={18} /><input type="file" className="hidden" accept="video/*" onChange={handleVideoUpload} /></label>
                      </div>
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 ml-1">Cycling GIF URL</label>
                      <input type="text" value={brandingForm.cyclingAnimationUrl} onChange={e => setBrandingForm({...brandingForm, cyclingAnimationUrl: e.target.value})} className="w-full p-3 bg-black border border-zinc-800 rounded-xl text-xs font-bold" />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 ml-1">VR Animation 1 (GIF)</label>
                      <input type="text" value={brandingForm.vrAnimationUrl} onChange={e => setBrandingForm({...brandingForm, vrAnimationUrl: e.target.value})} className="w-full p-3 bg-black border border-zinc-800 rounded-xl text-xs font-bold" />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 ml-1">VR Animation 2 (GIF)</label>
                      <input type="text" value={brandingForm.vrAnimationUrl2} onChange={e => setBrandingForm({...brandingForm, vrAnimationUrl2: e.target.value})} className="w-full p-3 bg-black border border-zinc-800 rounded-xl text-xs font-bold" />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 ml-1">VR Animation 3 (GIF)</label>
                      <input type="text" value={brandingForm.vrAnimationUrl3} onChange={e => setBrandingForm({...brandingForm, vrAnimationUrl3: e.target.value})} className="w-full p-3 bg-black border border-zinc-800 rounded-xl text-xs font-bold" />
                   </div>
                </div>
                <button onClick={handleSaveBranding} className="mt-8 w-full md:w-auto px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">SIMPAN PENGATURAN VISUAL</button>
             </div>
          </div>
        )}
      </div>

      {/* GLOBAL PRODUCT EDIT MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[150000] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-zinc-900 rounded-3xl border border-white/5 p-8 animate-modal-enter shadow-2xl my-auto">
            <div className="flex justify-between items-center mb-8">
               <h2 className="text-3xl font-black italic tracking-tighter uppercase">Edit Unit Katalog</h2>
               <button onClick={() => setIsEditModalOpen(false)} className="p-2 bg-zinc-800 rounded-full hover:bg-white hover:text-black transition-all"><X size={18} /></button>
            </div>
            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Nama Unit</label>
                <input required value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-bold" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Harga (Rp)</label>
                <input type="number" required value={productForm.price} onChange={e => setProductForm({...productForm, price: parseInt(e.target.value)})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-bold" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">Stok Unit</label>
                <input type="number" required value={productForm.stock} onChange={e => setProductForm({...productForm, stock: parseInt(e.target.value)})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 font-bold" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500 ml-1">URL Gambar</label>
                <input required value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} className="w-full p-4 bg-black border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-600 text-xs" />
              </div>
              <button type="submit" className="md:col-span-2 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all">
                <Save size={18}/> PERBARUI UNIT KATALOG
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

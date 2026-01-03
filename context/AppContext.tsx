
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, Product, CartItem, Order, Role, ChatMessage, SiteSettings, Withdrawal } from '../types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from '../constants';
import { translations } from '../translations';
import { supabase } from '../lib/supabase';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  updateUserInfo: (updatedData: Partial<User>) => void;
  registeredUsers: User[];
  setRegisteredUsers: React.Dispatch<React.SetStateAction<User[]>>;
  addRegisteredUser: (user: User) => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  withdrawals: Withdrawal[];
  addWithdrawal: (w: Withdrawal) => void;
  updateWithdrawalStatus: (id: string, status: Withdrawal['status']) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: SiteSettings) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
  t: any;
  syncStatus: 'synced' | 'syncing' | 'error';
  syncToCloud: () => Promise<void>;
}

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroImage: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2078&auto=format&fit=crop',
  promoVideoUrl: 'https://cdn.pixabay.com/video/2023/10/20/185799-876356770_tiny.mp4',
  vrAnimationUrl: 'https://media.giphy.com/media/3o7TKv6L1bU40Hk7iU/giphy.gif',
  vrAnimationUrl2: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3h2cnB2amZ2amZ2amZ2amZ2amZ2amZ2amZ2amZ2YSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l41lUjIDps5qi7CPS/giphy.gif',
  vrAnimationUrl3: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3h2cnB2amZ2amZ2amZ2amZ2amZ2amZ2amZ2amZ2YSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKSzO3N0RndK7M4/giphy.gif',
  cyclingAnimationUrl: 'https://media.giphy.com/media/l41lUjIDps5qi7CPS/giphy.gif',
  categories: [
    { 
      title: "Realitas VR", 
      img: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070&auto=format&fit=crop', 
      category: 'VR',
      description: 'Vision Pro VR-1 adalah puncak komputasi spasial, menggabungkan konten digital dengan dunia fisik secara mulus.',
      features: ['Layar Micro-OLED 4K', 'Audio Spasial Personal', 'Pelacakan Mata Neural']
    },
    { 
      title: "Kacamata Sepeda", 
      img: 'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?q=80&w=2070&auto=format&fit=crop', 
      category: 'Cycling',
      description: 'AeroCycle X2 didesain untuk kecepatan. Lensa polarized polikarbonat memberikan kontras warna maksimal di jalanan.',
      features: ['Lensa High-Contrast', 'Bingkai TR90 Super Ringan', 'Ventilasi Anti-Embun']
    },
    { 
      title: "Vision Asli", 
      img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop', 
      category: 'Vision Original',
      description: 'Klasik, Minimalis, dan Tak Terkalahkan. Vision Original menggabungkan titanium kelas kedirgantaraan dengan lensa kustom.',
      features: ['Material Titanium Murni', 'Lensa Sapphire Glass', 'Fitting Ergonomis Global']
    }
  ]
};

const DEFAULT_USERS: User[] = [
  { id: 'u1', name: 'Admin Vision', email: 'admin@gmail.com', role: 'admin', password: '123', location: 'Jakarta, ID' },
  { id: 'u2', name: 'Vision Seller', email: 'seller@gmail.com', role: 'seller', password: '123', location: 'Surabaya, ID' },
  { id: 'u3', name: 'Chacha', email: 'customer@gmail.com', role: 'customer', password: '123', location: 'Bandung, ID' },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'error'>('synced');

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('vision_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('vision_all_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vision_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('vision_site_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_SETTINGS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('vision_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('vision_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(() => {
    const saved = localStorage.getItem('vision_withdrawals');
    return saved ? JSON.parse(saved) : [];
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('vision_chats');
    return saved ? JSON.parse(saved) : [];
  });

  const [language, setLanguage] = useState<'id' | 'en'>(() => {
    return (localStorage.getItem('vision_lang') as 'id' | 'en') || 'id';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('vision_theme') as 'light' | 'dark') || 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('vision_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('vision_user', JSON.stringify(user));
    localStorage.setItem('vision_all_users', JSON.stringify(registeredUsers));
    localStorage.setItem('vision_products', JSON.stringify(products));
    localStorage.setItem('vision_site_settings', JSON.stringify(siteSettings));
    localStorage.setItem('vision_cart', JSON.stringify(cart));
    localStorage.setItem('vision_orders', JSON.stringify(orders));
    localStorage.setItem('vision_withdrawals', JSON.stringify(withdrawals));
    localStorage.setItem('vision_chats', JSON.stringify(chatMessages));
    localStorage.setItem('vision_lang', language);
  }, [user, registeredUsers, products, siteSettings, cart, orders, withdrawals, chatMessages, language]);

  const syncToCloud = useCallback(async () => {
    if (!navigator.onLine) return;
    setSyncStatus('syncing');
    try {
      await supabase.from('vision_settings').upsert({ key: 'site_config', value: siteSettings });
      setSyncStatus('synced');
    } catch (err) {
      setSyncStatus('error');
    }
  }, [siteSettings]);

  const updateSiteSettings = (newSettings: SiteSettings) => {
    setSiteSettings(newSettings);
    syncToCloud();
  };

  const addRegisteredUser = (newUser: User) => setRegisteredUsers(prev => [...prev, newUser]);
  const addWithdrawal = (w: Withdrawal) => setWithdrawals(prev => [w, ...prev]);
  const updateWithdrawalStatus = (id: string, status: Withdrawal['status']) => 
    setWithdrawals(prev => prev.map(w => w.id === id ? { ...w, status } : w));

  const updateUserInfo = (updatedData: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    setRegisteredUsers(prev => prev.map(u => u.id === user.id ? { ...u, ...updatedData } : u));
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity: Math.max(0, quantity) } : item));
  };

  const removeFromCart = (productId: string) => setCart(prev => prev.filter(item => item.id !== productId));
  const clearCart = () => setCart([]);
  
  const addOrder = (order: Order) => setOrders(prev => [order, ...prev]);

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const addChatMessage = (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...msg,
      id: 'msg-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const t = translations[language];

  return (
    <AppContext.Provider value={{
      user, setUser, updateUserInfo, registeredUsers, setRegisteredUsers, addRegisteredUser, products, setProducts, cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
      orders, setOrders, addOrder, updateOrderStatus, withdrawals, addWithdrawal, updateWithdrawalStatus, chatMessages, addChatMessage, siteSettings, updateSiteSettings, theme, setTheme, language, setLanguage, t, syncStatus, syncToCloud
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

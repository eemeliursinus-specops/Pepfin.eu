/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Truck, 
  Mail, 
  Info, 
  ChevronRight, 
  ShoppingBag,
  Menu,
  X,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  User,
  MapPin,
  Phone,
  Search,
  ArrowUpDown
} from 'lucide-react';

// Product data
const products = [
  {
    id: 'melanotan-2',
    name: 'Melanotan 2',
    dosage: '10mg',
    price: 49.90,
    alv: '25,5%',
    image: 'https://www.kaivohuollot.fi/wp-content/uploads/2026/03/13561C6C-41B4-46B0-876B-2484A2E36312-e1773866251838.jpeg',
    description: 'Korkealaatuinen Melanotan 2 -peptidi tutkimuskäyttöön.',
    features: ['Puhtaus >99%', 'Laboratoriotestattu', 'Säilytettävä viileässä']
  },
  {
    id: 'retatrutide',
    name: 'Retatrutide',
    dosage: '10mg',
    price: 109.90,
    alv: '25,5%',
    image: 'https://www.kaivohuollot.fi/wp-content/uploads/2026/03/212B7223-9E79-481D-9271-67E485B3E252_4_5005_c-e1773865744880.jpeg',
    description: 'Uuden sukupolven peptidi tutkimustarkoituksiin.',
    features: ['Huippulaatu', 'Tarkka annostus', 'Nopea toimitus']
  },
  {
    id: 'ghk-cu',
    name: 'GHK-Cu',
    dosage: '50mg',
    price: 59.90,
    alv: '25,5%',
    image: 'https://www.kaivohuollot.fi/wp-content/uploads/2026/03/E833093B-CB5F-4472-B18C-4DB5C801E13C-e1773866160807.jpeg',
    description: 'Kuparipeptidi GHK-Cu laajamittaiseen tutkimukseen.',
    features: ['50mg pakkauskoko', 'Stabiili koostumus', 'Aito kuparipeptidi']
  }
];

// Helper to format price
const formatPrice = (price: number) => `${price.toFixed(2).replace('.', ',')}€`;

// Cart Drawer Component
const CartDrawer = ({ 
  isOpen, 
  onClose, 
  cart, 
  setCart, 
  onCheckout, 
  isLoading 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  cart: { id: string; quantity: number }[]; 
  setCart: React.Dispatch<React.SetStateAction<{ id: string; quantity: number }[]>>;
  onCheckout: (customerData: any) => void;
  isLoading: boolean;
}) => {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    zip: '',
    city: ''
  });

  const cartItems = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.id)!
  }));

  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckout(formData);
  };

  // Reset step when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => setStep('cart'), 300);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                {step === 'checkout' ? (
                  <button onClick={() => setStep('cart')} className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors">
                    <ArrowRight className="rotate-180" size={20} />
                  </button>
                ) : (
                  <ShoppingBag className="text-blue-950" size={24} />
                )}
                <h2 className="text-xl font-bold text-slate-900">
                  {step === 'cart' ? 'Ostoskori' : 'Toimitustiedot'}
                </h2>
                {step === 'cart' && (
                  <span className="bg-blue-950 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {step === 'cart' ? (
                <div className="space-y-6">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                        <ShoppingBag size={40} />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-slate-900">Korisi on tyhjä</p>
                        <p className="text-slate-500">Lisää tuotteita aloittaaksesi tutkimuksen.</p>
                      </div>
                      <button 
                        onClick={onClose}
                        className="text-blue-700 font-bold hover:underline"
                      >
                        Jatka ostoksia
                      </button>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="w-20 h-20 bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center text-blue-950 border border-slate-100">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-slate-900">{item.product.name}</h3>
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="text-slate-300 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <p className="text-sm text-slate-500 mb-3">{item.product.dosage}</p>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-1.5 hover:bg-slate-50 text-slate-600"
                              >
                                <Plus size={14} className="rotate-45" />
                              </button>
                              <span className="px-3 text-sm font-bold text-slate-700">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-1.5 hover:bg-slate-50 text-slate-600"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <p className="font-bold text-blue-950">{formatPrice(item.product.price * item.quantity)}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="relative">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Etu- ja sukunimi</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Matti Meikäläinen"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-950 focus:border-transparent transition-all outline-none"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Sähköposti</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="matti@esimerkki.fi"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-950 focus:border-transparent transition-all outline-none"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Puhelinnumero</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="040 123 4567"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-950 focus:border-transparent transition-all outline-none"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Katuosoite</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Esimerkkikatu 12 A 3"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-950 focus:border-transparent transition-all outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Postinumero</label>
                        <input 
                          required
                          type="text"
                          name="zip"
                          value={formData.zip}
                          onChange={handleInputChange}
                          placeholder="00100"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-950 focus:border-transparent transition-all outline-none"
                        />
                      </div>
                      <div className="relative">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Kaupunki</label>
                        <input 
                          required
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="Helsinki"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-950 focus:border-transparent transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                    <div className="flex gap-3">
                      <Truck className="text-blue-700 flex-shrink-0" size={20} />
                      <p className="text-xs text-blue-900 leading-relaxed">
                        Toimitamme tilaukset huomaamattomassa pakkauksessa. Toimitusaika on 7-14 päivää.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-slate-600">Yhteensä</span>
                  <span className="text-2xl font-extrabold text-slate-900">{formatPrice(total)}</span>
                </div>
                
                {step === 'cart' ? (
                  <button 
                    onClick={() => setStep('checkout')}
                    className="w-full py-4 bg-blue-950 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-950/10 hover:bg-black transition-all flex items-center justify-center gap-2"
                  >
                    Jatka kassalle <ArrowRight size={20} />
                  </button>
                ) : (
                  <button 
                    form="checkout-form"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-blue-950 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-950/10 hover:bg-black disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <Loader2 className="animate-spin" size={24} />
                    ) : (
                      <>
                        Vahvista ja maksa <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                )}
                
                <p className="text-center text-xs text-slate-400">
                  {step === 'cart' 
                    ? 'Seuraavassa vaiheessa täytät toimitustiedot.' 
                    : 'Klikkaamalla vahvista siirryt turvalliseen maksuun.'}
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Layout Component
const Layout = ({ children, cartCount, onOpenCart }: { children: React.ReactNode; cartCount: number; onOpenCart: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-950 selection:text-white">
      {/* Sliding Banner */}
      <div className="bg-blue-950 text-white py-2 overflow-hidden whitespace-nowrap relative">
        <div className="inline-block animate-marquee">
          <span className="mx-4">-Ilmainen toimitus- Tuotteet testattu 99% puhtaus - Edulliset hinnat</span>
          <span className="mx-4">-Ilmainen toimitus- Tuotteet testattu 99% puhtaus - Edulliset hinnat</span>
          <span className="mx-4">-Ilmainen toimitus- Tuotteet testattu 99% puhtaus - Edulliset hinnat</span>
          <span className="mx-4">-Ilmainen toimitus- Tuotteet testattu 99% puhtaus - Edulliset hinnat</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight text-black">pepfin<span className="text-blue-700">.eu</span></span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/tuotteet" className={`text-sm font-medium transition-colors ${location.pathname === '/tuotteet' ? 'text-blue-700' : 'text-slate-600 hover:text-blue-700'}`}>Tuotteet</Link>
              <a href="/#tietoa" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">Tietoa meistä</a>
              <button 
                onClick={onOpenCart}
                className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-all relative"
              >
                <ShoppingBag size={18} />
                <span>Ostoskori</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-950 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button onClick={onOpenCart} className="relative p-2 text-slate-600">
                <ShoppingBag size={24} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-blue-950 text-white text-[8px] flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              <button className="p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <Link to="/tuotteet" className="block text-lg font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>Tuotteet</Link>
                <a href="/#tietoa" className="block text-lg font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>Tietoa meistä</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xl font-bold tracking-tight text-black">pepfin<span className="text-blue-700">.eu</span></span>
              </div>
              <p className="text-slate-500 max-w-sm mb-6 leading-relaxed">
                Euroopan luotettavin peptidien toimittaja tutkimuskäyttöön. 
                Laatu, puhtaus ja nopeus ovat toimintamme kulmakiviä.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-700 hover:border-blue-700 transition-all">
                  <Mail size={18} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Linkit</h4>
              <ul className="space-y-4 text-slate-500">
                <li><Link to="/tuotteet" className="hover:text-blue-700 transition-colors">Tuotteet</Link></li>
                <li><a href="/#tietoa" className="hover:text-blue-700 transition-colors">Tietoa meistä</a></li>
                <li><a href="#" className="hover:text-blue-700 transition-colors">Toimitusehdot</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Ota yhteyttä</h4>
              <ul className="space-y-4 text-slate-500">
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-700" />
                  info@pepfin.eu
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck size={18} className="text-blue-700" />
                  100% Turvallinen tilaus
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">© 2026 pepfin.eu. Kaikki oikeudet pidätetään.</p>
            <div className="flex gap-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <a href="#" className="hover:text-slate-600">Tietosuoja</a>
              <a href="#" className="hover:text-slate-600">Evästeet</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Product Card Component
interface ProductCardProps {
  product: typeof products[0];
  onAddToCart: (id: string) => void;
  priority?: boolean;
  delay?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  priority = false,
  delay = 0
}) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product.id);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div 
      initial={priority ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-white rounded-[32px] overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col group h-full"
    >
      <div className="h-64 w-full relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4">
          <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white/20">
            <span className="text-2xl font-extrabold text-slate-900">{formatPrice(product.price)}</span>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Sis. ALV {product.alv}</p>
          </div>
        </div>
        
        {/* Added Overlay */}
        <AnimatePresence>
          {isAdded && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 bg-emerald-500/20 backdrop-blur-[2px] flex items-center justify-center z-10"
            >
              <motion.div 
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                className="bg-white p-4 rounded-full shadow-2xl"
              >
                <CheckCircle2 size={40} className="text-emerald-500" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-bold text-slate-900 mb-1">{product.name}</h3>
        <p className="text-blue-700 font-bold mb-4">{product.dosage}</p>
        <p className="text-slate-600 mb-6 flex-1 leading-relaxed line-clamp-2">
          {product.description}
        </p>
        
        <div className="space-y-2 mb-8">
          {product.features.slice(0, 2).map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-slate-500">
              <CheckCircle2 size={14} className="text-emerald-500" />
              {feature}
            </div>
          ))}
        </div>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
            isAdded 
              ? 'bg-emerald-500 text-white shadow-emerald-200' 
              : 'bg-black text-white hover:bg-blue-950 shadow-slate-200'
          } shadow-lg`}
        >
          <AnimatePresence mode="wait">
            {isAdded ? (
              <motion.div
                key="added"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                Lisätty! <CheckCircle2 size={18} />
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                Lisää koriin <ShoppingBag size={18} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
};

// Home Page Component
const HomePage = ({ onAddToCart }: { onAddToCart: (id: string) => void }) => {
  return (
    <>
      {/* Hero Section */}
      <header className="relative py-20 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-950/20 rounded-l-[100px] blur-3xl transform translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-emerald-900/10 rounded-full blur-3xl transform -translate-x-1/4"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-emerald-500 uppercase bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                Premium Peptides Europe
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
                Laatua ja puhtautta <br />
                <span className="text-blue-500 italic">tutkimuskäyttöön.</span>
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
                pepfin.eu tarjoaa korkealaatuisimpia peptidejä tieteelliseen tutkimukseen. 
                Nopeat toimitukset suoraan varastosta ja taattu puhtaus.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/tuotteet" className="px-8 py-4 bg-blue-950 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-950/20 hover:bg-black hover:-translate-y-1 transition-all flex items-center gap-2">
                  Tutustu tuotteisiin <ChevronRight size={20} />
                </Link>
                <a href="#tietoa" className="px-8 py-4 bg-white/5 text-white border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
                  Lue lisää
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-700">
                <ShieldCheck size={28} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Taattu puhtaus</h3>
                <p className="text-sm text-slate-500">Laboratoriotestatut erät</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-700">
                <Truck size={28} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Nopea toimitus</h3>
                <p className="text-sm text-slate-500">7-14 päivää (varastossa 4-7)</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-700">
                <Mail size={28} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Asiantunteva tuki</h3>
                <p className="text-sm text-slate-500">Vastaamme kysymyksiisi nopeasti</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Suosituimmat tuotteet</h2>
              <div className="w-20 h-1.5 bg-blue-700 rounded-full"></div>
            </div>
            <Link to="/tuotteet" className="text-blue-700 font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Katso kaikki <ChevronRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart} 
                delay={idx * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section id="tietoa" className="py-24 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-950/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Miksi valita <span className="text-emerald-500 italic">pepfin.eu?</span></h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-950/20 rounded-xl flex items-center justify-center text-blue-400 border border-blue-950/30">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Laboratoriotestattu laatu</h4>
                    <p className="text-slate-400 leading-relaxed">
                      Jokainen erä testataan kolmannen osapuolen laboratoriossa puhtauden ja pitoisuuden varmistamiseksi. Emme tingi laadusta.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-950/20 rounded-xl flex items-center justify-center text-blue-400 border border-blue-950/30">
                    <Truck size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Huomaamaton toimitus</h4>
                    <p className="text-slate-400 leading-relaxed">
                      Toimitamme tilaukset nopeasti ja huomaamattomasti suoraan kotiisi tai valitsemaasi noutopisteeseen.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[40px] backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6 text-emerald-500 bg-emerald-500/10 px-4 py-2 rounded-full w-fit border border-emerald-500/20">
                  <AlertTriangle size={20} />
                  <span className="text-sm font-bold uppercase tracking-wider">Tärkeä huomautus</span>
                </div>
                <p className="text-lg text-slate-300 leading-relaxed mb-6 italic">
                  "Kaikki pepfin.eu sivustolla myytävät peptidit on tarkoitettu yksinomaan laboratoriotutkimuskäyttöön. Ostamalla tuotteitamme vahvistat ymmärtäväsi tuotteiden käyttötarkoituksen."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

// Products Page Component
const ProductsPage = ({ onAddToCart }: { onAddToCart: (id: string) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price-asc' | 'price-desc'>('name');

  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-4">Tuotteet</h1>
          <p className="text-xl text-slate-600 max-w-2xl mb-10">
            Kaikki tutkimuskäyttöön soveltuvat peptidit yhdessä paikassa. 
            Taattu puhtaus ja luotettava toimitus.
          </p>

          {/* Filters and Sorting */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Hae tuotteen nimellä..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-950 focus:border-transparent transition-all outline-none"
              />
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <ArrowUpDown className="text-slate-400" size={20} />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full md:w-auto bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-700 font-medium focus:ring-2 focus:ring-blue-950 outline-none cursor-pointer"
              >
                <option value="name">Nimi (A-Ö)</option>
                <option value="price-asc">Hinta (Halvin ensin)</option>
                <option value="price-desc">Hinta (Kallein ensin)</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, idx) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart} 
                delay={idx * 0.1}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-xl text-slate-500">Ei löytynyt tuotteita haulla "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-4 text-blue-700 font-bold hover:underline"
            >
              Tyhjennä haku
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [cart, setCart] = useState<{ id: string; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  const location = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    if (query.get('success')) {
      setNotification({ type: 'success', message: 'Tilaus onnistui! Kiitos ostoksestasi.' });
      setCart([]); // Clear cart on success
    }
    if (query.get('canceled')) {
      setNotification({ type: 'info', message: 'Tilaus peruutettu. Voit jatkaa ostoksia.' });
    }
  }, [location]);

  const addToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: productId, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleCheckout = async (customerData: any) => {
    if (cart.length === 0) return;
    
    setIsCheckoutLoading(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          items: cart,
          customer: customerData
        }),
      });

      const data = await response.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Checkout failed');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      setNotification({ type: 'error', message: error.message || 'Tilaus epäonnistui. Varmista että Stripe-avaimet on asetettu.' });
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  return (
    <>
      <Layout 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
      >
        <Routes>
          <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
          <Route path="/tuotteet" element={<ProductsPage onAddToCart={addToCart} />} />
        </Routes>
      </Layout>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        setCart={setCart}
        onCheckout={handleCheckout}
        isLoading={isCheckoutLoading}
      />

      {/* Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-md px-4"
          >
            <div className={`p-4 rounded-2xl shadow-2xl border flex items-center justify-between gap-4 ${
              notification.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' :
              notification.type === 'error' ? 'bg-red-50 border-red-100 text-red-800' :
              'bg-blue-50 border-blue-950/10 text-blue-950'
            }`}>
              <div className="flex items-center gap-3">
                {notification.type === 'success' ? <CheckCircle2 size={24} /> : 
                 notification.type === 'error' ? <AlertTriangle size={24} /> : <Info size={24} />}
                <p className="font-bold">{notification.message}</p>
              </div>
              <button onClick={() => setNotification(null)} className="p-1 hover:bg-black/5 rounded-full">
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

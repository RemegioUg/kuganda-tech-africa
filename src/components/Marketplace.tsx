import React, { useState } from 'react';
import { Language, User, MarketplaceProduct, Order } from '../types';
import { TRANSLATIONS, DEFAULT_PRODUCTS, StorageService } from '../data';
import { Search, ShoppingCart, Award, CheckCircle, Tag, Plus, Minus, X, CheckSquare } from 'lucide-react';

interface MarketplaceProps {
  language: Language;
  currUser: User | null;
  isOnline: boolean;
  onSuccessOrder: () => void;
}

export default function Marketplace({ language, currUser, isOnline, onSuccessOrder }: MarketplaceProps) {
  const t = TRANSLATIONS[language];
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cart, setCart] = useState<{ product: MarketplaceProduct; quantity: number }[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  // Categories list
  const categories = ['All', 'Seeds', 'Fertilizer', 'Equipment'];

  // Filter products
  const filteredProducts = DEFAULT_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.supplierName.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const getPriceTextHandler = (price: number) => {
    return new Intl.NumberFormat().format(price) + " UGX";
  };

  const handleAddToCart = (product: MarketplaceProduct) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === productId) {
        const nq = item.quantity + delta;
        return { ...item, quantity: nq > 0 ? nq : 1 };
      }
      return item;
    }));
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => acc + (item.product.priceUgx * item.quantity), 0);
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!currUser) {
      setFeedback('⚠️ Please log in or sign up first to order farm inputs.');
      return;
    }
    if (!deliveryAddress) {
      setFeedback('⚠️ Please provide a dynamic delivery address or village landmark.');
      return;
    }

    const newOrder: Order = {
      id: 'ord-' + Math.random().toString(36).substr(2, 9),
      farmerId: currUser?.id || 'usr-guest',
      farmerName: currUser?.name || 'Guest Farmer',
      items: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        priceUgx: item.product.priceUgx
      })),
      totalPriceUgx: calculateTotal(),
      deliveryAddress,
      paymentMethod: 'Mobile Money MM Wallet',
      status: 'Pending',
      orderDate: new Date().toISOString().substring(0, 10)
    };

    // Save order
    const orders = StorageService.get<Order[]>('kuganda_orders') || [];
    orders.push(newOrder);
    StorageService.set('kuganda_orders', orders);

    // Save system/order notifications
    const notifications = StorageService.get<any[]>('kuganda_notifications') || [];
    notifications.push({
      id: 'notif-' + Math.random().toString(36).substr(2, 9),
      userId: currUser?.id || '',
      title: 'Order Placed Successfully',
      message: `Your inputs delivery order #${newOrder.id} has been accepted. Dispatching within 48 hours to registered village station.`,
      read: false,
      type: 'order',
      createdAt: new Date().toISOString()
    });
    StorageService.set('kuganda_notifications', notifications);

    setFeedback('🎉 Order successfully dispatched! Supplier notified for rural delivery.');
    setCart([]);
    setDeliveryAddress('');
    
    setTimeout(() => {
      setFeedback('');
      setShowCart(false);
      onSuccessOrder();
    }, 2000);
  };

  return (
    <div className="grainy-bg min-h-screen py-10 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Search and Cart Toolbar */}
      <section className="bg-white border border-border-earth p-4 md:p-6 rounded-3xl flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        <div className="relative w-full md:max-w-md">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-earth">
            <Search size={18} />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full h-12 pl-12 pr-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-xs md:text-sm font-semibold"
          />
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          {/* Categories select slider */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-[280px] sm:max-w-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-extrabold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  (selectedCategory === cat || (cat === 'All' && selectedCategory === 'All'))
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-cream text-dark hover:bg-cream-dark'
                }`}
              >
                {cat === 'All' ? t.allProducts : cat}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowCart(true)}
            className="h-12 px-5 bg-primary text-white font-extrabold text-xs rounded-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2 relative shadow-md cursor-pointer ml-auto"
          >
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">{t.cartSummary}</span>
            {cart.length > 0 && (
              <span className="h-5 w-5 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center absolute -top-1.5 -right-1.5">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </section>

      {feedback && (
        <div className="p-4 bg-primary/10 border border-primary text-primary text-xs font-bold rounded-xl text-center">
          {feedback}
        </div>
      )}

      {/* Grid of Products */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((p) => (
          <div key={p.id} className="bg-white border border-border-earth rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
            
            {/* Image Wrap */}
            <div className="h-48 overflow-hidden bg-cream relative border-b border-border-earth">
              <img 
                src={p.imageSrc} 
                alt={p.name} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur font-bold text-[10px] text-muted-earth uppercase font-mono px-3 py-1 rounded-full border border-border-earth">
                {p.category}
              </span>
            </div>

            {/* Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-extrabold text-sm md:text-base text-dark leading-snug group-hover:text-primary transition-colors">
                    {p.name}
                  </h4>
                  {p.verified && (
                    <span 
                      className="text-primary mt-0.5 cursor-help"
                      title={t.verifiedBadgeDesc}
                    >
                      <CheckCircle size={16} />
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-muted-earth font-bold uppercase tracking-wider block">
                  {t.supplier}: <strong className="text-dark-light">{p.supplierName}</strong>
                </p>
                <p className="text-xs text-dark-light opacity-80 leading-relaxed line-clamp-2">
                  {p.description}
                </p>
              </div>

              <div className="pt-2 border-t border-border-earth flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-muted-earth font-mono font-bold block uppercase">{p.unit}</span>
                  <span className="text-base font-black text-primary block leading-none">{getPriceTextHandler(p.priceUgx)}</span>
                </div>

                <button
                  onClick={() => handleAddToCart(p)}
                  className="bg-primary/10 text-primary hover:bg-primary hover:text-white p-2.5 rounded-xl transition-all cursor-pointer"
                  title={t.addToCart}
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

          </div>
        ))}
      </section>

      {/* Cart Sliding Drawer Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/75 z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full flex flex-col justify-between relative shadow-2xl animate-fade-in">
            {/* Header */}
            <div className="p-6 border-b border-border-earth flex justify-between items-center bg-cream">
              <div className="flex items-center gap-2 text-primary">
                <ShoppingCart size={22} />
                <h3 className="font-extrabold text-lg leading-none">{t.cartSummary}</h3>
              </div>
              <button
                onClick={() => setShowCart(false)}
                className="p-2 text-dark hover:bg-cream-dark rounded-full transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart item list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[calc(100vh-280px)] custom-scrollbar">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.product.id} className="flex gap-4 p-3 bg-cream/50 border border-border-earth rounded-2xl items-center">
                    <img 
                      src={item.product.imageSrc} 
                      alt="" 
                      className="h-14 w-14 object-cover rounded-xl border border-border-earth bg-cream flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-extrabold text-xs text-dark truncate">{item.product.name}</h4>
                      <p className="text-[10px] text-muted-earth font-bold block mt-0.5">{getPriceTextHandler(item.product.priceUgx)}</p>
                      
                      {/* Quantity handles */}
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => handleUpdateQty(item.product.id, -1)}
                          className="p-1 bg-white border border-border-earth rounded hover:bg-cream-dark text-dark cursor-pointer"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-bold text-dark">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQty(item.product.id, 1)}
                          className="p-1 bg-white border border-border-earth rounded hover:bg-cream-dark text-dark cursor-pointer"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
                      title="Remove product"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-xs text-muted-earth font-semibold">
                  {t.cartEmpty}
                </div>
              )}
            </div>

            {/* Checkouts inputs */}
            {cart.length > 0 && (
              <form onSubmit={handleCheckout} className="p-6 border-t border-border-earth bg-cream space-y-4">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-extrabold text-dark uppercase">Grand Total Amount:</span>
                  <span className="text-xl font-black text-primary">{getPriceTextHandler(calculateTotal())}</span>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-dark block">Village Landmark / Delivery Address <span className="text-red-600">*</span></label>
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="e.g. Nakuru Farmers Union Station, Box 15"
                    className="w-full h-11 px-3 bg-white border-2 border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-12 bg-primary hover:bg-primary-dark text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <CheckSquare size={16} />
                  <span>{t.checkoutBtn}</span>
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

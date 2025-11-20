"use client";

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, MessageCircle, Package, Truck, Info, Phone, Mail } from 'lucide-react';

// --- Type Definitions ---

interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
}

interface FAQ {
  q: string;
  a: string;
}

interface OrderStatus {
  id: string;
  status: string;
  date: string;
}

type Tab = 'home' | 'track' | 'faq';

// --- Mock Data ---

const PRODUCTS: Product[] = [
  { id: 1, name: "Quantum X1 Laptop", price: "$1,299", category: "Computers", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=60" },
  { id: 2, name: "Nebula Smart Watch", price: "$299", category: "Wearables", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60" },
  { id: 3, name: "Sonic Noise-Cancel Buds", price: "$199", category: "Audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60" },
  { id: 4, name: "Vision Pro Tablet", price: "$899", category: "Tablets", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=60" },
  { id: 5, name: "Gamer Z Mechanical Keyboard", price: "$149", category: "Accessories", image: "https://images.unsplash.com/photo-1587829741301-dc798b91a603?auto=format&fit=crop&w=500&q=60" },
  { id: 6, name: "StreamDeck Micro", price: "$99", category: "Accessories", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=500&q=60" },
];

const FAQS: FAQ[] = [
  { q: "What is your return policy?", a: "We offer a 30-day no-questions-asked return policy for all electronics." },
  { q: "Do you ship internationally?", a: "Yes, we currently ship to over 50 countries worldwide." },
  { q: "How can I track my order?", a: "You can use the 'Track Order' section in the navigation menu using your Order ID." },
];

export default function Home() {
  // "use client" allows us to use state in Next.js App Router
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [cartCount, setCartCount] = useState<number>(0);
  const [orderId, setOrderId] = useState<string>('');
  const [orderStatus, setOrderStatus] = useState<OrderStatus | null>(null);
  const [mounted, setMounted] = useState(false);

  // Hydration fix: Ensure component runs only on client for initial render match
  useEffect(() => {
    setMounted(true);
  }, []);

  // Function to simulate checking an order
  const checkOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;
    
    const statuses = ["Shipped", "Processing", "Delivered", "Pending"];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    setOrderStatus({ 
      id: orderId, 
      status: randomStatus, 
      date: new Date().toLocaleDateString() 
    });
  };

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  if (!mounted) return null; // Prevent hydration mismatch on initial load

  // --- Sub-Components ---

  const Navigation = () => (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="bg-blue-500 p-2 rounded-lg mr-2">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">CliqTrix Gadgets</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button onClick={() => setActiveTab('home')} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'home' ? 'bg-slate-800 text-blue-400' : 'hover:bg-slate-700'}`}>Store</button>
              <button onClick={() => setActiveTab('track')} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'track' ? 'bg-slate-800 text-blue-400' : 'hover:bg-slate-700'}`}>Track Order</button>
              <button onClick={() => setActiveTab('faq')} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'faq' ? 'bg-slate-800 text-blue-400' : 'hover:bg-slate-700'}`}>Help & FAQ</button>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="relative cursor-pointer hover:text-blue-400 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => {setActiveTab('home'); setIsMenuOpen(false)}} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-slate-700">Store</button>
            <button onClick={() => {setActiveTab('track'); setIsMenuOpen(false)}} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-slate-700">Track Order</button>
            <button onClick={() => {setActiveTab('faq'); setIsMenuOpen(false)}} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-slate-700">FAQ</button>
          </div>
        </div>
      )}
    </nav>
  );

  const Hero = () => (
    <div className="relative bg-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1600&q=80" 
          alt="Background" 
          className="w-full h-full object-cover opacity-20" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
          The Future of <span className="text-blue-500">Tech</span> is Here
        </h1>
        <p className="mt-6 text-xl text-gray-300 max-w-3xl">
          Experience the latest in consumer electronics. From quantum computing laptops to immersive audio gear. 
          <br/><span className="text-sm text-blue-400 font-mono mt-4 block">Start a chat with our bot to find your perfect match!</span>
        </p>
        <div className="mt-10">
          <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );

  const ProductGrid = () => (
    <div id="products" className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
        <div className="flex gap-2">
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">New Arrivals</span>
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">In Stock</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 overflow-hidden group">
            <div className="h-48 overflow-hidden relative bg-gray-100">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
              />
              <button onClick={addToCart} className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg text-gray-800 hover:text-blue-600 transition-colors">
                <ShoppingCart className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm text-blue-600 font-medium mb-1">{product.category}</p>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <div className="flex justify-between items-center mt-4">
                <span className="text-2xl font-bold text-slate-900">{product.price}</span>
                <button onClick={addToCart} className="text-sm font-medium text-blue-600 hover:text-blue-800">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const TrackOrder = () => (
    <div className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center justify-center mb-6 text-blue-600">
          <Truck className="h-12 w-12" />
        </div>
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">Track Your Order</h2>
        <p className="text-center text-gray-500 mb-8">Enter your order ID to check the current status.</p>
        
        <form onSubmit={checkOrder} className="max-w-md mx-auto">
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Order ID (e.g., #12345)" 
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">
              Track
            </button>
          </div>
        </form>

        {orderStatus && (
          <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-slate-200 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-bold text-gray-900">{orderStatus.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                  orderStatus.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                  orderStatus.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {orderStatus.status}
                </span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">Last updated: {orderStatus.date}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const FAQSection = () => (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 flex items-center">
              <Info className="h-5 w-5 text-blue-500 mr-3" />
              {faq.q}
            </h3>
            <p className="mt-2 text-gray-600 ml-8">{faq.a}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-blue-50 rounded-2xl p-8 text-center">
        <h3 className="text-xl font-bold text-blue-900 mb-2">Still have questions?</h3>
        <p className="text-blue-700 mb-6">Our AI Bot is ready to help you 24/7. Look for the chat widget!</p>
        <div className="flex justify-center gap-4 text-blue-600">
          <span className="flex items-center"><Phone className="h-4 w-4 mr-2"/> 1-800-CLIQ-TRIX</span>
          <span className="flex items-center"><Mail className="h-4 w-4 mr-2"/> support@cliqtrix.com</span>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center mb-4">
            <Package className="h-6 w-6 text-blue-500 mr-2" />
            <span className="font-bold text-xl">CliqTrix</span>
          </div>
          <p className="text-gray-400 text-sm">
            Your one-stop shop for the latest gadgets and gear.
            Built for the Zoho Cliqtrix challenge.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li onClick={() => setActiveTab('home')} className="cursor-pointer hover:text-white">Shop</li>
            <li onClick={() => setActiveTab('track')} className="cursor-pointer hover:text-white">Track Order</li>
            <li onClick={() => setActiveTab('faq')} className="cursor-pointer hover:text-white">Support</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">SalesIQ Integration</h4>
          <p className="text-gray-400 text-sm mb-4">
            To enable the bot, paste your widget code in the index.html file (or layout.tsx).
          </p>
          <div className="flex items-center space-x-4">
            <MessageCircle className="text-blue-500 h-8 w-8" />
            <span className="text-xs text-gray-500">Bot Ready Status: Waiting for Script...</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-slate-800 text-center text-gray-500 text-sm">
        © 2024 CliqTrix Gadgets. All rights reserved.
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navigation />
      
      {activeTab === 'home' && (
        <>
          <Hero />
          <ProductGrid />
        </>
      )}

      {activeTab === 'track' && <TrackOrder />}
      {activeTab === 'faq' && <FAQSection />}

      <Footer />
    </div>
  );
}
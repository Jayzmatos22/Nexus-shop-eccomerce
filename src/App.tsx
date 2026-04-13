import { ShoppingCart } from 'lucide-react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';

// Páginas
import RegisterPage from './components/RegisterPage';
import LoginPage from './components/LoginPage';
import BankDataUser from './components/BankDataUser';
import ProfilePage from './components/ProfilePage';
import CartPage from './components/CartToBuy';
import Sidebar from './components/Sidebar';
import MainPageShop from './components/MainPageShop';
import InfoBankUser from './components/InfoBankPage';
import './App.css';


function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/cadastro' || location.pathname === '/dados-bancarios';

  const [cartCount, setCartCount] = useState(0);


  const updateCartCount = () => {
    const stringUser = localStorage.getItem("currentUser");
    if (stringUser) {
      const user = JSON.parse(stringUser);
      
      const totalItems = user.cart ? user.cart.length : 0; 
      setCartCount(totalItems);
    } else {
      setCartCount(0);
    }
  };


  useEffect(() => {
  
  window.addEventListener('cartUpdated', updateCartCount);
  return () => window.removeEventListener('cartUpdated', updateCartCount);
}, []);


  
  if (isAuthPage) {
    return (
      <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center">
        
        {/* Header */}
        <header className="w-full max-w-4xl top-bar-bg mx-auto flex justify-between items-center p-6 border-b mb-18 ">
          <h1 className="nameApp ml-5 text-4xl font-bold tracking-tight">
            NEXUS SHOP
          </h1>
          <ShoppingCart size={45} className="cart-icon hover:-translate-x-1.5 hover:-translate-y-2 transition-transform duration-900" />
        </header>

        {/* Main */}
        <main className="w-full px-4 flex justify-center items-start">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cadastro" element={<RegisterPage />} />
            
            <Route path="/dados-bancarios" element={<BankDataUser />} />
            
            {/* Captura qualquer rota não encontrada */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>

      </div>
    );
  }

  
  return (
    <>
      {/* A SUA SIDEBAR  */}
      <Sidebar />

      {/* RESTO DO SITE  */}
      <div className="min-h-screen bg-slate-950 flex flex-col transition-all duration-300 md:ml-64">
        
        {/* Header */}
        <header className="fixed top-0 right-0 md:left-64 h-20 bg-slate-900/80 backdrop-blur-sm border-b border-cyan-900 z-40 flex justify-end items-center px-8 shadow-sm">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate('/carrinho')} 
              className="relative text-slate-300 flex hover:text-cyan-400 transition-colors cursor-pointer items-center"
            >
              Ir para o carrinho
              <ShoppingCart size={30} />
              
              <span className="absolute -top-1 -right-2 bg-cyan-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg border border-slate-900">
                {/* 🚨 Trocamos o 0 pela variável que criamos: */}
                {cartCount > 99 ? '99+' : cartCount} 
              </span>
            </button>
          </div>

        </header>

        {/* CORPO DA PÁGINA */}
        <main className="w-full flex-1 p-6 pt-28 flex justify-center items-start">
          <Routes>
            <Route path="/dados-bancarios" element={<BankDataUser />} />
            <Route path="/carrinho" element={<CartPage />} />
            <Route path="/perfil" element={<ProfilePage />} />
            <Route path="/loja" element={<MainPageShop />} />
            <Route path="/info-bancaria" element={<InfoBankUser />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

// CONFIGURAÇÕES E ROTEADOR
export default function App() {
  return (
    <BrowserRouter>
      {/* Config do Toaster */}
      <Toaster 
        position="bottom-right" 
        reverseOrder={false} 
        toastOptions={{
          
          style: {
            marginBottom: '40px',
            marginRight: '20px',
            background: '#ca6a34',
            color: '#fff',
            border: '1px solid #ef4410',
            zIndex: 99999,
          },
          
          success: {
            style: {
              background: '#064e3b', 
              color: '#fff',
              border: '1px solid #10b981',
            },
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          
          error: {
            style: {
              background: '#7f1d1d', 
              color: '#fff',
              border: '1px solid #ef4444',
            },
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      {/* Chama o Layout */}
      <AppLayout />
      
    </BrowserRouter>
  );
}
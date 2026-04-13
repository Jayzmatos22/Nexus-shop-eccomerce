import { Store, ShoppingBag, User, BadgeDollarSign, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation(); // Serve para sabermos em qual página estamos e pintar o botão!

  // Não mostramos o menu lateral nas telas de Login e Cadastro
  if (location.pathname === '/login' || location.pathname === '/cadastro') {
    return null; 
  }

  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-cyan-900 flex flex-col p-4 fixed left-0 top-0">
      
      
      {/* Logo */}
      <div className="mb-25 mt-4 px-4">
        <h1 className="text-2xl sidebar-name tracking-tight">NEXUS <span className="text-cyan-500">SHOP</span></h1>
      </div>

      {/* Menu */}
      <nav className="flex flex-col flex-1 gap-10">
        <button
          onClick={() => navigate('/loja')}
          className={`flex items-center gap-3 text-lg font-medium bg-slate-800/30 text-white cursor-pointer px-4 py-3 rounded-full transition-colors ${
            location.pathname === '/loja' ? 'bg-cyan-500' : 'hover:bg-slate-700/50'
          }`}
        >
          <Store size={20} className='mainShopIcon'/>
          Loja
        </button>
        <button
          onClick={() => navigate('/perfil')}
          className={`flex items-center gap-3 text-lg font-medium bg-slate-800/30 cursor-pointer text-white px-4 py-3 rounded-full transition-colors ${
            location.pathname === '/perfil' ? 'bg-cyan-500' : 'hover:bg-slate-700/50'
          }`}
        >
          <User size={20} className='profileIcon'/>
          Perfil
        </button>
        <button
          onClick={() => navigate('/carrinho')}
          className={`flex items-center gap-3 text-lg font-medium bg-slate-800/30 cursor-pointer text-white px-4 py-3 rounded-full transition-colors ${
            location.pathname === '/carrinho' ? 'bg-cyan-500' : 'hover:bg-slate-700/50'
          }`}
        >
          <ShoppingBag size={20} className='cartShopIcon'/>
          Carrinho
        </button>

        <button
          onClick={() => navigate('/info-bancaria')}
          className={`flex items-center gap-3 text-lg font-medium bg-slate-800/30 cursor-pointer text-white px-4 py-3 rounded-full transition-colors ${
            location.pathname === '/info-bancaria' ? 'bg-cyan-500' : 'hover:bg-slate-700/50'
          }`}
        >
          <BadgeDollarSign size={20} className='bankDataIcon'/>
          Dados Bancários
        </button>

      </nav>
      <button
          onClick={() => {
            localStorage.removeItem('currentUser');
            navigate('/login');
          }}
          className="flex items-center gap-3 px-4 py-3 w-full text-white bg-slate-800/30 hover:bg-red-500/10 text-lg rounded-full transition-colors cursor-pointer"
        >
          <LogOut size={20} className='logOutIcon'/>
          Sair
        </button>

      

    </aside>
  );
}
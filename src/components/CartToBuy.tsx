import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';
import type { User, CartItem } from '../types/Types';

export default function CartPage() {
  
  const navigate = useNavigate();
  
  // Localstorage e cart.
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stringUser = localStorage.getItem("currentUser");
    if (stringUser) {
      const currentUser: User = JSON.parse(stringUser);
      return currentUser.cart || [];
    }
    return [];
  });

  // Total da compra (soma dos preços * quantidade)
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Usuário logado.
  useEffect(() => {
    if (!localStorage.getItem("currentUser")) {
      toast.error("Você precisa estar logado!");
      navigate('/login');
    }
  }, [navigate]);


  // Dados.
  const syncCartWithStorage = (newCart: CartItem[]) => {
    setCartItems(newCart); // Atualiza o visual da tela

    const stringUser = localStorage.getItem("currentUser");
    if (stringUser) {
      const currentUser: User = JSON.parse(stringUser);
      currentUser.cart = newCart;
      
      // Salva na sessão atual
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      // Salva no banco de dados geral
      const stringUsersList = localStorage.getItem("registeredUsers");
      if (stringUsersList) {
        let usersList: User[] = JSON.parse(stringUsersList);
        usersList = usersList.map((u: User) => u.email === currentUser.email ? currentUser : u);
        localStorage.setItem("registeredUsers", JSON.stringify(usersList));
      }
    }
  };

  // Funções de Controle de Quantidade e Remoção
  const handleIncrease = (id: string) => {
    const updatedCart = cartItems.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    syncCartWithStorage(updatedCart);
  };

  const handleDecrease = (id: string) => {
    const updatedCart = cartItems.map(item => 
      item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    );
    syncCartWithStorage(updatedCart);
  };

  const handleRemove = (id: string) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    syncCartWithStorage(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
    toast.success("Item removido do carrinho.");
  };

  // Função de Finalizar Compra
  const handleCheckout = () => {
    const stringUser = localStorage.getItem("currentUser");
    if (!stringUser) return;
    
    const currentUser: User = JSON.parse(stringUser);

    // REGRA DE NEGÓCIO: Tem cartão cadastrado?
    if (!currentUser.paymentInfo) {
      toast.error("Você precisa cadastrar um cartão antes de comprar!");
      navigate('/dados-bancarios');
      return;
    }

    toast.success("Compra finalizada no cartão com final **** " + currentUser.paymentInfo.cardNumber.slice(-4));
    
    syncCartWithStorage([]); 
  };


  // --- VISUAL DA TELA ---
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-8 pb-10">
      
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
        <ShoppingBag size={32} className="text-cyan-500" />
        <h1 className="text-3xl font-bold text-white tracking-tight">Meu Carrinho</h1>
      </div>

      {cartItems.length === 0 ? (
        // TELA DE CARRINHO VAZIO
        <div className="flex flex-col items-center justify-center bg-slate-900/50 border border-slate-800 rounded-xl p-12 gap-4">
          <ShoppingBag size={64} className="text-slate-600" />
          <h2 className="text-2xl font-medium text-slate-300">Seu carrinho está vazio.</h2>
          <p className="text-slate-500 text-center max-w-md">
            Parece que você ainda não adicionou nada. Que tal dar uma olhada na nossa vitrine?
          </p>
          <button 
            onClick={() => navigate('/loja')}
            className="mt-4 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Voltar para a Loja
          </button>
        </div>
      ) : (
        // TELA COM ITENS NO CARRINHO
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Coluna Esquerda: Lista de Produtos */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-sm relative">
                
                {/* Imagem do Produto */}
                <div className="w-32 h-32 bg-white rounded-lg p-2 flex shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain" />
                </div>

                {/* Dados do Produto */}
                <div className="flex flex-col flex-1 gap-2 w-full">
                  <h3 className="text-white font-medium text-lg leading-tight line-clamp-2">{item.name}</h3>
                  <span className="text-xl font-bold text-cyan-400">R$ {item.price.toFixed(2).replace('.', ',')}</span>
                  
                  {/* Controles de Quantidade */}
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
                      <button onClick={() => handleDecrease(item.id)} className="p-2 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer">
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center text-white font-medium">{item.quantity}</span>
                      <button onClick={() => handleIncrease(item.id)} className="p-2 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer">
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => handleRemove(item.id)}
                      className="flex items-center gap-1 text-red-400 hover:text-red-300 hover:bg-red-400/10 px-3 py-2 rounded-lg transition-colors cursor-pointer text-sm"
                    >
                      <Trash2 size={16} /> Remover
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Coluna Direita: Resumo da Compra */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col gap-6 sticky top-28">
              <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-4">Resumo do Pedido</h2>
              
              <div className="flex flex-col gap-3 text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.length} itens)</span>
                  <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between text-green-400">
                  <span>Frete Expresso</span>
                  <span>Grátis</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-slate-800 pt-4">
                <span className="text-lg font-medium text-white">Total</span>
                <span className="text-3xl font-bold text-cyan-400">R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
              >
                <CreditCard size={20} />
                Finalizar Compra
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
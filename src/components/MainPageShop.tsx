import { useState, useEffect } from 'react';
import { ShoppingCart, Star, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { fetchFakeStoreProducts, type FakeStoreProduct } from '../api/FakeShopApi';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/Types';
import type { CartItem } from '../types/Types';


export default function MainPageShop() {
  const [products, setProducts] = useState<FakeStoreProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    //  função async 
    const loadProducts = async () => {
      try {
        const data = await fetchFakeStoreProducts(); 
        setProducts(data);
      } catch (error) {
        console.error(error);
        toast.error("Erro ao carregar os produtos.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);


  // Carrinho de Compras.
  // 3. A Função do Carrinho Real (Padrão Sênior)
  const handleAddToCart = (product: FakeStoreProduct) => {
    // 1. Pega quem está logado
    const stringUser = localStorage.getItem("currentUser");
    if (!stringUser) {
      toast.error("Você precisa estar logado para comprar!");
      navigate('/login');
      return;
    }

    const currentUser: User = JSON.parse(stringUser);

    // 2. Se a gaveta "cart" não existir, a gente cria
    if (!currentUser.cart) {
      currentUser.cart = [];
    }

    // 3. Verifica se este produto JÁ ESTÁ no carrinho
    // Convertendo o ID para string porque a nossa interface de Product pede string, mas a API manda number
    const existingItemIndex = currentUser.cart.findIndex(item => item.id === String(product.id));

    if (existingItemIndex >= 0) {
      // 3.1 Se já existe, apenas aumentamos a quantidade!
      currentUser.cart[existingItemIndex].quantity += 1;
    } else {
      // 3.2 Se for novo, traduzimos o FakeStoreProduct para o nosso CartItem
      const newItem: CartItem = {
        id: String(product.id),     // API manda number, app usa string
        name: product.title,        // API manda title, app usa name
        price: product.price,
        description: product.description,
        category: product.category,
        stock: 10,                  // Inventamos um estoque fictício, já que a API não dá
        imageUrl: product.image,    // API manda image, app usa imageUrl
        quantity: 1                 // Primeira unidade!
      };
      
      // Adiciona o item formatado na lista
      currentUser.cart.push(newItem);
    }

    // 4. Salva a sessão atual de volta no LocalStorage
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // 5. Salva no banco de dados geral para não perder os dados
    const stringUsersList = localStorage.getItem("registeredUsers");
    if (stringUsersList) {
      let usersList: User[] = JSON.parse(stringUsersList);
      usersList = usersList.map((u: User) => u.email === currentUser.email ? currentUser : u);
      localStorage.setItem("registeredUsers", JSON.stringify(usersList));
    }

    // 6. Aviso visual de sucesso
    const shortTitle = product.title.length > 20 ? product.title.substring(0, 20) + '...' : product.title;
    toast.success(`"${shortTitle}" adicionado ao carrinho!`);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  if (isLoading) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center gap-4 text-cyan-500">
        <Loader2 size={48} className="animate-spin" />
        <h2 className="text-xl font-medium text-slate-300 animate-pulse">Carregando vitrine...</h2>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-8 pb-10">
      
      {/* Cabeçalho da Página */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">Produtos em Destaque</h1>
        <p className="text-slate-400">Aproveite as melhores ofertas escolhidas para você.</p>
      </div>

      {/* Grid de Produtos (1 coluna no mobile, 2 no tablet, 3 ou 4 no PC) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 flex flex-col group shadow-lg"
          >
            
            {/* Foto do Produto (Fundo branco para destacar as imagens reais) */}
            <div className="w-full h-56 bg-white p-6 flex items-center justify-center overflow-hidden">
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Informações do Produto */}
            <div className="p-5 flex flex-col flex-1 gap-3">
              
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-white font-medium line-clamp-2 text-sm leading-tight">
                  {product.title}
                </h3>
                <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded text-xs font-bold text-yellow-400 shrink-0">
                  <Star size={12} className="fill-yellow-400" />
                  {product.rating.rate}
                </div>
              </div>

              {/* Preço (Jogamos ele lá pro fundo usando mt-auto) */}
              <div className="mt-auto flex flex-col gap-4 pt-4 border-t border-slate-800">
                <span className="text-2xl font-bold text-cyan-400">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </span>

                <button 
                  onClick={() => handleAddToCart(product)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-cyan-500 text-white font-medium py-3 px-4 rounded-lg transition-colors cursor-pointer"
                >
                  <ShoppingCart size={18} />
                  Adicionar
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
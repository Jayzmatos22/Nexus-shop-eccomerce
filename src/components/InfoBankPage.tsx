import { useState, useEffect } from 'react';
import { Landmark, CreditCard } from 'lucide-react';
import type { User } from '../types/Types';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

export default function InfoBankUser() {
  const navigate = useNavigate();

  // 1. Pega o usuário logado
  const stringUser = localStorage.getItem("currentUser");
  const currentUser: User | null = stringUser ? JSON.parse(stringUser) : null;

  // 2. Trava de Segurança
  useEffect(() => {
    if (!currentUser) {
      toast.error("Faça login para acessar os dados bancários.");
      navigate('/login');
    }
  }, [currentUser, navigate]);

  // 3. ESTADOS DO CARTÃO.
  const [cardNumber, setCardNumber] = useState(currentUser?.paymentInfo?.cardNumber || "");
  const [cardName, setCardName] = useState(currentUser?.paymentInfo?.cardName || "");
  const [expiry, setExpiry] = useState(currentUser?.paymentInfo?.expiry || "");

  if (!currentUser) return null;

  // 4. Função para Salvar o Cartão no Banco
  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) return;

    // Validação básica
    if (cardNumber.length < 16 || cardName.trim() === "" || expiry.length < 5) {
      toast.error("Preencha todos os dados do cartão corretamente!");
      return;
    }

    
    const updatedUser: User = {
      ...currentUser,
      paymentInfo: {
        cardNumber: cardNumber,
        cardName: cardName,
        expiry: expiry
      }
    };

    // Salva o CLONE na sessão atual
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    // Salva o CLONE na lista geral
    const stringUsersList = localStorage.getItem("registeredUsers");
    if (stringUsersList) {
      let usersList: User[] = JSON.parse(stringUsersList);
      // Compara o ID e injeta o clone se for o utilizador certo
      usersList = usersList.map((u: User) => u.id === updatedUser.id ? updatedUser : u);
      localStorage.setItem("registeredUsers", JSON.stringify(usersList));
    }

    toast.success("Cartão cadastrado com sucesso!");
    
  };

  // 5. Textos visuais do cartão.
  const displayCardNumber = cardNumber || "XXXX XXXX XXXX XXXX";
  const displayCardName = cardName || "NOME DO TITULAR";
  const displayExpiry = expiry || "MM/AA";

  return (
    <div className="w-full mx-auto p-6 flex flex-col items-center">
      
      {/* CABEÇALHO */}
      <header className="w-full max-w-lg bg-slate-900 border border-slate-700 p-6 flex justify-center rounded-xl">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-4">
          Meus Dados Bancários
          <Landmark size={32} className="text-cyan-500" />
        </h2>
      </header>

      {/* ÁREA DO CARTÃO E FORMULÁRIO */}
      <main className="w-full max-w-1/2 bg-slate-900/70 border border-slate-700 p-6 mt-6 rounded-xl flex flex-col gap-8 items-center justify-center backdrop-blur-sm">
        
        
        <div className="relative w-full h-56 rounded-2xl p-6 text-white shadow-xl card-bg-style border border-slate-700 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:scale-105">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          
          <div className="flex justify-between items-center z-10">
            <CreditCard size={28} className="text-cyan-400" />
            <span className="text-xs font-bold tracking-widest text-slate-400 italic">CREDIT</span>
          </div>

          <div className="z-10 mt-4">
            <p className="text-2xl tracking-widest font-mono text-slate-100 shadow-black drop-shadow-md">
              {displayCardNumber}
            </p>
          </div>

          <div className="flex justify-between items-end z-10">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Titular do Cartão</span>
              <p className="text-sm font-medium tracking-widest uppercase truncate w-48">
                {displayCardName}
              </p>
            </div>
            
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Validade</span>
              <p className="text-sm font-medium tracking-wider">{displayExpiry}</p>
            </div>
          </div>
        </div>

        {/* O FORMULÁRIO DO CARTÃO */}
        <form onSubmit={handleSaveCard} className="flex flex-col gap-4 w-full border-t border-slate-700 pt-6">
          <h3 className="text-white font-bold mb-2 cursor-pointer">Atualizar dados</h3>
          
          <input
            type="text"
            placeholder="Número do Cartão"
            maxLength={19}
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border border-slate-700 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
          
          <input
            type="text"
            placeholder="Nome impresso no cartão"
            value={cardName}
            onChange={(e) => setCardName(e.target.value.toUpperCase())}
            className="w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border border-slate-700 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
          
          <input
            type="text"
            placeholder="Validade (MM/AA)"
            maxLength={5}
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border border-slate-700 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />

          <button type="submit" className="mt-2 bg-cyan-500 hover:bg-cyan-600 cursor-pointer text-white p-3 rounded-lg font-bold transition-colors shadow-lg shadow-cyan-500/20">
            Salvar Cartão
          </button>
        </form>

      </main>
    </div>
  );
}
// src/components/BankDataUser.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { PatternFormat } from 'react-number-format';
import type { User } from '../types/Types';

export default function BankDataUser() {
  const navigate = useNavigate();
  
  // Estados.
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const isCardExpired = (expiryDate: string) => {
    if (!expiryDate || expiryDate.length !== 5) return true;
    const [monthStr, yearStr] = expiryDate.split('/');
    
    const expMonth = parseInt(monthStr, 10);
    const expYear = parseInt(`20${yearStr}`, 10);

    if (expMonth < 1 || expMonth > 12) return true;

    const today = new Date();
    const currentMonth = today.getMonth() + 1; 
    const currentYear = today.getFullYear();

    if (expYear < currentYear) return true;
    
    if (expYear === currentYear && expMonth < currentMonth) return true;

    return false; 
  };

  const handleSaveBankData = (e: React.FormEvent) => {
    e.preventDefault();

    const name = cardName.trim();
    const isValidCardName = /^[\p{L}]+( [\p{L}]+)*$/u.test(name) && name.length >= 6;
    if (!isValidCardName) {
      toast.error("O nome no cartão é obrigatório e deve ter pelo menos 6 caracteres.");
      return;
    }

    const cleanCvv = cvv.replace(/\D/g, '');
    if (cardNumber.replace(/\s/g, '').length < 16) {
      toast.error("O cartão precisa ter 16 números.");
      return;
    }
    if (cleanCvv.length < 3) {
      toast.error("O CVV precisa ter 3 números.");
      return;
    }
    if (isCardExpired(expiry)) {
      toast.error("Este cartão está com a validade expirada ou inválida!");
      return; 
    }

    const stringCurrentUser = localStorage.getItem("currentUser");
    if (!stringCurrentUser) {
      toast.error("Erro fatal: Você não está logado.");
      navigate('/login');
      return;
    }

    // Usamos a interface User para garantir que o objeto está perfeito
    const loggedUser: User = JSON.parse(stringCurrentUser);

    // 3. Adiciona os dados bancários ao usuário
    loggedUser.paymentInfo = {
      cardNumber: `**** **** **** ${cardNumber.slice(-4)}`, // Mascara o cartão por segurança
      cardName: cardName,
      expiry: expiry
    };

    // 4. Salva a sessão atual do usuário
    localStorage.setItem("currentUser", JSON.stringify(loggedUser));

    // 5. A MÁGICA: Atualiza o banco geral sem destruir os outros cadastros
    const stringUsersList = localStorage.getItem("registeredUsers");
    if (stringUsersList) {
      let usersList: User[] = JSON.parse(stringUsersList);
      
      // Procura o usuário antigo e substitui pela versão nova com o cartão
      usersList = usersList.map((u: User) => u.email === loggedUser.email ? loggedUser : u);
      
      localStorage.setItem("registeredUsers", JSON.stringify(usersList));
    }

    // 6. Sucesso e redirecionamento
    toast.success("Cartão validado e salvo com sucesso!");
    navigate('/loja'); 
  };

  return (
    <div className="flex items-center flex-col gap-6 w-full max-w-md p-8 bg-slate-900/70 rounded-lg border border-blue-800 justify-center backdrop-blur-sm">
      
      <h1 className="text-white text-3xl tracking-tight border-b border-cyan-200 antialised"> Meus Dados Bancários</h1>
      
      <form onSubmit={handleSaveBankData} className="flex flex-col gap-4 w-full">
        <PatternFormat 
          format="#### #### #### ####"
          placeholder="Número do Cartão" 
          className="w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border-y outline-none transition-all duration-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500" 
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />
        
        <input 
          type="text" 
          placeholder="Nome no Cartão" 
          className="w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border-y outline-none transition-all duration-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500" 
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
        />
        
        <PatternFormat
          format="##/##" 
          mask="_" 
          placeholder="Validade (MM/AA)"
          className="w-full p-3 rounded-lg bg-slate-800/50 text-white hover:border-slate-500 focus:border-cyan-500 border-y outline-none transition-all duration-300"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)} 
        />
        
        <PatternFormat
          format="###" 
          type="text" 
          placeholder="CVV" 
          className="w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border-y outline-none transition-all duration-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500" 
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
        />

        <button 
          type="submit"
          className="w-full bg-cyan-500 hover:bg-cyan-600 cursor-pointer text-white p-3 rounded-lg transition-colors"
        >
          Salvar Dados Bancários
        </button>
        <button 
          type="button"
          className="w-full bg-red-500 hover:bg-red-900 cursor-pointer text-white p-2 rounded-lg transition-colors"
          onClick={() => navigate('/login')}
        >
          Voltar - Login
        </button>
     
      </form>
    </div>
  );
}
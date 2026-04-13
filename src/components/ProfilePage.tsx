import { UserCog } from 'lucide-react';
import type { User } from '../types/Types';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ProfilePage() {
    const navigate = useNavigate();

    // Usuário.
    const stringUser = localStorage.getItem("currentUser");
    const currentUser: User | null = stringUser ? JSON.parse(stringUser) : null;

    // Inputs JÁ PREENCHIDOS com os dados do usuário.
    const [name, setName] = useState(currentUser?.name || "");
    const [email, setEmail] = useState(currentUser?.email || "");
    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState("");


    // Evita usuário deslogado.
    useEffect(() => {
        if (!currentUser) {
        toast.error("Usuário não encontrado. Faça login novamente.");
        navigate('/login');
        }
    }, [currentUser, navigate]);
    if (!currentUser) return null;

    function updateCurrentUser(updatedUser: User) {
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    const stringUsersList = localStorage.getItem("registeredUsers");
    if (stringUsersList) {
      let usersList: User[] = JSON.parse(stringUsersList);
      //  Compara o ID, pois o email pode ter mudado!
      usersList = usersList.map((u: User) => u.id === updatedUser.id ? updatedUser : u);
      localStorage.setItem("registeredUsers", JSON.stringify(usersList));
    }
  }

  // Validação.
  const handleUpdate = (event: React.FormEvent) => {
    event.preventDefault();

    setNameError("");
    setEmailError("");
    let hasError = false;
    
    // Validação do Nome
    if (name.trim() === "" || name.length < 8) {
      setNameError("O nome é obrigatório e precisa ter pelo menos 8 caracteres.");
      hasError = true;
    }

    // Validação do Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Digite um email válido (ex: seu@email.com).");
      hasError = true;
    }

    // Validação de Email Único.
    const stringUsers = localStorage.getItem("registeredUsers");
    if (stringUsers !== null) {
      const usersList: User[] = JSON.parse(stringUsers);
      
      // Verifica se o email já existe, MAS ignora se for o próprio email atual do usuário
      const emailInUse = usersList.some((u: User) => u.email === email && u.id !== currentUser.id);
      
      if (emailInUse) {
        toast.error(`O e-mail "${email}" já está em uso por outra pessoa!`);
        setEmailError("Email indisponível.");
        hasError = true;
      }
    }

    if (hasError) return; 

    // Cria o clone do usuário com os dados novos
    const updatedUser: User = { ...currentUser, name, email };
    
    updateCurrentUser(updatedUser);
    toast.success("Dados atualizados com sucesso!");
  };

  // 6. Classes Dinâmicas de Erro (Aquele vermelho bonito)
  const baseInputClass = "w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border outline-none transition-all duration-300";
  const nameInputClass = nameError 
    ? `${baseInputClass} border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-red-500/5` 
    : `${baseInputClass} border-slate-700 hover:border-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500`;
  const emailInputClass = emailError 
    ? `${baseInputClass} border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-red-500/5` 
    : `${baseInputClass} border-slate-700 hover:border-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500`;

  return (
    <div className="w-full min-h-screen mx-auto p-6 flex flex-col items-center">
      
      {/* CABEÇALHO */}
      <header className="w-full max-w-lg bg-slate-900 border border-slate-700 p-6 flex justify-center rounded-xl">
        <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-4">
          Meus Dados Pessoais
          <UserCog size={32} className="text-cyan-500" />
        </h2>
      </header>

      {/* DADOS CADASTRADOS (Reflete o LocalStorage em tempo real após salvar) */}
      <div className="w-full max-w-lvh bg-slate-900/70 border border-slate-700 p-6 mt-6 rounded-xl flex flex-col gap-4 items-start justify-center backdrop-blur-sm">
        <h2 className="text-white text-lg border-b border-slate-700 pb-2 w-full">
          <span className="font-bold">Dados atuais:</span>
        </h2>
        <p className="text-white text-lg"><span className="font-bold text-cyan-500">E-mail:</span> {currentUser.email}</p>
        <p className="text-white text-lg"><span className="font-bold text-cyan-500">Nome:</span> {currentUser.name}</p>
      </div>

      {/* FORMULÁRIO DE EDIÇÃO */}
      <div className="w-full max-w-lvh bg-slate-900/70 border border-slate-700 p-6 mt-6 rounded-xl flex flex-col gap-4 items-start justify-center backdrop-blur-sm">
        <form onSubmit={handleUpdate} className="flex flex-col gap-4 w-full">
          <h2 className="text-white text-lg border-b border-slate-700 pb-2 w-full">
            <span className="font-bold cursor-pointer">Atualizar dados:</span>
          </h2>
          
          {/* Input Nome */}
          <div className="flex flex-col gap-1">
            <input
              type="text"
              placeholder="Novo nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)} 
              className={nameInputClass}
            />
            {nameError && <span className="text-red-400 text-sm">{nameError}</span>}
          </div>

          {/* Input Email */}
          <div className="flex flex-col gap-1">
            <input
              type="email"
              placeholder="Novo email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              className={emailInputClass}
            />
            {emailError && <span className="text-red-400 text-sm">{emailError}</span>}
          </div>

          <button type="submit" className="mt-2 bg-cyan-500 hover:bg-cyan-600 cursor-pointer text-white p-3 rounded-lg font-bold transition-colors shadow-lg shadow-cyan-500/20">
            Salvar Alterações
          </button>
        </form>
      </div>
      
    </div>
  );
}
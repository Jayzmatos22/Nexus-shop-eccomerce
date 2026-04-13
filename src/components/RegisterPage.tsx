import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';
import type { User } from '../types/Types';
export default function RegisterPageUser() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleRegister = (event: React.FormEvent) => {
    event.preventDefault();

    setNameError("");
    setEmailError("");
    setPasswordError("");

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

    // Validação da Senha
    if (password.length < 8) {
      setPasswordError("A senha deve ter no mínimo 8 caracteres.");
      hasError = true;
    }

    if (hasError) {
      return; 
    }
    // Testeconta123  testeconta5@gmail.com
    const stringUsers = localStorage.getItem("registeredUsers");
    let usersList = [];
    
    if (stringUsers !== null) {
      usersList = JSON.parse(stringUsers);
      const existEmail = usersList.some((user: User) => user.email === email);
      
      if (existEmail) {
        toast.error(`O e-mail "${email}" já está em uso!`);
        return; // Barra o cadastro!
      }
    }

    // Molde usuário.
    const newUser: User = {
      id: crypto.randomUUID(),
      name: name,
      email: email,
      password: password,
      balance: 0,
      itemsPurchased: [],
    };
    usersList.push(newUser);

    localStorage.setItem("registeredUsers", JSON.stringify(usersList));
    
    toast.success("Conta criada com sucesso! Faça seu login.");
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  let classOfEmail = "w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border outline-none transition-all duration-300 ";

  if (emailError !== "") {
    classOfEmail += "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-red-500/5";
  } else {
    classOfEmail += "border-slate-700 hover:border-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500";
  }

  return (
    <div className="flex items-center flex-col gap-3 w-full max-w-md p-8 bg-slate-900/70 rounded-lg border border-blue-800 justify-center backdrop-blur-sm">
      <h1 className="text-white text-3xl tracking-tight"> Registrar-se</h1>

      <form onSubmit={handleRegister} className="flex flex-col gap-4 w-full">
        
        {/* Input nome */}
        <div className="w-full">
          <input
            type="text"
            placeholder="Nome completo"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError) setNameError("");
            }}
            className={`w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border outline-none transition-all duration-300 ${
              nameError
                ? "border-red-500 focus:border-red-500 focus:ring-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                : "border-slate-700 hover:border-slate-500 focus:border-cyan-500"
            }`}
          />
          {nameError && <span className="text-red-500 text-sm mt-1 ml-1 font-bold block">{nameError}</span>}
        </div>

        {/* Input email */}
        <div className="w-full">
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError(''); 
            }}
            className={classOfEmail}
          />
          {emailError && <span className="text-red-500 text-sm mt-1 ml-1 font-bold block">{emailError}</span>}
        </div>

        {/* Input senha  */}
        <div className="w-full">
        <input 
          type="password" 
          placeholder="Senha" 
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (passwordError) setPasswordError('');
          }}
          className={`w-full p-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-400 border outline-none transition-all duration-300 ${
              passwordError
                ? "border-red-500 focus:border-red-500 focus:ring-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                : "border-slate-700 hover:border-slate-500 focus:border-cyan-500"
            }`}
          />
          {passwordError && <span className="text-red-500 text-sm mt-1 ml-1 font-bold block">{passwordError}</span>}
        </div>

        <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer mt-2">
          Criar Conta
        </button>
        <button 
          type="button" 
          onClick={() => navigate('/login')} 
          className="bg-red-500/50 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full cursor-pointer transition-colors"
        >
          Já tem uma conta? Fazer Login
        </button>
      </form>
    </div>
  )
}
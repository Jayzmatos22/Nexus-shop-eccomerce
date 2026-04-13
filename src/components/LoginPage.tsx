import { useState } from 'react'; 
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import type { User } from '../types/Types';

export default function LoginPageUser() {
  const navigate = useNavigate();
  
  // MEMÓRIA PARA O LOGIN
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();

    // Acesso dados login.
    const stringUsers = localStorage.getItem("registeredUsers");

    if (!stringUsers) {
        toast.error("Nenhum usuário encontrado. Faça o cadastro primeiro!");
        return;
    }

    // Busca usuário.
    const usersList: User[] = JSON.parse(stringUsers);
    const foundUser = usersList.find((user: User) => user.email === email);
    if (!foundUser) {
      toast.error("E-mail não cadastrado!");
      return;
    }

    // Senha
    if (foundUser.password !== password) {
      toast.error("Senha incorreta!");
      return;
    }

    // Acesso concedido se email e senha baterem com o que foi salvo no localStorage.
    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    toast.success(`Bem-vindo(a) de volta, ${foundUser.name}!`);

    setTimeout(() => {
      if (foundUser.paymentInfo) {
        navigate('/loja');
      } else {
        navigate('/dados-bancarios');
      }
    }, 1500);
  };

  return (
    <div className="flex items-center flex-col gap-6 w-full max-w-md p-8 bg-slate-900/70 rounded-lg border border-blue-800 justify-center backdrop-blur-sm">
        <h1 className="text-white text-3xl tracking-tight border-b border-cyan-200 antialised"> Fazer Login</h1>
        
        <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full">
          
          
          <input 
            id="email" 
            type="email" 
            placeholder="Email" 
            className="w-full p-3 rounded-lg bg-slate-800/50 text-white hover:border-slate-500 focus:border-cyan-500 border-y outline-none transition-all duration-300" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          
          <input 
            id="password" 
            type="password" 
            placeholder="Senha" 
            className="w-full p-3 rounded-lg bg-slate-800/50 text-white hover:border-slate-500 focus:border-cyan-500 border-y outline-none transition-all duration-300" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">
            Acessar Conta
          </button>
          
          <button 
            type="button" 
            onClick={() => navigate('/cadastro')} 
            className="bg-red-500/50 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full cursor-pointer transition-colors"
          >
            Ainda não possui uma conta? Registrar-se
          </button>
        </form>
      </div>
  )
}
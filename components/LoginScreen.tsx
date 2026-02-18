
import React, { useState } from 'react';
import { Logo } from './Logo';
import { CameraIcon } from './IconComponents';

interface LoginScreenProps {
  onLogin: (email: string, pass: string) => Promise<string | null>;
  onGoToInspectionLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onGoToInspectionLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    const errorMessage = await onLogin(email, password);
    if (errorMessage) {
      // Translate Supabase errors to user-friendly messages
      switch (errorMessage) {
          case 'Invalid API key':
              setError('Erro de Configuração: A chave de API do Supabase é inválida. Verifique o arquivo supabaseClient.ts.');
              break;
          case 'Email not confirmed':
              setError('Seu email ainda não foi confirmado. Por favor, verifique sua caixa de entrada.');
              break;
          case 'Email logins are disabled':
              setError('O login por email está desativado. Contate o suporte técnico.');
              break;
          case 'Invalid login credentials':
              setError('Email ou senha inválidos. Por favor, tente novamente.');
              break;
          default:
              setError('Ocorreu um erro inesperado ao tentar fazer login.');
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 p-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-800 rounded-xl shadow-2xl border border-slate-700 p-8">
          <div className="max-w-xs mx-auto mb-8">
            <Logo textColor="white"/>
          </div>

          <h1 className="text-2xl font-bold text-center text-white mb-2">
            Acesso ao Gerenciador
          </h1>
          <p className="text-center text-slate-300 mb-8">
            Faça login para continuar.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="solar.edy.energia@gmail.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300"
              >
                Senha
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="********"
                />
              </div>
            </div>

            {error && <p className="text-sm text-red-400 text-center">{error}</p>}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:bg-blue-400"
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </button>
            </div>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-700" />
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="bg-slate-800 px-2 text-slate-400">Ou</span>
            </div>
          </div>
            
          <div>
            <button
                type="button"
                onClick={onGoToInspectionLogin}
                className="w-full flex justify-center items-center py-3 px-4 border border-slate-600 rounded-md shadow-sm text-sm font-medium text-slate-300 bg-transparent hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
            >
                <CameraIcon className="w-5 h-5 mr-2 text-slate-400"/>
                Acesso da Equipe de Vistoria
            </button>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} Solar Edy - Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  );
};

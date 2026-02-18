
import React, { useState } from 'react';
import { Logo } from './Logo';
import { CameraIcon } from './IconComponents';

interface InspectionLoginScreenProps {
  onLogin: (user: string, pass: string) => Promise<string | null>;
  onGoToAdminLogin: () => void;
}

export const InspectionLoginScreen: React.FC<InspectionLoginScreenProps> = ({ onLogin, onGoToAdminLogin }) => {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    const errorMessage = await onLogin(user, password);
    if (errorMessage) {
        // Translate Supabase errors to user-friendly messages
        switch (errorMessage) {
            case 'Invalid API key':
                setError('Erro de Configuração: A chave de API do Supabase é inválida.');
                break;
            case 'Email not confirmed':
                setError('O email do usuário de vistoria não foi confirmado. Verifique o painel do Supabase.');
                break;
            case 'Invalid login credentials':
                setError("Usuário ou senha inválidos. Verifique se a conta 'vistoria' foi criada corretamente no Supabase.");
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

          <div className="flex justify-center items-center text-center mb-8">
             <CameraIcon className="w-8 h-8 text-slate-400 mr-3"/>
             <div>
                <h1 className="text-2xl font-bold text-white">
                    Portal de Vistoria
                </h1>
                <p className="text-slate-300">
                    Acesso para equipes de campo.
                </p>
             </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="user"
                className="block text-sm font-medium text-slate-300"
              >
                Usuário
              </label>
              <div className="mt-1">
                <input
                  id="user"
                  name="user"
                  type="text"
                  autoComplete="username"
                  required
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="vistoria"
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
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-600 hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors disabled:bg-slate-500"
              >
                {isLoading ? 'Acessando...' : 'Acessar'}
              </button>
            </div>
          </form>
          <div className="mt-6 text-center">
            <button
                onClick={onGoToAdminLogin}
                className="text-sm font-medium text-blue-500 hover:text-blue-400"
            >
                &larr; Voltar para o login de Administrador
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

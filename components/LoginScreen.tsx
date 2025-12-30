import React, { useState } from 'react';
import { Lock, Loader2, ArrowRight } from 'lucide-react';
import { verifyUser } from '../services/authService';

interface LoginScreenProps {
  onLoginSuccess: (code: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) return;

    setIsLoading(true);
    setError(false);

    try {
      const isValid = await verifyUser(input);
      if (isValid) {
        onLoginSuccess(input);
      } else {
        setError(true);
        // Remove shake class after animation completes to allow re-shake
        setTimeout(() => setError(false), 500);
      }
    } catch (err) {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-slate-900">
      {/* Abstract Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      {/* Glass Modal */}
      <div className="relative z-10 w-full max-w-md">
        <div className={`bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl flex flex-col items-center ${error ? 'animate-shake border-red-500/50' : ''} transition-all duration-300`}>
          
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner ring-1 ring-white/20">
            <Lock className="w-8 h-8 text-white/80" />
          </div>

          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">MobilePro</h1>
          <p className="text-white/50 text-center mb-8 text-sm">
            Área exclusiva para alunos. Digite seu e-mail ou código VIP.
          </p>

          <form onSubmit={handleLogin} className="w-full space-y-4">
            <div className="relative group">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="E-mail ou Código (Ex: ALUNO-VIP)"
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verificando...</span>
                </>
              ) : (
                <>
                  <span>Acessar Laboratório</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
          
          <div className="mt-6 text-xs text-white/20 text-center">
            Secured by Hotmart Integration Protocol
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
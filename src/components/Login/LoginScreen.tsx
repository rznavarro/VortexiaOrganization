import React, { useState } from 'react';
import { BarChart3, AlertCircle, Loader } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const LoginScreen: React.FC = () => {
  const [userCode, setUserCode] = useState('');
  const [error, setError] = useState('');
  const { login, state } = useApp();

  const exampleCodes = ['VX001', 'VX002', 'VX003', 'VX004', 'VX005'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!userCode.trim()) {
      setError('Por favor, ingresa tu código de usuario');
      return;
    }

    const success = await login(userCode);
    if (!success) {
      setError('Código de usuario inválido. Verifica tu código e intenta nuevamente.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 rounded-3xl backdrop-blur-sm mb-4">
            <BarChart3 size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            VORTEXIA
          </h1>
          <p className="text-blue-100 text-lg">
            Sistema de Gestión de Ventas
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white border-opacity-20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="userCode" className="block text-white text-sm font-medium mb-2">
                Código de Usuario
              </label>
              <input
                type="text"
                id="userCode"
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                placeholder="Ej: VX001"
                className="w-full px-4 py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 focus:border-transparent transition-all"
                disabled={state.isLoading}
              />
            </div>

            {error && (
              <div className="flex items-center space-x-2 text-red-200 bg-red-500 bg-opacity-20 p-3 rounded-lg">
                <AlertCircle size={16} />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={state.isLoading}
              className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 backdrop-blur-sm border border-white border-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {state.isLoading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  <span>Iniciando Sesión...</span>
                </>
              ) : (
                <span>Iniciar Sesión</span>
              )}
            </button>
          </form>

          {/* Example Codes */}
          <div className="mt-8 pt-6 border-t border-white border-opacity-20">
            <p className="text-blue-200 text-sm mb-3 text-center">
              Códigos de prueba disponibles:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {exampleCodes.map((code) => (
                <button
                  key={code}
                  onClick={() => setUserCode(code)}
                  className="px-3 py-1 bg-white bg-opacity-10 text-blue-100 rounded-lg text-xs hover:bg-opacity-20 transition-colors border border-white border-opacity-20"
                  disabled={state.isLoading}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
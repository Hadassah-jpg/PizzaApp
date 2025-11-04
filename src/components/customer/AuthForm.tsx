import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Lock, Mail, User } from 'lucide-react';

interface AuthFormProps {
  onNavigate: (page: string) => void;
}

export function AuthForm({ onNavigate }: AuthFormProps) {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const success = login(formData.email, formData.password);
      if (success) {
        onNavigate('home');
      } else {
        setError('Credenciales inválidas');
      }
    } else {
      if (!formData.name) {
        setError('Por favor ingresa tu nombre');
        return;
      }
      const success = register(formData.email, formData.password, formData.name);
      if (success) {
        onNavigate('home');
      } else {
        setError('Error al registrar');
      }
    }
  };

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-6">
        <div className="text-center mb-6">
          <h2 className="mb-2">{isLogin ? 'Iniciar Sesión' : 'Registrarse'}</h2>
          <p className="text-gray-600 text-sm">
            {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-orange-600 hover:text-orange-700 active:underline"
            >
              {isLogin ? 'Regístrate' : 'Inicia Sesión'}
            </button>
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block mb-2 text-sm">Nombre</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
                  placeholder="Tu nombre"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block mb-2 text-sm">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
                placeholder="tu@email.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 active:scale-95 text-white py-3.5 rounded-full transition-all shadow-lg"
          >
            {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-center text-gray-600 mb-3 text-sm">Cuentas de prueba:</p>
          <div className="space-y-2 text-xs">
            <div className="bg-gray-50 p-3 rounded-xl">
              <p><strong>Cliente:</strong> juan@example.com</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl">
              <p><strong>Admin:</strong> admin@pizzeria.com</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl">
              <p><strong>Super Admin:</strong> superadmin@pizzeria.com</p>
            </div>
            <p className="text-gray-500 text-center pt-2">Contraseña para todas: password</p>
          </div>
        </div>
      </div>
    </div>
  );
}

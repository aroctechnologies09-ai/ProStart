import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from './Logo';
import { Plus, User, Building } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-300 via-cyan-300 to-blue-300 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Logo />
        
        <div className="space-y-4">
          <motion.button
            onClick={() => navigate('/register-student')}
            className="w-full bg-white text-emerald-700 px-6 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:bg-emerald-50 transition-all duration-300 flex items-center justify-center space-x-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <User size={20} />
            <span>Registrarse como estudiante</span>
          </motion.button>
          
          <motion.button
            onClick={() => navigate('/register-company')}
            className="w-full bg-white text-emerald-700 px-6 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:bg-emerald-50 transition-all duration-300 flex items-center justify-center space-x-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Building size={20} />
            <span>Registrarse como empresa</span>
          </motion.button>
          
          <motion.div
            className="text-center text-white/90 py-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="mr-2">¿Ya tienes cuenta?</span>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-white font-medium hover:underline"
            >
              {isLogin ? 'Volver al registro' : 'Iniciar sesión'}
            </button>
          </motion.div>

          {isLogin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <button
                onClick={() => navigate('/login-student')}
                className="w-full bg-white/20 text-white px-6 py-3 rounded-xl backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                Iniciar como estudiante
              </button>
              <button
                onClick={() => navigate('/login-company')}
                className="w-full bg-white/20 text-white px-6 py-3 rounded-xl backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                Iniciar como empresa
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
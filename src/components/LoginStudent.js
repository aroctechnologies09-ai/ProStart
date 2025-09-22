import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PasswordInput from './PasswordInput';
import { ArrowLeft, Mail, Lock } from 'lucide-react';
import { supabase } from '../supabaseClient'; // ajusta la ruta si es necesario
import bcrypt from 'bcryptjs';


const LoginStudent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Buscar estudiante por correo
    const { data, error, status } = await supabase
      .from('students')
      .select('*')
      .eq('email', formData.email)
      .single();

    if (error || !data || status === 406) {
      alert('Correo no registrado');
      return;
    }

    // Verificar contraseña
    const passwordMatch = formData.password === data.password;
    // const passwordMatch = await bcrypt.compare(formData.password, data.password); // si usas bcrypt

    if (!passwordMatch) {
      alert('Contraseña incorrecta');
      return;
    }

    // Autenticación exitosa
    console.log('Estudiante autenticado:', data);
    navigate('/dashboard-student');
  } catch (err) {
    console.error('Error al iniciar sesión:', err.message);
    alert('Hubo un problema. Intenta de nuevo.');
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-cyan-100 to-blue-100 p-4">
      <motion.div
        className="max-w-md mx-auto mt-8"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 mb-6 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Volver</span>
        </button>

        <motion.div
          className="bg-white rounded-3xl p-8 shadow-2xl"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Inicia sesión como estudiante</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Mail size={16} />
                <span>Correo institucional</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Lock size={16} />
                <span>Contraseña</span>
              </label>
              <PasswordInput
                placeholder="Tu contraseña"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Iniciar sesión
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginStudent;
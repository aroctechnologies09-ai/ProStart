import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PasswordInput from './PasswordInput';
import FileInput from './FileInput';
import UniversityDropdown from './UniversityDropdown';
import CheckboxTerms from './CheckboxTerms';
import { ArrowLeft, User, Phone, Mail, Book, FileText, Lock } from 'lucide-react';
import { supabase } from '../supabaseClient'; // ajusta la ruta si es necesario


const RegisterStudent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    university: '',
    career: '',
    cv: null,
    password: '',
    terms: false
  });

  const handleSubmit = async (e) => {
  e.preventDefault();

  // Validación básica
  if (!formData.terms || !formData.cv) {
    alert('Acepta términos y sube CV');
    return;
  }

  try {
    // 1️⃣ Subir el archivo CV a Supabase Storage
    const fileExt = formData.cv.name.split('.').pop(); // ej: pdf
    const fileName = `${Date.now()}-${formData.cv.name.replace(/\s+/g, '_')}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
  .from('student-cvs')
  .upload(fileName, formData.cv, { upsert: true });


    if (formData.cv.size > 5 * 1024 * 1024) {
  alert('El archivo excede el límite de 5MB');
  return;
}


    // 2️⃣ Obtener la URL pública del archivo
    const { data: publicUrlData } = supabase.storage
      .from('student-cvs')
      .getPublicUrl(fileName);

    const cvUrl = publicUrlData.publicUrl;

    // 3️⃣ Insertar los datos en la tabla "students"
    const { error: insertError } = await supabase
  .from('students')
  .insert([
    {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      university: formData.university,
      career: formData.career,
      password: formData.password,
      cv_url: cvUrl,
    },
  ]);


    if (insertError) {
  console.error('Error al insertar:', insertError);
  alert('No se pudo guardar el registro');
  return;
}


    // 4️⃣ Navegar al dashboard
    console.log('Estudiante registrado:', formData);
    navigate('/dashboard-student');
  } catch (error) {
    console.error('Error al registrar estudiante:', error.message);
    alert('Hubo un problema al registrar. Intenta de nuevo.');
  }
};


  const handleFileChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.files[0] });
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
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Regístrate como estudiante</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <User size={16} />
                <span>Nombre completo</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Phone size={16} />
                <span>Número de teléfono</span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                required
              />
            </div>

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
                <Book size={16} />
                <span>Universidad</span>
              </label>
              <UniversityDropdown
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <FileText size={16} />
                <span>Carrera</span>
              </label>
              <input
                type="text"
                value={formData.career}
                onChange={(e) => setFormData({ ...formData, career: e.target.value })}
                className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                required
              />
            </div>

            <FileInput
              label="CV"
              onChange={(e) => handleFileChange(e, 'cv')}
              accept=".pdf,.doc,.docx"
              fileName={formData.cv?.name}
            />


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Lock size={16} />
                <span>Contraseña</span>
              </label>
              <PasswordInput
                placeholder="Crea una contraseña segura"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <CheckboxTerms
              checked={formData.terms}
              onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
            />

            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Registrarse
            </motion.button>
          </form>

          <div className="mt-6 p-4 bg-gray-100 rounded-xl text-center text-sm text-gray-500">
            Aquí iría la publicidad de Google AdSense después del registro.
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default RegisterStudent;
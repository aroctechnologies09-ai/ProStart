import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PasswordInput from './PasswordInput';
import FileInput from './FileInput';
import CheckboxTerms from './CheckboxTerms';
import { ArrowLeft, Building2, MapPin, FileText, Lock } from 'lucide-react';
import { supabase } from '../supabaseClient'; // ajusta la ruta si es necesario
import bcrypt from 'bcryptjs';



const RegisterCompany = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    fiscalProof: null,
    password: '',
    terms: false
  });


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.terms) {
      alert('Debes aceptar los términos');
      return;
    }

    if (!formData.fiscalProof || formData.fiscalProof.size === 0) {
      alert('El archivo está vacío o no se seleccionó');
      return;
    }

    if (formData.fiscalProof.size > 5 * 1024 * 1024) {
      alert('El archivo excede el límite de 5MB');
      return;
    }

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
if (!allowedTypes.includes(formData.fiscalProof.type)) {
  alert('Tipo de archivo no permitido. Solo se aceptan PDF, JPG o PNG.');
  return;
}



    try {
      // 1️⃣ Subir archivo fiscal al bucket
      const fileExt = formData.fiscalProof.name.split('.').pop();
      const fileName = `${Date.now()}-${formData.fiscalProof.name}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('company-docs')
        .upload(fileName, formData.fiscalProof, { upsert: true });



      if (uploadError) {
        console.error('Error al subir archivo:', uploadError);
        alert('No se pudo subir el archivo. Revisa la consola para más detalles.');
        return;
      }



      // 2️⃣ Obtener URL pública del archivo
      const { data: publicUrlData } = supabase.storage
        .from('company-docs')
        .getPublicUrl(fileName);

      const fiscalUrl = publicUrlData?.publicUrl;

      if (!fiscalUrl) {
        console.error('No se pudo generar la URL pública del archivo');
        alert('Error al generar la URL del archivo');
        return;
      }


      // 3️⃣ Insertar datos en la tabla "companies"
      const hashedPassword = await bcrypt.hash(formData.password, 10);
      const { error: insertError } = await supabase
        .from('companies')
        .insert([
          {
            name: formData.name,
            location: formData.location,
            password: hashedPassword, // ✅ ya encriptada
            fiscal_url: fiscalUrl,
          },
        ]);


      if (insertError) throw insertError;

      console.log('Empresa registrada:', formData);
      navigate('/dashboard-company');
    } catch (error) {
      console.error('Error al registrar empresa:', error.message);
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
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Regístrate como empresa</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Building2 size={16} />
                <span>Nombre de la empresa</span>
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
                <MapPin size={16} />
                <span>Ubicación de la empresa</span>
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                required
              />
            </div>

            <FileInput
              label="Constancia de Situación Fiscal (SAT)"
              onChange={(e) => handleFileChange(e, 'fiscalProof')}
              accept=".pdf,.jpg,.png"
              fileName={formData.fiscalProof?.name}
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
        </motion.div>
      </motion.div>
    </div>
  );
};

export default RegisterCompany;
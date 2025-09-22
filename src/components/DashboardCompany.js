import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Trash2, LogOut, Briefcase } from 'lucide-react';
import { mockVacancies, mockCompanies } from '../mock/vacancies';
import NewVacancyForm from './NewVacancyForm';

const DashboardCompany = () => {
  const navigate = useNavigate();
  const [vacancies, setVacancies] = useState(mockVacancies);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [currentCompany] = useState(mockCompanies[0] || { name: 'Mi Empresa' });

  const filteredVacancies = vacancies.filter(vacancy =>
    vacancy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vacancy.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    setVacancies(vacancies.filter(v => v.id !== id));
  };

  const handleAddVacancy = (newVacancy) => {
    setVacancies([newVacancy, ...vacancies]);
    setShowForm(false);
    alert('Vacante subida exitosamente');
  };

  const handleLogout = () => {
    navigate('/');
  };

  if (showForm) {
    return <NewVacancyForm onAdd={handleAddVacancy} onCancel={() => setShowForm(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-cyan-100 to-blue-100 p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-white rounded-3xl p-6 shadow-xl mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Bienvenido, {currentCompany.name}</h1>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium"
          >
            <LogOut size={20} />
            <span>Salir</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl mb-6">
          <motion.button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <Plus size={20} />
            <span>Nueva oferta</span>
          </motion.button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <div className="flex items-center space-x-2 mb-6">
            <Search size={20} className="text-gray-500" />
            <input
              type="text"
              placeholder="Buscar vacante específica..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div className="space-y-4">
            {filteredVacancies.length > 0 ? (
              filteredVacancies.map((vacancy) => (
                <motion.div
                  key={vacancy.id}
                  className="bg-gray-50 rounded-2xl p-6 border-l-4 border-emerald-500"
                  whileHover={{ y: -2 }}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800">{vacancy.title}</h3>
                      <p className="text-gray-600 mt-1">{vacancy.description}</p>
                      <p className="text-sm text-emerald-600 mt-2">RH: {vacancy.rhEmail}</p>
                    </div>
                    <motion.button
                      onClick={() => handleDelete(vacancy.id)}
                      className="text-red-500 hover:text-red-600 ml-4"
                      whileTap={{ scale: 0.9 }}
                    >
                      <Trash2 size={20} />
                    </motion.button>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No hay vacantes que coincidan.</p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardCompany;
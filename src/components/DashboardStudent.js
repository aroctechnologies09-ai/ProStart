import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, User, LogOut, Briefcase } from 'lucide-react';
import { mockVacancies } from '../mock/vacancies';
import VacancyCard from './VacancyCard';
import ProfileStudent from './ProfileStudent';

const DashboardStudent = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('vacancies');
  const [searchTerm, setSearchTerm] = useState('');
  const [vacancies] = useState(mockVacancies);
  const [currentStudent] = useState({ name: 'Juan Pérez', email: 'juan@uni.edu', phone: '1234567890', cv: 'cv.pdf' });

  const filteredVacancies = vacancies.filter(vacancy =>
    vacancy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vacancy.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLogout = () => {
    navigate('/');
  };

  const handleApply = (vacancy) => {
    const emailBody = `Que tal, soy ${currentStudent.name} y busco una oportunidad en su empresa. Adjunto mi CV. Teléfono: ${currentStudent.phone}`;
    console.log('Enviando a:', vacancy.rhEmail, emailBody, currentStudent.cv);
    
    alert('Mostrando anuncio... (simulado)');
    alert(`Correo enviado con éxito a ${vacancy.rhEmail}`);
  };

  if (activeTab === 'profile') {
    return <ProfileStudent student={currentStudent} onLogout={handleLogout} onBack={() => setActiveTab('vacancies')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-cyan-100 to-blue-100">
      <motion.div
        className="bg-white shadow-lg rounded-b-3xl p-4 flex justify-around items-center fixed top-0 left-0 right-0 mx-4 mt-4 z-10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={() => setActiveTab('vacancies')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-2xl font-medium transition-colors ${activeTab === 'vacancies' ? 'bg-emerald-100 text-emerald-600' : 'text-gray-600'}`}
        >
          <Briefcase size={20} />
          <span>Vacantes</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-2xl font-medium transition-colors ${activeTab === 'profile' ? 'bg-emerald-100 text-emerald-600' : 'text-gray-600'}`}
        >
          <User size={20} />
          <span>Perfil</span>
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 px-4 py-2 rounded-2xl font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} />
          <span>Salir</span>
        </button>
      </motion.div>

      <div className="pt-32 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Ofertas de prácticas</h1>

          <div className="bg-white rounded-3xl p-6 shadow-xl mb-6">
            <div className="flex items-center space-x-2">
              <Search size={20} className="text-gray-500" />
              <input
                type="text"
                placeholder="Buscar vacante específica..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          <div className="space-y-6">
            {filteredVacancies.length > 0 ? (
              filteredVacancies.map((vacancy) => (
                <VacancyCard
                  key={vacancy.id}
                  vacancy={vacancy}
                  onApply={handleApply}
                />
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No hay vacantes que coincidan. Intenta otra búsqueda.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardStudent;
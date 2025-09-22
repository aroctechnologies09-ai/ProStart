import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const CheckboxTerms = ({ checked, onChange }) => {
  return (
    <label className="flex items-center space-x-3 cursor-pointer">
      <motion.div
        className={`w-5 h-5 border-2 rounded ${checked ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'} flex items-center justify-center`}
        onClick={() => onChange({ target: { checked: !checked } })}
        whileTap={{ scale: 0.95 }}
      >
        {checked && <Check size={16} className="text-white" />}
      </motion.div>
      <span className="text-sm text-gray-600">
        Acepto los{' '}
        <a href="http://localhost:3001/" className="text-emerald-600 hover:underline font-medium">
          términos y condiciones
        </a>
      </span>
    </label>
  );
};

export default CheckboxTerms;
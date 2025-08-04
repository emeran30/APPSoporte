import React from 'react';
import { motion } from 'framer-motion';
import { Hospital, LifeBuoy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = ({ totalTickets = 0, openTickets = 0 }) => {
  return (
    <motion.div
      className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 mb-8 shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex items-center gap-4">
        <motion.div
          className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Hospital className="w-8 h-8 text-white" />
        </motion.div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Soporte Carrión
          </h1>
          <p className="text-gray-500 font-medium">Gestiona tus incidencias hospitalarias</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
        <motion.div
          className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <LifeBuoy className="w-5 h-5 text-blue-600" />
          <span className="text-blue-700 font-semibold">Tickets Abiertos: {openTickets}</span>
        </motion.div>
        <Link to="/new-ticket">
          <motion.button
            className="px-6 py-3 rounded-2xl font-semibold transition-all duration-300 bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-lg hover:shadow-xl hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Crear Nuevo Ticket
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

export default Header;
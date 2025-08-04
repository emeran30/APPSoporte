import React from 'react';
import { motion } from 'framer-motion';
import TicketForm from '../components/TicketForm';
import { generateUniqueId } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';

const NewTicketPage = ({ setTickets }) => {
  const navigate = useNavigate();

  const handleAddTicket = (newTicketData) => {
    const newTicket = {
      id: generateUniqueId(),
      createdAt: new Date(),
      ...newTicketData
    };
    setTickets(prevTickets => [newTicket, ...prevTickets]);
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 mb-8 shadow-xl"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Crear Nuevo Ticket de Soporte</h2>
      <TicketForm onSubmit={handleAddTicket} />
    </motion.div>
  );
};

export default NewTicketPage;
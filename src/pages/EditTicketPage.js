import React from 'react';
import { motion } from 'framer-motion';
import TicketForm from '../components/TicketForm';
import { useParams, useNavigate } from 'react-router-dom';

const EditTicketPage = ({ tickets, setTickets }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const ticketToEdit = tickets.find(ticket => ticket.id === id);

  if (!ticketToEdit) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-red-500 font-bold text-xl mt-10"
      >
        Ticket no encontrado. ¡Quizás se escapó!
      </motion.div>
    );
  }

  const handleUpdateTicket = (updatedTicketData) => {
    setTickets(prevTickets =>
      prevTickets.map(ticket =>
        ticket.id === id ? { ...ticket, ...updatedTicketData } : ticket
      )
    );
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 mb-8 shadow-xl"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Editar Ticket de Soporte</h2>
      <TicketForm onSubmit={handleUpdateTicket} initialData={ticketToEdit} isEdit={true} />
    </motion.div>
  );
};

export default EditTicketPage;
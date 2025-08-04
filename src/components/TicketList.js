import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Inbox, Smile, Filter } from 'lucide-react';
import TicketItem from './TicketItem';

const TicketList = ({
  tickets = [],
  onUpdateTicketStatus = () => {},
  onDeleteTicket = () => {},
  filter = 'all',
  onFilterChange = () => {}
}) => {
  const filterButtons = [
    { key: 'all', label: 'Todos' },
    { key: 'open', label: 'Abiertos' },
    { key: 'pending', label: 'Pendientes' },
    { key: 'closed', label: 'Cerrados' }
  ];

  if (tickets.length === 0) {
    return (
      <motion.div
        className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-12 text-center shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
        >
          <Inbox className="w-12 h-12 text-blue-500" />
        </motion.div>

        <motion.h3
          className="text-2xl font-bold text-gray-800 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          ¡Todo en orden!
        </motion.h3>

        <motion.p
          className="text-gray-500 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          No hay tickets para mostrar con el filtro actual.
        </motion.p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        className="flex items-center gap-3 mb-4 bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-3 shadow-sm"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Filter className="w-5 h-5 text-gray-500" />
        <h2 className="text-lg font-bold text-gray-800">Filtrar Tickets:</h2>
        <div className="flex bg-gray-100 rounded-xl p-1 gap-1 flex-wrap">
          {filterButtons.map((button, index) => (
            <motion.button
              key={button.key}
              onClick={() => onFilterChange(button.key)}
              className={`px-3 py-1.5 rounded-lg font-medium text-sm transition-all duration-300 ${
                filter === button.key
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 + 0.1 }}
            >
              {button.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {tickets.map((ticket, index) => (
            <TicketItem
              key={ticket.id}
              ticket={ticket}
              onUpdateStatus={onUpdateTicketStatus}
              onDelete={onDeleteTicket}
              index={index}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TicketList;
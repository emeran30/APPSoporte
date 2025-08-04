import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Clock, User, MapPin, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const TicketItem = ({
  ticket = { id: '', subject: '', description: '', status: 'open', priority: 'medium', reportedBy: '', room: '' },
  onUpdateStatus = () => {},
  onDelete = () => {},
  index = 0
}) => {
  const statusConfig = {
    open: { icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
    pending: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200' },
    closed: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-200' }
  };

  const priorityConfig = {
    high: { color: 'text-red-600', label: 'Alta' },
    medium: { color: 'text-amber-600', label: 'Media' },
    low: { color: 'text-green-600', label: 'Baja' }
  };

  const currentStatusConfig = statusConfig[ticket.status] || statusConfig.open;
  const currentPriorityConfig = priorityConfig[ticket.priority] || priorityConfig.medium;
  const StatusIcon = currentStatusConfig.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        layout: { duration: 0.3 }
      }}
      className={`group bg-white/90 backdrop-blur-sm border-2 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ${currentStatusConfig.border} ${currentStatusConfig.bg}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <StatusIcon className={`w-5 h-5 ${currentStatusConfig.color}`} />
            <span className={`text-sm font-semibold uppercase ${currentStatusConfig.color}`}>
              {ticket.status}
            </span>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${currentPriorityConfig.color} bg-gray-100`}>
              Prioridad: {currentPriorityConfig.label}
            </span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
            {ticket.subject}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {ticket.description}
          </p>
          <div className="flex items-center text-gray-500 text-xs font-medium gap-4">
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{ticket.reportedBy}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{ticket.room}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {ticket.status !== 'closed' && (
            <motion.button
              onClick={() => onUpdateStatus(ticket.id, 'closed')}
              className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Marcar como Resuelto"
            >
              <CheckCircle size={20} />
            </motion.button>
          )}
          {ticket.status === 'closed' && (
            <motion.button
              onClick={() => onUpdateStatus(ticket.id, 'open')}
              className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Reabrir Ticket"
            >
              <Clock size={20} />
            </motion.button>
          )}
          <Link to={`/edit-ticket/${ticket.id}`}>
            <motion.button
              className="p-2 rounded-full bg-indigo-100 text-indigo-600 hover:bg-indigo-200 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Editar Ticket"
            >
              <Edit size={20} />
            </motion.button>
          </Link>
          <motion.button
            onClick={() => onDelete(ticket.id)}
            className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Eliminar Ticket"
          >
            <Trash2 size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default TicketItem;
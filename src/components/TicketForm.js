import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertCircle, Tag, User, MapPin } from 'lucide-react';

const TicketForm = ({ onSubmit = () => {}, initialData = {}, isEdit = false }) => {
  const [subject, setSubject] = useState(initialData.subject || '');
  const [description, setDescription] = useState(initialData.description || '');
  const [priority, setPriority] = useState(initialData.priority || 'medium');
  const [reportedBy, setReportedBy] = useState(initialData.reportedBy || '');
  const [room, setRoom] = useState(initialData.room || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (subject.trim() && description.trim()) {
      onSubmit({
        subject: subject.trim(),
        description: description.trim(),
        priority: priority,
        reportedBy: reportedBy.trim(),
        room: room.trim(),
        status: initialData.status || 'open'
      });
      if (!isEdit) {
        setSubject('');
        setDescription('');
        setPriority('medium');
        setReportedBy('');
        setRoom('');
      }
    }
  };

  const priorityOptions = [
    { value: 'high', label: 'Alta', color: 'from-red-500 to-pink-500' },
    { value: 'medium', label: 'Media', color: 'from-amber-500 to-orange-500' },
    { value: 'low', label: 'Baja', color: 'from-green-500 to-emerald-500' }
  ];

  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 mb-8 shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">
            Asunto:
          </label>
          <input
            type="text"
            id="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Asunto del ticket"
            className="w-full px-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
            Descripción:
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe el problema en detalle..."
            rows="4"
            className="w-full px-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium"
            required
          ></textarea>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="reportedBy" className="block text-gray-700 text-sm font-bold mb-2">
              Reportado por:
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                id="reportedBy"
                value={reportedBy}
                onChange={(e) => setReportedBy(e.target.value)}
                placeholder="Tu nombre o departamento"
                className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium"
              />
            </div>
          </div>
          <div className="flex-1">
            <label htmlFor="room" className="block text-gray-700 text-sm font-bold mb-2">
              Ubicación/Habitación:
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                id="room"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="Ej: Hab. 302, Sala de Rayos X"
                className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium"
              />
            </div>
          </div>
        </div>

        <div>
          <span className="block text-gray-700 text-sm font-bold mb-2">Prioridad:</span>
          <div className="flex gap-2 flex-wrap">
            {priorityOptions.map((option) => (
              <motion.button
                key={option.value}
                type="button"
                onClick={() => setPriority(option.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                  priority === option.value
                    ? `bg-gradient-to-r ${option.color} text-white shadow-md`
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AlertCircle className={`w-4 h-4 ${priority === option.value ? 'fill-current' : ''}`} />
                {option.label}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={!subject.trim() || !description.trim()}
          className={`w-full px-6 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
            subject.trim() && description.trim()
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-105'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          whileHover={subject.trim() && description.trim() ? { scale: 1.05 } : {}}
          whileTap={subject.trim() && description.trim() ? { scale: 0.95 } : {}}
        >
          <Plus className="w-5 h-5" />
          {isEdit ? 'Actualizar Ticket' : 'Crear Ticket'}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default TicketForm;
import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import TicketList from '../components/TicketList';
import { filterTicketsByStatus, sortTicketsByPriority } from '../utils/helpers';

const HomePage = ({ tickets, setTickets, filter, setFilter }) => {
  const handleUpdateTicketStatus = (ticketId, newStatus) => {
    setTickets(prevTickets =>
      prevTickets.map(ticket =>
        ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
      )
    );
  };

  const handleDeleteTicket = (ticketId) => {
    setTickets(prevTickets => prevTickets.filter(ticket => ticket.id !== ticketId));
  };

  const sortedTickets = sortTicketsByPriority(tickets);
  const filteredTickets = filterTicketsByStatus(sortedTickets, filter);
  const openTicketsCount = tickets.filter(ticket => ticket.status !== 'closed').length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Header totalTickets={tickets.length} openTickets={openTicketsCount} />
      <TicketList
        tickets={filteredTickets}
        onUpdateTicketStatus={handleUpdateTicketStatus}
        onDeleteTicket={handleDeleteTicket}
        filter={filter}
        onFilterChange={setFilter}
      />
    </motion.div>
  );
};

export default HomePage;
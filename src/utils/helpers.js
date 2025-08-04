export const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const sortTicketsByPriority = (tickets) => {
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  return [...tickets].sort((a, b) => {
    if (a.status === 'closed' && b.status !== 'closed') return 1;
    if (a.status !== 'closed' && b.status === 'closed') return -1;
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });
};

export const filterTicketsByStatus = (tickets, status) => {
  if (status === 'all') return tickets;
  return tickets.filter(ticket => ticket.status === status);
};
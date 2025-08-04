import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import HomePage from './pages/HomePage';
import NewTicketPage from './pages/NewTicketPage';
import EditTicketPage from './pages/EditTicketPage';
import { defaultTickets } from './mock/tickets';

const App = () => {
  const [tickets, setTickets] = useState(defaultTickets);
  const [filter, setFilter] = useState('all');

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  tickets={tickets}
                  setTickets={setTickets}
                  filter={filter}
                  setFilter={setFilter}
                />
              }
            />
            <Route
              path="/new-ticket"
              element={<NewTicketPage setTickets={setTickets} />}
            />
            <Route
              path="/edit-ticket/:id"
              element={<EditTicketPage tickets={tickets} setTickets={setTickets} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
export const defaultTickets = [
  {
    id: '1',
    subject: 'Problema con el monitor de signos vitales',
    description: 'El monitor de signos vitales en la habitación 302 no muestra lecturas correctas.',
    status: 'pending',
    priority: 'high',
    reportedBy: 'Enfermera Ana',
    room: '302',
    createdAt: new Date('2024-07-20T10:30:00Z')
  },
  {
    id: '2',
    subject: 'Fallo en el sistema de llamada de enfermería',
    description: 'El botón de llamada de enfermería en la cama 1 de la habitación 205 no funciona.',
    status: 'open',
    priority: 'medium',
    reportedBy: 'Paciente Juan Pérez',
    room: '205',
    createdAt: new Date('2024-07-19T14:00:00Z')
  },
  {
    id: '3',
    subject: 'Impresora de recetas no imprime',
    description: 'La impresora de la estación de enfermería del piso 4 no responde.',
    status: 'closed',
    priority: 'low',
    reportedBy: 'Dr. Carlos Gómez',
    room: 'Estación de Enfermería 4',
    createdAt: new Date('2024-07-18T09:15:00Z')
  },
  {
    id: '4',
    subject: 'Problema de conexión a internet en sala de espera',
    description: 'Los pacientes no pueden conectarse a la red Wi-Fi en la sala de espera principal.',
    status: 'open',
    priority: 'medium',
    reportedBy: 'Administración',
    room: 'Sala de Espera',
    createdAt: new Date('2024-07-20T11:45:00Z')
  }
];
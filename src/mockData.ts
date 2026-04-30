import { Patient, Appointment, MedicalRecordEntry } from './types';

export const MOCK_PATIENTS: Patient[] = [
  { id: '1', name: 'Ana Silva', email: 'ana@example.com', phone: '(11) 99999-9999', status: 'active', nextSession: '2026-05-01T14:00:00Z' },
  { id: '2', name: 'Bruno Torres', email: 'bruno@example.com', phone: '(11) 88888-8888', status: 'active', nextSession: '2026-05-01T16:00:00Z' },
  { id: '3', name: 'Carla Lima', email: 'carla@example.com', phone: '(11) 77777-7777', status: 'active', nextSession: '2026-05-02T10:00:00Z' },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'a1', patientId: '1', patientName: 'Ana Silva', date: '2026-05-01', time: '14:00', type: 'online', status: 'confirmed' },
  { id: 'a2', patientId: '2', patientName: 'Bruno Torres', date: '2026-05-01', time: '16:00', type: 'presencial', status: 'confirmed' },
  { id: 'a3', patientId: '3', patientName: 'Carla Lima', date: '2026-05-02', time: '10:00', type: 'online', status: 'pending' },
];

export const MOCK_RECORDS: MedicalRecordEntry[] = [
  {
    id: 'r1',
    patientId: '1',
    date: '2026-04-20T14:00:00Z',
    mood: 'Ansiosa',
    notes: 'A paciente relatou dificuldades no ambiente de trabalho. Discutimos estratégias de respiração e limites.',
    tags: ['ansiedade', 'trabalho'],
    type: 'session',
    value: 150,
    paymentStatus: 'pago'
  },
  {
    id: 'r2',
    patientId: '1',
    date: '2026-04-27T14:00:00Z',
    mood: 'Mais calma',
    notes: 'Progresso notável na aplicação das técnicas de relaxamento. Foco em questões familiares hoje.',
    tags: ['familia', 'progresso'],
    type: 'session',
    value: 150,
    paymentStatus: 'pago'
  }
];

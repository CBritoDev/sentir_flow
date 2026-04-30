export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  nextSession?: string;
  status: 'active' | 'inactive';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  time: string;
  date: string;
  type: 'online' | 'presencial';
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface MedicalRecordEntry {
  id: string;
  patientId: string;
  date: string;
  mood?: string;
  notes: string;
  tags: string[];
  type: 'session' | 'observation' | 'followup';
  value?: number;
  paymentStatus?: 'pago' | 'pendente';
}

export interface DocumentTemplate {
  id: string;
  title: string;
  type: 'declaracao' | 'atestado' | 'encaminhamento' | 'relatorio';
  content: string;
}

export type UserRole = 'psychologist' | 'patient';

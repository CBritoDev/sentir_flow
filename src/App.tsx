/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { UserRole } from './types';
import Navbar from './components/Navbar';
import PsychologistDashboard from './components/PsychologistDashboard';
import PatientDashboard from './components/PatientDashboard';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [role, setRole] = useState<UserRole>('psychologist');

  return (
    <div className="min-h-screen bg-slate-50 select-none">
      <Navbar role={role} setRole={setRole} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {role === 'psychologist' ? (
              <PsychologistDashboard />
            ) : (
              <PatientDashboard />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Decorative Gradient elements for fun feel */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-violet/5 rounded-full blur-[160px] pointer-events-none -z-10" />
    </div>
  );
}


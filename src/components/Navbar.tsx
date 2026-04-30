import { motion } from 'motion/react';
import { Heart, User, Sparkles } from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

export default function Navbar({ role, setRole }: NavbarProps) {
  return (
    <nav className="h-16 border-b-4 border-brand-yellow/30 bg-white px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-brand-violet rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-violet/20">
          <Heart size={20} fill="currentColor" />
        </div>
        <div>
          <span className="font-black text-2xl tracking-tighter text-slate-800">SENTIR</span>
          <span className="text-[10px] block font-bold text-brand-amber uppercase tracking-[0.3em] -mt-1">By Leidiane</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="bg-slate-100 p-1 rounded-2xl flex gap-1">
          <button 
            onClick={() => setRole('psychologist')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${role === 'psychologist' ? 'bg-white text-brand-violet shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Sparkles size={14} />
            PROFISSIONAL
          </button>
          <button 
             onClick={() => setRole('patient')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${role === 'patient' ? 'bg-white text-brand-pink shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <User size={14} />
            PACIENTE
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block" />

        <div className="flex items-center gap-3">
           <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-slate-800 leading-none">{role === 'psychologist' ? 'Dra. Leidiane' : 'Ana Silva'}</p>
              <p className="text-[10px] text-slate-400 font-medium">{role === 'psychologist' ? 'Psicóloga' : 'Paciente'}</p>
           </div>
           <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center text-slate-400">
              <User size={20} />
           </div>
        </div>
      </div>
    </nav>
  );
}

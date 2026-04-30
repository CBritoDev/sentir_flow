import { motion } from 'motion/react';
import { Calendar, MessageSquare, Heart, Clock, Video, MapPin, Smile, ChevronRight, BookOpen } from 'lucide-react';
import { MOCK_APPOINTMENTS } from '../mockData';

export default function PatientDashboard() {
  const patientAppointments = MOCK_APPOINTMENTS.filter(apt => apt.patientId === '1');

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* Welcome Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none mb-2 mt-2">
              Olá, Ana <span className="text-brand-pink underline decoration-4 underline-offset-8 decoration-brand-pink/30">Silva</span>
            </h1>
            <p className="text-slate-500 font-medium">Como você está se sentindo hoje?</p>
          </div>
          <div className="flex gap-3">
             <button className="p-4 rounded-3xl bg-brand-yellow/30 text-brand-amber shadow-sm hover:bg-brand-yellow/50 transition-all border-2 border-brand-yellow/10">
                <Smile size={24} />
             </button>
             <button className="p-4 rounded-3xl bg-brand-red/20 text-brand-red shadow-sm hover:scale-110 transition-all border-2 border-brand-red/10">
                <MessageSquare size={24} />
             </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Next Session Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-10 rounded-[3.5rem] bg-gradient-to-br from-brand-violet/40 via-brand-pink/40 to-brand-yellow/40 text-slate-800 shadow-sm relative overflow-hidden group border-4 border-white"
            >
              <div className="relative z-10 flex flex-col gap-8">
                <div className="flex items-center justify-between">
                  <span className="px-5 py-2 rounded-full bg-white/50 text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-md border border-white/50">Próxima Consulta</span>
                  <div className="w-14 h-14 bg-white/50 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/50">
                    <Heart className="text-brand-pink fill-brand-pink animate-pulse" size={28} />
                  </div>
                </div>
                <div>
                  <h2 className="text-6xl font-black mb-3 tracking-tighter drop-shadow-sm text-slate-800">01 de Maio</h2>
                  <p className="text-slate-600 font-bold text-xl flex items-center gap-3">
                    <Clock size={24} className="text-brand-violet" />
                    Sexta-feira • 14:00 com Dra. Leidiane
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 mt-2">
                  <button className="px-10 py-5 bg-slate-800 text-white rounded-[2rem] font-black hover:scale-105 transition-transform flex items-center gap-3 shadow-xl uppercase text-xs tracking-[0.15em]">
                    <Video size={22} className="text-brand-yellow" />
                    Entrar na Sala
                  </button>
                  <button className="px-8 py-5 bg-white/50 border-2 border-slate-200/50 rounded-[2rem] font-black hover:bg-white transition-colors uppercase tracking-widest text-[10px] text-slate-500">
                    Mudar Horário
                  </button>
                </div>
              </div>
              
              {/* Abstract shapes for visual flair */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-yellow/20 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-1000"></div>
              <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-violet/20 rounded-full blur-[60px]"></div>
            </motion.div>

            {/* My Journey / Notes Section */}
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3 px-2">
                <div className="p-2 bg-brand-yellow rounded-xl shadow-sm">
                  <BookOpen size={24} className="text-slate-900" />
                </div>
                Minha Jornada Criativa
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 bg-white rounded-[3rem] border-4 border-brand-yellow/10 shadow-soft group hover:border-brand-yellow hover:scale-[1.02] transition-all cursor-pointer relative overflow-hidden">
                  <div className="w-14 h-14 bg-brand-yellow text-slate-900 rounded-2xl flex items-center justify-center mb-6 font-black text-xl shadow-lg shadow-brand-yellow/20 relative z-10">01</div>
                  <h4 className="font-black text-slate-800 text-2xl mb-3 relative z-10">Diário Sentir</h4>
                  <p className="text-slate-600 font-medium mb-6 relative z-10">Como pulsa o seu dia hoje? Registre aqui suas cores internas.</p>
                  <p className="text-brand-amber font-black flex items-center gap-2 text-sm uppercase tracking-widest relative z-10">
                    Anotar agora <ChevronRight size={18} />
                  </p>
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-brand-yellow/5 rounded-full -mr-10 -mb-10 blur-xl"></div>
                </div>
                <div className="p-8 bg-white rounded-[3rem] border-4 border-brand-red/10 shadow-soft group hover:border-brand-red hover:scale-[1.02] transition-all cursor-pointer relative overflow-hidden">
                  <div className="w-14 h-14 bg-brand-red text-white rounded-2xl flex items-center justify-center mb-6 font-black text-xl shadow-lg shadow-brand-red/20 relative z-10">02</div>
                  <h4 className="font-black text-slate-800 text-2xl mb-3 relative z-10">Respirar</h4>
                  <p className="text-slate-600 font-medium mb-6 relative z-10">Técnicas de calma focadas especialmente para você.</p>
                  <p className="text-brand-red font-black flex items-center gap-2 text-sm uppercase tracking-widest relative z-10">
                    Ver exercícios <ChevronRight size={18} />
                  </p>
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-brand-red/5 rounded-full -mr-10 -mb-10 blur-xl"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="flex flex-col gap-8">
            {/* Appointments Card */}
            <div className="bg-white p-6 rounded-[3rem] border border-slate-100 shadow-soft h-fit">
              <h3 className="font-bold text-slate-800 text-xl mb-6 px-2">Histórico</h3>
              <div className="flex flex-col gap-4">
                {patientAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-start gap-4 p-4 rounded-3xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-brand-violet shadow-sm shrink-0">
                      <Calendar size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{new Date(apt.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock size={12} />
                        {apt.time} • {apt.type === 'online' ? 'Online' : 'Presencial'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-4 border-2 border-slate-100 text-slate-500 rounded-2xl font-bold hover:bg-slate-50 transition-colors uppercase tracking-widest text-[10px]">
                Ver histórico completo
              </button>
            </div>

            {/* Quick Profile */}
            <div className="p-8 rounded-[3rem] bg-brand-amber/10 border border-brand-amber/20">
               <h3 className="font-bold text-brand-amber text-lg mb-2">Sua Psicóloga</h3>
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-amber font-bold text-xl shadow-sm">L</div>
                  <div>
                    <h4 className="font-bold text-slate-800">Dra. Leidiane</h4>
                    <p className="text-xs text-brand-amber font-semibold uppercase tracking-widest">CRP 06/12345</p>
                  </div>
               </div>
               <button className="w-full py-3 bg-white text-brand-amber rounded-xl font-bold text-sm shadow-sm hover:shadow-md transition-shadow">
                  Mandar uma mensagem
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

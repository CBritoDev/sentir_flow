import { motion } from 'motion/react';
import { User, Calendar, ClipboardList, LogOut, ChevronRight, Search, Plus, Clock, Video, MapPin, Smile, MessageSquare, Tag, DollarSign, FileText, Printer, Activity, Edit2, Check } from 'lucide-react';
import { useState, ReactNode } from 'react';
import { Patient, Appointment, MedicalRecordEntry } from '../types';
import { MOCK_PATIENTS, MOCK_APPOINTMENTS, MOCK_RECORDS } from '../mockData';

function InfoField({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-sm font-bold text-slate-700 leading-tight">{value}</p>
    </div>
  );
}

export default function PsychologistDashboard() {
  const [activeTab, setActiveTab] = useState<'agenda' | 'pacientes' | 'prontuario' | 'financeiro' | 'documentos'>('agenda');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patientSubTab, setPatientSubTab] = useState<'evolucao' | 'anamnese' | 'financeiro' | 'documentos'>('evolucao');
  const [searchQuery, setSearchQuery] = useState('');
  const [insightText, setInsightText] = useState('Cuidar de si é o primeiro passo para curar o mundo.');
  const [isEditingInsight, setIsEditingInsight] = useState(false);

  const filteredPatients = MOCK_PATIENTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-6 hidden md:flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => { setActiveTab('agenda'); setSelectedPatient(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'agenda' ? 'bg-brand-yellow/30 text-slate-800 shadow-sm' : 'text-slate-600 hover:bg-brand-yellow/10'}`}
          >
            <Calendar size={20} className={activeTab === 'agenda' ? 'text-brand-amber' : 'text-brand-yellow'} />
            <span className="font-bold">Agenda</span>
          </button>
          <button 
            onClick={() => { setActiveTab('pacientes'); setSelectedPatient(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'pacientes' ? 'bg-brand-red/20 text-slate-800 shadow-sm' : 'text-slate-600 hover:bg-brand-red/10'}`}
          >
            <User size={20} className={activeTab === 'pacientes' ? 'text-brand-red' : 'text-brand-red/60'} />
            <span className="font-bold">Pacientes</span>
          </button>
          <button 
            onClick={() => { setActiveTab('prontuario'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'prontuario' ? 'bg-brand-violet/20 text-slate-800 shadow-sm' : 'text-slate-600 hover:bg-brand-violet/10'}`}
          >
            <ClipboardList size={20} className={activeTab === 'prontuario' ? 'text-brand-violet' : 'text-brand-violet/60'} />
            <span className="font-bold">Prontuário</span>
          </button>
          <button 
            onClick={() => { setActiveTab('financeiro'); setSelectedPatient(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'financeiro' ? 'bg-brand-emerald/20 text-slate-800 shadow-sm' : 'text-slate-600 hover:bg-brand-emerald/10'}`}
          >
            <DollarSign size={20} className={activeTab === 'financeiro' ? 'text-brand-emerald' : 'text-brand-emerald/60'} />
            <span className="font-bold">Financeiro</span>
          </button>
          <button 
            onClick={() => { setActiveTab('documentos'); setSelectedPatient(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'documentos' ? 'bg-brand-pink/20 text-slate-800 shadow-sm' : 'text-slate-600 hover:bg-brand-pink/10'}`}
          >
            <FileText size={20} className={activeTab === 'documentos' ? 'text-brand-pink' : 'text-brand-pink/60'} />
            <span className="font-bold">Modelos</span>
          </button>
        </div>

        <div className="mt-auto">
           <div className="p-5 rounded-[2rem] bg-gradient-to-br from-brand-amber/20 to-brand-yellow/30 border border-brand-yellow/30 shadow-lg rotate-2 group relative">
              <div className="flex justify-between items-start mb-2">
                <p className="text-[10px] text-slate-900 font-black uppercase tracking-widest opacity-60">Insight</p>
                <button 
                  onClick={() => setIsEditingInsight(!isEditingInsight)}
                  className="p-1.5 bg-white/50 rounded-full hover:bg-white text-slate-600 transition-colors opacity-0 group-hover:opacity-100"
                >
                  {isEditingInsight ? <Check size={12} /> : <Edit2 size={12} />}
                </button>
              </div>
              {isEditingInsight ? (
                <textarea
                  value={insightText}
                  onChange={(e) => setInsightText(e.target.value)}
                  onBlur={() => setIsEditingInsight(false)}
                  className="w-full bg-white/40 p-2 rounded-xl text-sm font-bold leading-tight border-none focus:ring-2 focus:ring-brand-amber/30 resize-none outline-none"
                  autoFocus
                />
              ) : (
                <p className="text-sm text-slate-800 font-bold leading-tight">{insightText}</p>
              )}
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          key={activeTab}
        >
          {activeTab === 'agenda' && (
            <div className="max-w-4xl mx-auto flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-none mb-1">Agenda</h1>
                  <p className="text-slate-500 font-medium tracking-wide">Hoje, Quinta-feira</p>
                </div>
                <button className="bg-brand-yellow/30 text-brand-amber px-8 py-4 rounded-full font-black shadow-sm hover:scale-105 transition-transform flex items-center gap-2 border-2 border-brand-yellow/10 uppercase text-xs tracking-widest">
                  <Plus size={20} />
                  Novo Horário
                </button>
              </div>

              <div className="grid gap-4">
                {MOCK_APPOINTMENTS.map((apt, idx) => (
                  <motion.div 
                    key={apt.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-6 rounded-[2.5rem] border-2 border-slate-50 shadow-soft flex items-center justify-between group hover:border-brand-violet/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-3xl bg-brand-yellow/10 flex flex-col items-center justify-center border-2 border-brand-yellow/20 group-hover:bg-brand-yellow/20 transition-colors">
                        <span className="text-sm font-black text-brand-amber">{apt.time.split(':')[0]}</span>
                        <span className="text-xs text-brand-amber/70 font-black">H</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-slate-800">{apt.patientName}</h3>
                        <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                          <span className="flex items-center gap-1 font-bold">
                            {apt.type === 'online' ? <Video size={14} className="text-brand-violet" /> : <MapPin size={14} className="text-brand-red" />}
                            {apt.type === 'online' ? 'Sessão Online' : 'Presencial'}
                          </span>
                          <span className="opacity-30">•</span>
                          <span className={`${apt.status === 'confirmed' ? 'bg-brand-emerald/20 text-emerald-600' : 'bg-brand-yellow/20 text-brand-amber'} px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider`}>{apt.status}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => { setSelectedPatient(MOCK_PATIENTS.find(p => p.id === apt.patientId) || null); setActiveTab('prontuario'); }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity bg-brand-violet/10 text-brand-violet p-3 rounded-2xl hover:bg-brand-violet hover:text-white"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pacientes' && (
            <div className="max-w-4xl mx-auto flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-black text-slate-800 tracking-tight">Meus Pacientes</h1>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Buscar paciente..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-6 py-3 rounded-[1.5rem] border-2 border-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-violet/20 w-80 bg-white shadow-soft font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPatients.map((patient, idx) => (
                  <motion.div 
                    key={patient.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white p-8 rounded-[3rem] border-4 border-slate-50 shadow-soft hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-violet/30 to-brand-pink/30 rounded-[1.5rem] flex items-center justify-center text-brand-violet font-black text-2xl mb-6 shadow-soft">
                      {patient.name[0]}
                    </div>
                    <h3 className="font-black text-slate-800 text-xl leading-tight mb-2">{patient.name}</h3>
                    <p className="text-slate-400 text-sm font-medium mb-6">{patient.email}</p>
                    <div className="flex flex-col gap-2">
                       <button 
                        onClick={() => { setSelectedPatient(patient); setActiveTab('prontuario'); }}
                        className="w-full py-3 bg-brand-violet/10 text-brand-violet rounded-[1.2rem] font-black text-xs uppercase tracking-widest hover:bg-brand-violet hover:text-white transition-all shadow-sm"
                      >
                        Ver Prontuário
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'prontuario' && (
            <div className="max-w-5xl mx-auto">
              {!selectedPatient ? (
                <div className="flex flex-col items-center justify-center py-20 text-center gap-6">
                  <div className="w-24 h-24 bg-brand-violet/10 text-brand-violet rounded-[2rem] flex items-center justify-center shadow-lg border-4 border-white">
                    <User size={48} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Quem vamos cuidar hoje?</h2>
                    <p className="text-slate-500 font-medium max-w-sm mx-auto">Selecione um paciente na aba pacientes para acessar o prontuário dinâmico.</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('pacientes')}
                    className="bg-brand-violet text-white px-10 py-4 rounded-[1.5rem] font-black shadow-xl shadow-brand-violet/30 uppercase tracking-widest text-xs"
                  >
                    Buscar Pacientes
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between sticky top-0 bg-slate-50/80 backdrop-blur-sm py-4 z-10">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setSelectedPatient(null)}
                        className="p-3 bg-white hover:bg-brand-red/10 rounded-2xl transition-all text-slate-400 hover:text-brand-red border border-slate-100 shadow-sm"
                      >
                        <LogOut className="rotate-180" size={20} />
                      </button>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white rounded-[1.5rem] flex items-center justify-center text-brand-violet shadow-soft font-black text-xl border-4 border-brand-violet/10">{selectedPatient.name[0]}</div>
                        <div>
                          <h1 className="text-2xl font-black text-slate-800 tracking-tighter">{selectedPatient.name}</h1>
                          <span className="text-[10px] font-black px-3 py-1 bg-brand-emerald/10 text-brand-emerald rounded-full tracking-[0.2em] uppercase">Paciente Ativo</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 p-1.5 bg-white rounded-[1.5rem] border-2 border-slate-50 shadow-soft">
                      <button onClick={() => setPatientSubTab('evolucao')} className={`px-6 py-2.5 rounded-[1rem] text-[10px] font-black transition-all uppercase tracking-widest ${patientSubTab === 'evolucao' ? 'bg-brand-violet text-white shadow-lg shadow-brand-violet/20' : 'text-slate-400 hover:text-slate-600'}`}>Evolução</button>
                      <button onClick={() => setPatientSubTab('anamnese')} className={`px-6 py-2.5 rounded-[1rem] text-[10px] font-black transition-all uppercase tracking-widest ${patientSubTab === 'anamnese' ? 'bg-brand-amber text-white shadow-lg shadow-brand-amber/20' : 'text-slate-400 hover:text-slate-600'}`}>Anamnese</button>
                      <button onClick={() => setPatientSubTab('financeiro')} className={`px-6 py-2.5 rounded-[1rem] text-[10px] font-black transition-all uppercase tracking-widest ${patientSubTab === 'financeiro' ? 'bg-brand-emerald text-white shadow-lg shadow-brand-emerald/20' : 'text-slate-400 hover:text-slate-600'}`}>Valores</button>
                      <button onClick={() => setPatientSubTab('documentos')} className={`px-6 py-2.5 rounded-[1rem] text-[10px] font-black transition-all uppercase tracking-widest ${patientSubTab === 'documentos' ? 'bg-brand-pink text-white shadow-lg shadow-brand-pink/20' : 'text-slate-400 hover:text-slate-600'}`}>Docs</button>
                    </div>
                  </div>

                  {patientSubTab === 'evolucao' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-2 flex flex-col gap-8">
                        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3 px-2">
                          <Clock size={28} className="text-brand-violet" />
                          Linha do Tempo
                        </h2>
                        
                        <div className="relative space-y-10 before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1.5 before:bg-slate-100 before:rounded-full">
                           {MOCK_RECORDS.filter(r => r.patientId === selectedPatient.id).map((record, idx) => (
                             <motion.div 
                              key={record.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.1 }}
                              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                             >
                                <div className={`flex items-center justify-center w-12 h-12 rounded-[1.2rem] border-4 border-slate-50 ${idx % 2 === 0 ? 'bg-brand-yellow/40 text-brand-amber' : 'bg-brand-red/40 text-brand-red'} shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110`}>
                                  <Plus size={20} />
                                </div>
                                <div className={`w-[calc(100%-4.5rem)] md:w-[calc(50%-3rem)] p-10 rounded-[3.5rem] bg-white border-4 ${idx % 2 === 0 ? 'border-brand-yellow/10' : 'border-brand-red/10'} shadow-soft hover:shadow-xl transition-all relative overflow-hidden group-hover:-translate-y-1`}>
                                  <div className="flex items-center justify-between mb-6">
                                    <time className={`text-[10px] font-black uppercase tracking-[0.2em] ${idx % 2 === 0 ? 'text-brand-amber' : 'text-brand-red'}`}>
                                      {new Date(record.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' })}
                                    </time>
                                    {record.mood && (
                                      <span className={`flex items-center gap-2 text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter ${idx % 2 === 0 ? 'bg-brand-yellow/20 text-brand-amber' : 'bg-brand-red/10 text-brand-red'}`}>
                                        <Smile size={14} />
                                        {record.mood}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-slate-600 font-bold leading-relaxed whitespace-pre-wrap relative z-10 text-[15px]">
                                    {record.notes}
                                  </div>
                                  <div className="flex flex-wrap gap-2 mt-8 relative z-10">
                                    {record.tags.map(tag => (
                                      <span key={tag} className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 px-4 py-1.5 bg-slate-50 rounded-2xl border border-slate-100">
                                        <Tag size={10} />
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                  <div className={`absolute -right-6 -bottom-6 w-32 h-32 rounded-full blur-3xl opacity-10 ${idx % 2 === 0 ? 'bg-brand-yellow' : 'bg-brand-red'}`}></div>
                                </div>
                             </motion.div>
                           ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-6">
                        <div className="bg-white p-10 rounded-[3rem] border-4 border-slate-50 shadow-soft">
                          <h3 className="font-black text-slate-800 mb-8 text-2xl tracking-tighter">Paciente</h3>
                          <div className="space-y-8">
                            <div className="flex items-center gap-5">
                              <div className="w-14 h-14 rounded-[1.2rem] bg-brand-violet/10 flex items-center justify-center text-brand-violet shadow-sm">
                                <Video size={28} />
                              </div>
                              <div>
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Cuidado</p>
                                <p className="text-base font-black text-slate-700">Online via Meet</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-5">
                              <div className="w-14 h-14 rounded-[1.2rem] bg-brand-yellow/20 flex items-center justify-center text-brand-amber shadow-sm">
                                <Calendar size={28} />
                              </div>
                              <div>
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Ritmo</p>
                                <p className="text-base font-black text-slate-700">Toda Segunda-feira</p>
                              </div>
                            </div>
                          </div>
                        </div>

                         <div className="p-10 rounded-[3.5rem] bg-gradient-to-br from-brand-yellow/40 via-brand-pink/40 to-brand-violet/40 text-slate-800 shadow-sm overflow-hidden relative group border-4 border-white">
                          <div className="relative z-10">
                            <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase leading-none">PRONTA?</h3>
                            <p className="text-slate-600 mb-10 font-bold leading-tight text-lg">Inicie o registro dinâmico para uma nova conversa.</p>
                            <button className="w-full py-5 bg-white text-slate-800 rounded-[2rem] font-black hover:scale-105 transition-transform shadow-xl shadow-slate-200/50 uppercase text-[10px] tracking-[0.2em]">
                              Iniciar Sessão
                            </button>
                          </div>
                          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-60 h-60 bg-white/40 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-1000"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {patientSubTab === 'anamnese' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-white p-10 rounded-[3rem] border-4 border-slate-50 shadow-soft">
                        <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
                          <ClipboardList size={24} className="text-brand-amber" />
                          Histórico Pessoal
                        </h3>
                        <div className="space-y-6">
                           <InfoField label="Motivo da Busca" value="Dificuldades persistentes no ambiente de trabalho e crises de ansiedade leves." />
                           <InfoField label="Expectativas" value="Melhorar o manejo do estresse e aprender técnicas de regulação emocional." />
                           <InfoField label="Dinâmica Familiar" value="Relação estável com os pais, mora sozinha há 2 anos." />
                        </div>
                      </div>
                      <div className="bg-white p-10 rounded-[3rem] border-4 border-slate-50 shadow-soft">
                        <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
                          <Plus size={24} className="text-brand-red" />
                          Dados de Saúde
                        </h3>
                        <div className="space-y-6">
                           <InfoField label="Medicações" value="Nenhuma no momento." />
                           <InfoField label="Histórico Clínico" value="Relata gastrite nervosa em períodos de alta pressão." />
                           <InfoField label="Sono / Alimentação" value="Sono regular (6-7h), alimentação balanceada." />
                        </div>
                      </div>
                    </div>
                  )}

                  {patientSubTab === 'financeiro' && (
                    <div className="space-y-8">
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         <div className="bg-white p-10 rounded-[3rem] border-4 border-brand-emerald/10 shadow-soft relative overflow-hidden group">
                            <p className="text-[10px] font-black text-brand-emerald uppercase tracking-[0.2em] mb-3 relative z-10">Investimento</p>
                            <h4 className="text-4xl font-black text-slate-800 relative z-10">R$ 150 <span className="text-sm font-bold text-slate-400 tracking-tighter">/ sessão</span></h4>
                            <div className="absolute -right-2 -bottom-2 w-16 h-16 bg-brand-emerald/5 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                         </div>
                         <div className="bg-white p-10 rounded-[3rem] border-4 border-brand-violet/10 shadow-soft relative overflow-hidden group">
                            <p className="text-[10px] font-black text-brand-violet uppercase tracking-[0.2em] mb-3 relative z-10">Total Colhido</p>
                            <h4 className="text-4xl font-black text-slate-800 relative z-10">R$ 300</h4>
                            <div className="absolute -right-2 -bottom-2 w-16 h-16 bg-brand-violet/5 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                         </div>
                         <div className="bg-white p-10 rounded-[3rem] border-4 border-brand-amber/10 shadow-soft relative overflow-hidden group">
                            <p className="text-[10px] font-black text-brand-amber uppercase tracking-[0.2em] mb-3 relative z-10">Pendências</p>
                            <h4 className="text-4xl font-black text-slate-800 relative z-10">R$ 0</h4>
                            <div className="absolute -right-2 -bottom-2 w-16 h-16 bg-brand-amber/5 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                         </div>
                       </div>

                       <div className="bg-white rounded-[3.5rem] border-4 border-slate-50 shadow-soft overflow-hidden">
                          <table className="w-full text-left">
                            <thead className="bg-slate-50 border-b-2 border-slate-100">
                               <tr>
                                 <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Data do Encontro</th>
                                 <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Tipo</th>
                                 <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Valor</th>
                                 <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Status</th>
                                 <th className="px-10 py-6 text-right">Ação</th>
                               </tr>
                            </thead>
                            <tbody className="divide-y-2 divide-slate-50">
                               {MOCK_RECORDS.filter(r => r.patientId === selectedPatient.id).map(record => (
                                 <tr key={record.id} className="hover:bg-slate-50 transition-colors group">
                                   <td className="px-10 py-8 font-black text-slate-700 tracking-tighter">{new Date(record.date).toLocaleDateString()}</td>
                                   <td className="px-10 py-8 text-sm font-bold text-slate-500">Sessão de Psicoterapia</td>
                                   <td className="px-10 py-8 font-black text-slate-800">R$ {record.value}</td>
                                   <td className="px-10 py-8">
                                      <span className="bg-brand-emerald/10 text-brand-emerald px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-emerald/20">{record.paymentStatus}</span>
                                   </td>
                                   <td className="px-10 py-8 text-right">
                                      <button className="p-3 rounded-xl bg-white border-2 border-slate-100 text-slate-300 hover:text-brand-violet hover:border-brand-violet transition-all shadow-sm">
                                        <Printer size={18} />
                                      </button>
                                   </td>
                                 </tr>
                               ))}
                            </tbody>
                          </table>
                       </div>
                    </div>
                  )}

                  {patientSubTab === 'documentos' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                       <DocOption title="Declaração de Presença" color="bg-brand-violet" subtitle="Documento padrão de comparecimento" icon={<FileText size={24} />} />
                       <DocOption title="Encaminhamento" color="bg-brand-red" subtitle="Indicação para outros profissionais" icon={<MapPin size={24} />} />
                       <DocOption title="Relatório Clínico" color="bg-brand-amber" subtitle="Resumo da evolução terapêutica" icon={<ClipboardList size={24} />} />
                       <DocOption title="Atestado de Horas" color="bg-brand-emerald" subtitle="Justificativa para trabalho/escola" icon={<Clock size={24} />} />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'financeiro' && (
             <div className="max-w-4xl mx-auto flex flex-col gap-10">
               <div>
                  <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none mb-2">Seus Frutos</h1>
                  <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Visão Geral da Clínica</p>
               </div>
               
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="p-12 rounded-[4rem] bg-gradient-to-br from-brand-emerald/10 via-brand-emerald/20 to-brand-emerald/10 text-emerald-900 shadow-xl relative overflow-hidden border-4 border-white">
                     <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-70">Geral deste Mês</p>
                     <h2 className="text-6xl font-black mb-10 tracking-tighter drop-shadow-sm text-emerald-800">R$ 1.500 <span className="text-xl font-bold opacity-50">.00</span></h2>
                     <div className="flex items-center gap-3 bg-emerald-500/10 px-6 py-3 rounded-[1.5rem] w-fit backdrop-blur-md border border-emerald-500/20">
                        <Activity size={20} className="animate-pulse text-brand-emerald" />
                        <p className="text-xs font-black uppercase tracking-widest leading-none text-brand-emerald">12 Conversas Ativas</p>
                     </div>
                     <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-emerald/10 rounded-full blur-[60px]"></div>
                  </div>
                  
                  <div className="p-10 rounded-[4rem] bg-brand-yellow/10 text-slate-800 shadow-xl border-4 border-brand-yellow/20">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-brand-amber text-center">Últimos Lançamentos</p>
                    <div className="space-y-6">
                      {MOCK_APPOINTMENTS.map((apt, idx) => (
                        <div key={apt.id} className={`flex items-center justify-between border-b pb-4 ${idx === MOCK_APPOINTMENTS.length - 1 ? 'border-transparent' : 'border-slate-200/50'}`}>
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-white/50 flex items-center justify-center font-black text-xs text-slate-400">{idx + 1}</div>
                              <span className="text-sm font-black tracking-tight text-slate-700">{apt.patientName}</span>
                           </div>
                           <span className="text-sm font-black text-brand-amber">R$ 150 <span className="text-[10px] opacity-40">.00</span></span>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
             </div>
          )}

          {activeTab === 'documentos' && (
            <div className="max-w-4xl mx-auto flex flex-col gap-10">
               <div>
                  <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none mb-2">Modelos</h1>
                  <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Sua Biblioteca de Documentos</p>
               </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <DocCategory title="Declarações" count={5} color="bg-brand-violet" />
                <DocCategory title="Contratos" count={2} color="bg-brand-red" />
                <DocCategory title="Relatórios" count={3} color="bg-brand-amber" />
                <DocCategory title="Avaliações" count={4} color="bg-brand-emerald" />
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}

function DocOption({ title, subtitle, color, icon }: { title: string, subtitle: string, color: string, icon: ReactNode }) {
  return (
    <div className="bg-white p-10 rounded-[3.5rem] border-4 border-slate-50 shadow-soft hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden hover:scale-[1.02]">
       <div className={`w-16 h-16 ${color} text-white rounded-[1.5rem] flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform`}>
          {icon}
       </div>
       <h4 className="text-xl font-black text-slate-800 mb-2 leading-none tracking-tighter">{title}</h4>
       <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-10 leading-relaxed">{subtitle}</p>
       <button className="flex items-center gap-3 text-slate-900 font-black text-[10px] uppercase tracking-widest hover:gap-4 transition-all group-hover:text-brand-violet">
          GERAR DOCUMENTO <ChevronRight size={18} />
       </button>
       <div className={`absolute -right-6 -bottom-6 w-24 h-24 ${color} opacity-5 rounded-full blur-[40px]`}></div>
    </div>
  );
}

function DocCategory({ title, count, color }: { title: string, count: number, color: string }) {
  return (
    <div className="bg-white p-10 rounded-[3.5rem] border-4 border-slate-50 shadow-soft hover:border-slate-100 transition-all">
       <div className={`inline-block px-4 py-1.5 rounded-full ${color}/20 text-xs font-black mb-6 uppercase tracking-tighter`}>{count} modelos na pasta</div>
       <h4 className="text-3xl font-black text-slate-800 mb-8 tracking-tighter leading-none">{title}</h4>
       <button className="w-full py-5 bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] text-slate-400 font-black text-[10px] uppercase tracking-widest hover:bg-white hover:border-slate-300 transition-all">Explorar Modelos</button>
    </div>
  );
}

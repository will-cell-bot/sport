
import React, { useState } from 'react';
import { Athlete, Sport, Speciality, Level, TranslationStrings, Theme } from '../types';

interface AthleteListProps {
  athletes: Athlete[];
  sports: Sport[];
  specialities: Speciality[];
  levels: Level[];
  onDelete: (id: number) => void;
  onUpdate: (athlete: Athlete) => void;
  onAdd: (athlete: Omit<Athlete, 'id'>) => void;
  t: TranslationStrings;
  theme: Theme;
}

const AthleteList: React.FC<AthleteListProps> = ({ athletes, sports, specialities, levels, onDelete, onUpdate, onAdd, t, theme }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAthlete, setEditingAthlete] = useState<Athlete | null>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<Athlete, 'id'>>({
    name: '',
    gender: 'Male',
    age: 20,
    levelID: 1,
    specialityID: 1,
    enrolledsports: []
  });

  const filteredAthletes = athletes.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleEdit = (a: Athlete) => {
    setEditingAthlete(a);
    setFormData({ ...a });
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setEditingAthlete(null);
    setFormData({
      name: '',
      gender: 'Male',
      age: 20,
      levelID: 1,
      specialityID: 1,
      enrolledsports: []
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingAthlete) {
      onUpdate({ ...formData, id: editingAthlete.id });
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const toggleSport = (sportId: number) => {
    setFormData(prev => {
      const sports = prev.enrolledsports.includes(sportId)
        ? prev.enrolledsports.filter(id => id !== sportId)
        : [...prev.enrolledsports, sportId];
      return { ...prev, enrolledsports: sports };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-2xl border-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all ${theme === 'dark' ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 font-medium'}`}
          />
          <svg className={`w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>
        <button 
          onClick={handleAddClick}
          className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 dark:shadow-none transition-all active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
          {t.addAthlete}
        </button>
      </div>

      <div className={`rounded-2xl shadow-sm border-2 overflow-hidden ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className={`text-xs font-bold uppercase tracking-widest border-b ${theme === 'dark' ? 'text-gray-400 border-gray-700' : 'text-gray-600 border-gray-200'}`}>
                <th className="py-4 px-6">{t.name}</th>
                <th className="py-4 px-6">{t.age}</th>
                <th className="py-4 px-6">{t.gender}</th>
                <th className="py-4 px-6">{t.specialities}</th>
                <th className="py-4 px-6">{t.enrolledSports}</th>
                <th className="py-4 px-6 text-right">{t.actions}</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${theme === 'dark' ? 'divide-gray-700' : 'divide-gray-100'}`}>
              {filteredAthletes.map(athlete => (
                <tr key={athlete.id} className="group hover:bg-indigo-50/30 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={`https://picsum.photos/seed/${athlete.id}/40/40`} className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-600 shadow-sm" />
                      <span className="font-bold text-gray-900 dark:text-white">{athlete.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-bold text-gray-700 dark:text-gray-300">{athlete.age}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-lg text-xs font-extrabold shadow-sm ${athlete.gender === 'Male' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-pink-100 text-pink-800 border border-pink-200'}`}>
                      {athlete.gender === 'Male' ? t.male : t.female}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{specialities.find(s => s.id === athlete.specialityID)?.name}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-wrap gap-1">
                      {athlete.enrolledsports.map(sid => (
                        <span key={sid} className={`px-2 py-0.5 rounded-md text-[10px] font-bold shadow-sm ${theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700 border border-gray-300'}`}>
                          {sports.find(s => s.id === sid)?.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(athlete)} className="p-2 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/30 text-indigo-700 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                      </button>
                      <button onClick={() => onDelete(athlete.id)} className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md animate-fadeIn">
          <div className={`w-full max-w-lg rounded-3xl p-8 shadow-2xl border-2 ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">{editingAthlete ? t.edit : t.addAthlete}</h3>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t.name}</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 ${theme === 'dark' ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900 font-medium'}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t.age}</label>
                  <input 
                    type="number" 
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 ${theme === 'dark' ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900 font-medium'}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t.gender}</label>
                  <select 
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 ${theme === 'dark' ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900 font-medium'}`}
                  >
                    <option value="Male">{t.male}</option>
                    <option value="Female">{t.female}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t.specialities}</label>
                <select 
                  value={formData.specialityID}
                  onChange={(e) => setFormData({ ...formData, specialityID: parseInt(e.target.value) })}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 ${theme === 'dark' ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900 font-medium'}`}
                >
                  {specialities.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t.enrolledSports}</label>
                <div className="flex flex-wrap gap-2">
                  {sports.map(s => (
                    <button 
                      key={s.id}
                      onClick={() => toggleSport(s.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ${formData.enrolledsports.includes(s.id) ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' : `${theme === 'dark' ? 'border-gray-700 text-gray-400 hover:bg-gray-700' : 'border-gray-200 text-gray-600 hover:bg-gray-100 hover:border-gray-300'}`}`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button onClick={handleSave} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-2xl transition-all active:scale-95 shadow-xl shadow-indigo-100 dark:shadow-none">
                {t.save}
              </button>
              <button onClick={() => setIsModalOpen(false)} className={`flex-1 border-2 font-bold py-3.5 rounded-2xl transition-all ${theme === 'dark' ? 'border-gray-700 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300'}`}>
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AthleteList;

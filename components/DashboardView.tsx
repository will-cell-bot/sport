
import React from 'react';
import { Athlete, Sport, Speciality, TranslationStrings, Theme } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface DashboardViewProps {
  athletes: Athlete[];
  sports: Sport[];
  specialities: Speciality[];
  t: TranslationStrings;
  theme: Theme;
}

const DashboardView: React.FC<DashboardViewProps> = ({ athletes, sports, specialities, t, theme }) => {
  // Stats preparation
  const sportCounts = sports.map(s => ({
    name: s.name,
    count: athletes.filter(a => a.enrolledsports.includes(s.id)).length
  }));

  const specialityData = specialities.map(sp => ({
    name: sp.name,
    value: athletes.filter(a => a.specialityID === sp.id).length
  })).filter(d => d.value > 0);

  const stats = [
    { label: t.totalAthletes, value: athletes.length, color: 'indigo' },
    { label: t.sports, value: sports.length, color: 'emerald' },
    { label: t.specialities, value: specialities.length, color: 'blue' },
    { label: 'Avg. Age', value: (athletes.reduce((acc, curr) => acc + curr.age, 0) / athletes.length).toFixed(1), color: 'amber' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => (
          <div key={idx} className={`p-6 rounded-2xl shadow-sm border transition-all hover:shadow-md ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">{s.label}</p>
            <p className={`text-4xl font-extrabold ${theme === 'dark' ? `text-${s.color}-400` : `text-${s.color}-600`}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`p-6 rounded-2xl shadow-sm border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white">Athletes per Sport</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sportCounts}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: theme === 'dark' ? '#9ca3af' : '#4b5563', fontSize: 12, fontWeight: 600}} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: 'rgba(0,0,0,0.05)'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', background: theme === 'dark' ? '#1f2937' : '#ffffff', color: theme === 'dark' ? '#fff' : '#000'}} 
                />
                <Bar dataKey="count" fill="#4F46E5" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`p-6 rounded-2xl shadow-sm border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white">Specialty Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={specialityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {specialityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#4F46E5', '#10B981', '#3B82F6', '#F59E0B', '#EF4444'][index % 5]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', background: theme === 'dark' ? '#1f2937' : '#ffffff'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Athletes Table Preview */}
      <div className={`p-6 rounded-2xl shadow-sm border overflow-hidden ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
         <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white">Recent Enrolled Athletes</h3>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700">
                     <th className="pb-3 pr-4">Athlete</th>
                     <th className="pb-3 px-4">Gender</th>
                     <th className="pb-3 px-4">Specialty</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {athletes.slice(0, 5).map(a => (
                    <tr key={a.id} className="text-sm">
                       <td className="py-4 pr-4">
                          <div className="flex items-center gap-3">
                             <img src={`https://picsum.photos/seed/${a.id}/32/32`} className="w-8 h-8 rounded-full border border-gray-100 dark:border-gray-600" />
                             <span className="font-bold text-gray-900 dark:text-gray-100">{a.name}</span>
                          </div>
                       </td>
                       <td className="py-4 px-4 font-medium text-gray-700 dark:text-gray-300">{a.gender}</td>
                       <td className="py-4 px-4 font-medium text-gray-700 dark:text-gray-300">{specialities.find(s => s.id === a.specialityID)?.name}</td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default DashboardView;

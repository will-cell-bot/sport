
import React, { useState, useEffect, useMemo } from 'react';
import { User, Athlete, Language, Theme, Sport, Speciality, Level } from './types';
import { INITIAL_USERS, INITIAL_ATHLETES, INITIAL_SPORTS, INITIAL_SPECIALITIES, INITIAL_LEVELS, TRANSLATIONS } from './constants';
import LoginForm from './components/LoginForm';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import AthleteList from './components/AthleteList';

const App: React.FC = () => {
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // App Data State (mimicking a database)
  const [athletes, setAthletes] = useState<Athlete[]>(INITIAL_ATHLETES);
  const [sports] = useState<Sport[]>(INITIAL_SPORTS);
  const [specialities] = useState<Speciality[]>(INITIAL_SPECIALITIES);
  const [levels] = useState<Level[]>(INITIAL_LEVELS);

  // Settings State
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('fr');
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'athletes' | 'sports' | 'settings'>('dashboard');

  useEffect(() => {
    // Sync theme with document class
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-gray-900', 'text-white');
      document.body.classList.remove('bg-gray-50', 'text-gray-900');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.add('bg-gray-50', 'text-gray-900');
      document.body.classList.remove('bg-gray-900', 'text-white');
    }
  }, [theme]);

  const t = useMemo(() => TRANSLATIONS[language], [language]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setTheme(user.defaultTheme as Theme);
    setLanguage(user.language.toLowerCase().includes('french') || user.language === 'French' ? 'fr' : 'en');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'fr' : 'en');

  // CRUD for Athletes
  const deleteAthlete = (id: number) => {
    setAthletes(prev => prev.filter(a => a.id !== id));
  };

  const updateAthlete = (updated: Athlete) => {
    setAthletes(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  const addAthlete = (newAthlete: Omit<Athlete, 'id'>) => {
    const id = Math.max(...athletes.map(a => a.id), 0) + 1;
    setAthletes(prev => [...prev, { ...newAthlete, id }]);
  };

  if (!currentUser) {
    return (
      <div className={`min-h-screen transition-colors duration-500 flex items-center justify-center p-4 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
        <LoginForm onLogin={handleLogin} theme={theme} language={language} toggleLanguage={toggleLanguage} />
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        t={t} 
        theme={theme}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          user={currentUser} 
          theme={theme} 
          toggleTheme={toggleTheme} 
          language={language} 
          toggleLanguage={toggleLanguage} 
          t={t}
        />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeTab === 'dashboard' && (
            <DashboardView 
              athletes={athletes} 
              sports={sports} 
              specialities={specialities} 
              t={t} 
              theme={theme} 
            />
          )}
          {activeTab === 'athletes' && (
            <AthleteList 
              athletes={athletes} 
              sports={sports} 
              specialities={specialities} 
              levels={levels}
              onDelete={deleteAthlete}
              onUpdate={updateAthlete}
              onAdd={addAthlete}
              t={t}
              theme={theme}
            />
          )}
          {activeTab === 'sports' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sports.map(s => (
                  <div key={s.id} className={`p-6 rounded-2xl shadow-sm border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
                    <h3 className="text-xl font-bold mb-2">{s.name}</h3>
                    <p className="text-sm opacity-70 mb-4">{s.description}</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${s.individual ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                      {s.individual ? 'Individual' : 'Team'}
                    </span>
                  </div>
                ))}
             </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;

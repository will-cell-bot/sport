
import React, { useState } from 'react';
import { User, Language, Theme } from '../types';
import { INITIAL_USERS, TRANSLATIONS } from '../constants';

interface LoginFormProps {
  onLogin: (user: User) => void;
  theme: Theme;
  language: Language;
  toggleLanguage: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, theme, language, toggleLanguage }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const t = TRANSLATIONS[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = INITIAL_USERS.find(u => u.username === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError(t.invalidLogin);
    }
  };

  return (
    <div className={`w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl transition-all duration-300 transform border-2 ${theme === 'dark' ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-white shadow-indigo-200/50'}`}>
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-200 dark:shadow-none">P</div>
          <h1 className="text-3xl font-black tracking-tighter text-gray-900 dark:text-white">ProSport</h1>
        </div>
        <button 
          onClick={toggleLanguage}
          className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700 text-gray-300' : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700'}`}
        >
          {language === 'en' ? 'FR' : 'EN'}
        </button>
      </div>

      <h2 className="text-4xl font-black mb-2 text-gray-900 dark:text-white">{t.welcome}</h2>
      <p className={`mb-10 font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Manage your high-performance athletes.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>{t.username}</label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={`w-full px-5 py-4 rounded-2xl border-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all ${theme === 'dark' ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 font-medium focus:border-indigo-500'}`}
            placeholder="John Doe"
            required
          />
        </div>
        <div>
          <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>{t.password}</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full px-5 py-4 rounded-2xl border-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all ${theme === 'dark' ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 font-medium focus:border-indigo-500'}`}
            placeholder="••••••••"
            required
          />
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 rounded-xl">
            <p className="text-red-600 dark:text-red-400 text-sm font-bold text-center">{error}</p>
          </div>
        )}

        <button 
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 px-6 rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-none transition-all transform active:scale-95 mt-4 text-lg"
        >
          {t.login}
        </button>
      </form>

      <div className="mt-10 pt-8 border-t-2 border-gray-50 dark:border-gray-700/50 text-center">
        <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Demo Credentials</p>
        <p className="text-sm font-bold text-indigo-600 mt-1">John Doe / password123</p>
      </div>
    </div>
  );
};

export default LoginForm;

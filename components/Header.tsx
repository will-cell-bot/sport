
import React from 'react';
import { User, TranslationStrings, Theme, Language } from '../types';

interface HeaderProps {
  user: User;
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  toggleLanguage: () => void;
  t: TranslationStrings;
}

const Header: React.FC<HeaderProps> = ({ user, theme, toggleTheme, language, toggleLanguage, t }) => {
  return (
    <header className={`px-8 py-4 flex items-center justify-between border-b sticky top-0 z-10 glass transition-colors duration-300 ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200 shadow-sm'}`}>
      <h2 className="text-xl font-bold hidden md:block text-gray-900 dark:text-white">
        {t.welcome}, <span className="text-indigo-600">{user.username}</span>
      </h2>
      <div className="flex-1 md:hidden"></div>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className={`p-2 rounded-xl border transition-colors ${theme === 'dark' ? 'border-gray-700 bg-gray-800 hover:bg-gray-700 text-yellow-400' : 'border-gray-300 hover:bg-gray-100 text-indigo-700 shadow-sm'}`}
        >
          {theme === 'light' ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>
          )}
        </button>

        {/* Language Toggle */}
        <button 
          onClick={toggleLanguage}
          className={`px-3 py-2 rounded-xl border text-sm font-bold transition-colors ${theme === 'dark' ? 'border-gray-700 bg-gray-800 hover:bg-gray-700' : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-800 shadow-sm'}`}
        >
          {language === 'en' ? 'EN' : 'FR'}
        </button>

        {/* User Badge */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold leading-none text-gray-900 dark:text-gray-100">{user.username}</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 font-bold uppercase mt-1 tracking-wider">{user.role}</p>
          </div>
          <img 
            src={`https://picsum.photos/seed/${user.id}/40/40`} 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-indigo-600 shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;

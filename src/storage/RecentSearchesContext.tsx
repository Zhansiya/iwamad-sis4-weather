import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearches = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearches | null>(null);

// One list for every screen: Home and the weather screen see the same cities.
export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  // load once, when the app starts
  useEffect(() => {
    loadRecent().then(setRecent);
  }, []);

  // write inside add and remove, so the saved list is always the one on screen
  function add(city: string) {
    setRecent((current) => {
      const next = addRecent(current, city);
      saveRecent(next);
      return next;
    });
  }

  function remove(city: string) {
    setRecent((current) => {
      const next = removeRecent(current, city);
      saveRecent(next);
      return next;
    });
  }

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches(): RecentSearches {
  const value = useContext(RecentSearchesContext);
  if (!value) {
    throw new Error('useRecentSearches must be used inside <RecentSearchesProvider>');
  }
  return value;
}

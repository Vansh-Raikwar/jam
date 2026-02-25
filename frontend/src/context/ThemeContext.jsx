import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark'); // 'dark' | 'light'
  const [loading, setLoading] = useState(true);

  // Load theme from backend on mount
  useEffect(() => {
    axios
      .get('/api/theme')
      .then((res) => {
        setTheme(res.data.mode);
      })
      .catch(() => {
        // Fallback to localStorage
        const saved = localStorage.getItem('habitTracker_theme') || 'dark';
        setTheme(saved);
      })
      .finally(() => setLoading(false));
  }, []);

  // Apply theme to DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('habitTracker_theme', theme);
  }, [theme]);

  // Toggle theme — calls backend (Lantern component triggers this)
  const toggleTheme = async () => {
    try {
      const res = await axios.patch('/api/theme/toggle');
      setTheme(res.data.mode);
    } catch {
      // Fallback to client-side toggle
      setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, loading }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};

import { createContext, useContext, useEffect, useState } from 'react';

// Dark / Light tema yönetimi için Context
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Sayfa ilk açıldığında kayıtlı temayı localStorage'dan oku (varsayılan: light)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
  });

  // Tema değiştiğinde HTML kök özniteliğini ve localStorage kaydını güncelle
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Bileşenlerin tema durumuna kolay erişimi için özel hook
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme, ThemeProvider içinde kullanılmalıdır.');
  }
  return context;
}

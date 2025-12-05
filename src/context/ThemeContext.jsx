import {createContext, useContext, useEffect, useState} from "react";

const ThemeContext = createContext()

export const ThemeProvider = ({children}) => {

	// 1. Начальная тема — из localStorage или по умолчанию светлая
	const [theme, setTheme] = useState(() => {
		return localStorage.getItem("theme") || "light";
	})

	// 2. При смене темы — записываем в localStorage и на html ставим класс
	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme);
		localStorage.setItem("theme", theme);
	}, [theme]);

	// 3. Функция переключения
	const toggleTheme = () => {
		setTheme(prev => (prev === "light" ? "dark" : "light"));
	};

	// 4. Контекст
	return (
		<ThemeContext.Provider value={{theme, toggleTheme}}>
			{children}
		</ThemeContext.Provider>
	);
}

// хук для использования
export const useTheme = () => useContext(ThemeContext);
import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";
import styles from "../Header/Header.module.css"; // Используем те же стили, что и Header

import svgMoon from "../../assets/icons/moon.svg";
import svgSun from "../../assets/icons/sun.svg";
import { ReactComponent as BurgerIcon } from "../../assets/icons/burger.svg";
import { ReactComponent as CloseIcon } from "../../assets/icons/close.svg";

const Navigation = () => {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const navRef = useRef(null);

    const closeMenu = () => setIsNavOpen(false);

    // Обработка клика вне меню
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isNavOpen && navRef.current && !navRef.current.contains(event.target)) {
                closeMenu();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isNavOpen]);

    // Блокировка скролла
    useEffect(() => {
        document.body.style.overflow = isNavOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isNavOpen]);

    // Закрытие при ресайзе
    useEffect(() => {
        const onResize = () => { if (window.innerWidth > 986) closeMenu(); };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    return (
        <nav className={styles["site-header__nav"]} ref={navRef}>
            <ul className={`${styles["site-header__menu"]} ${isNavOpen ? styles["is-open"] : ""}`}>
                <li><a href="#hero" onClick={closeMenu}>ГЛАВНАЯ</a></li>
                <li><a href="#about" onClick={closeMenu}>О СЕБЕ</a></li>
                <li><a href="#skills" onClick={closeMenu}>НАВЫКИ</a></li>
                <li><a href="#works" onClick={closeMenu}>РАБОТЫ</a></li>
                <li><a href="#contact" onClick={closeMenu}>КОНТАКТЫ</a></li>
            </ul>

            <button
                className={styles["site-header__burger"]}
                aria-label={isNavOpen ? "Закрыть меню" : "Открыть меню"}
                onClick={() => setIsNavOpen(!isNavOpen)}
            >
                {isNavOpen ? (
                    <CloseIcon className={styles["site-header__icon"]} />
                ) : (
                    <BurgerIcon className={styles["site-header__icon"]} />
                )}
            </button>

            <button
                className={styles["site-header__theme-toggle"]}
                aria-label="Переключить тему"
                onClick={toggleTheme}
            >
                <img
                    src={theme === "light" ? svgMoon : svgSun}
                    alt={theme === "light" ? "Тёмная тема" : "Светлая тема"}
                />
            </button>
        </nav>
    );
};

export default Navigation;
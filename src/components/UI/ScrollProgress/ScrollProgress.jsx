import { useEffect, useState } from "react";
import styles from "./ScrollProgress.module.css";

const ScrollProgress = () => {
	const [scrollWidth, setScrollWidth] = useState(0);

	useEffect(() => {
		const handleScroll = () => {
			// Высота всего документа
			const docHeight = document.documentElement.scrollHeight;
			// Высота окна браузера
			const winHeight = window.innerHeight;
			// Текущая прокрутка сверху
			const scrollTop = window.scrollY;

			// Вычисляем высоту, доступную для прокрутки
			const scrollTotal = docHeight - winHeight;

			// Если прокручивать нечего, ширина 0
			if (scrollTotal <= 0) {
				setScrollWidth(0);
				return;
			}

			// Вычисляем процент
			const scrollPercent = (scrollTop / scrollTotal) * 100;
			setScrollWidth(scrollPercent);
		};

		// Добавляем слушатель
		window.addEventListener("scroll", handleScroll);

		// Вызываем сразу, чтобы полоса обновилась при загрузке страницы
		handleScroll();

		// Удаляем слушатель при размонтировании компонента (cleanup)
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	return (
		<div className={styles["scroll-progress"]} style={{ width: `${scrollWidth}%` }}/>
	);
};

export default ScrollProgress;
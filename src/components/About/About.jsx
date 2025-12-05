import {useState} from "react";
import styles from "./About.module.css";
import "../../styles/common.css";

import photoImg from "../../assets/images/foto.png";

import Button from "../UI/Button/Button";

const About = () => {
	// Состояние для раскрытия текста (false = скрыто, true = раскрыто)
	const [isExpanded, setIsExpanded] = useState(false);

	// Функция переключения
	const toggleReadMore = () => {
		setIsExpanded(!isExpanded);
	};

	return (
		<section className={styles["about-section"]} id="about">
			<div className={`container ${styles["about-section__container"]}`}>

				<div className={styles["about-section__text"]}>
					<h2 className={styles["about-section__title"]}>О себе</h2>

					<p className={styles["about-section__intro"]}>
						Привет! Я — <strong>UX/UI-дизайнер Дарья</strong>. Каждый проект для&nbsp;меня — это возможность
						доказать,
						как&nbsp;<strong>продуманный дизайн</strong> помогает достигать целей.
						В основе моего подхода лежит поиск максимально <strong>эффективных
						решений</strong> для&nbsp;бизнеса и&nbsp;пользователей.
					</p>

					<div className={`${styles["about-section__hidden-text"]} ${isExpanded ? styles["show"] : ""}`}>
						<p>
							Я ценю <strong>системность</strong> и&nbsp;<strong>практический опыт</strong> в&nbsp;работе.
							В 2024 году я стала финалисткой Международной олимпиады «IT-Планета».
							Подготовка к&nbsp;ней помогла мне <strong>прокачать системное
							мышление</strong> и&nbsp;научила выстраивать логику даже в&nbsp;самых <strong>масштабных
							проектах</strong>.
						</p>
						<p>
							В 2025 году я прошла <strong>стажировку дизайнером сайтов</strong> в&nbsp;конструкторе
							Базиум.
							Там я углубилась в&nbsp;работу с&nbsp;интерфейсами и&nbsp;научилась делать их не&nbsp;только
							красивыми, но и&nbsp;<strong>результативными</strong>, фокусируясь на&nbsp;пользовательском
							опыте и&nbsp;бизнес-метриках.
						</p>
					</div>

					<Button name="secondary" className={styles["about-section__toggle-btn"]}
							onClick={toggleReadMore}>{isExpanded ? "Свернуть" : "Развернуть"}</Button>
				</div>

				<div className={styles["about-section__image-wrapper"]}>
					<img
						src={photoImg}
						alt="Фото Дарьи"
						className={styles["about-section__photo"]}
					/>
				</div>

			</div>
		</section>
	);
};

export default About;
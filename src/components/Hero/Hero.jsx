import styles from "./Hero.module.css";
import "../../styles/common.css";

import arrowIcon from "../../assets/icons/arrow.svg";
import loupeIcon from "../../assets/icons/loupe.svg";
import lightningIcon from "../../assets/icons/lightning.svg";
import fireIcon from "../../assets/icons/fire.svg";

import Button from "../UI/Button/Button";

const Hero = () => {
	return (
		<section className={styles["hero-section"]} id="hero">
			<div className={`container ${styles["hero-section__container"]}`}>

				<div className={styles["hero-section__content"]}>
					<h1 className={styles["hero-section__title"]}>Создаю дизайны, что&nbsp;вдохновляют</h1>
					<p className={styles["hero-section__subtitle"]}>Превращаю идеи в&nbsp;функциональный и&nbsp;красивый
						дизайн. Создаю проекты — от&nbsp;брендинга до&nbsp;веб-платформ.</p>
					<div className={styles["hero-section__actions"]}>
						<Button href="#works" name="primary">Смотреть работы
							<img
								src={arrowIcon}
								alt="Иконка стрелки"
								style={{marginLeft: "10px", transform: "rotate(360deg)"}}
							/>
						</Button>
						<Button href="#contact" name="secondary">Связаться со&nbsp;мной</Button>
					</div>
				</div>

				<div className={styles["hero-section__perks-card-wrapper"]}>
					<div className={styles["hero-section__perks-card"]}>
						<ul className={styles["hero-section__perks-list"]}>
							<li>
								<div className={styles["icon-wrapper"]}>
									<img src={loupeIcon} alt="Иконка лупы"/>
								</div>
								<span className={styles["hero-span"]}>Внимательна к&nbsp;деталям в&nbsp;работе</span>
							</li>
							<li>
								<div className={styles["icon-wrapper"]}>
									<img src={lightningIcon} alt="Иконка молнии"/>
								</div>
								<span className={styles["hero-span"]}>Быстро обучаюсь новым инструментам</span>
							</li>
							<li>
								<div className={styles["icon-wrapper"]}>
									<img src={fireIcon} alt="Иконка огня"/>
								</div>
								<span
									className={styles["hero-span"]}>Изучаю тренды и&nbsp;применяю их в&nbsp;проектах</span>
							</li>
						</ul>
					</div>
				</div>

			</div>
		</section>
	);
};

export default Hero;
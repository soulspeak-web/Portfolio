import styles from "./Footer.module.css";
import "../../styles/common.css";

import logoFooter from "../../assets/icons/logo2.svg";
import iconTg from "../../assets/icons/tg.svg";
import iconVk from "../../assets/icons/vk.svg";
import iconWa from "../../assets/icons/whatsapp.svg";

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className={styles["site-footer"]} id="footer">
			<div className="container">

				{/* Верхняя часть футера */}
				<div className={styles["site-footer__top"]}>

					{/* Колонка 1: Описание */}
					<div className={styles["site-footer__about"]}>
						<a href="#hero">
							<img
								src={logoFooter}
								alt="Логотип MEDARIA"
								className={styles["site-footer__logo"]}
							/>
						</a>
						<p>
							UX/UI дизайнер, создающий современные цифровые продукты, которые
							решают бизнес-задачи и&nbsp;радуют пользователей.
						</p>
					</div>

					{/* Колонка 2: Навигация */}
					<nav className={styles["site-footer__nav"]}>
						<h4>Навигация</h4>
						<ul>
							<li><a href="#hero">Главная</a></li>
							<li><a href="#about">О себе</a></li>
							<li><a href="#skills">Навыки</a></li>
							<li><a href="#works">Работы</a></li>
							<li><a href="#contact">Контакты</a></li>
						</ul>
					</nav>

					{/* Колонка 3: Соцсети */}
					<div className={styles["site-footer__socials"]}>
						<h4>Социальные сети</h4>
						<div className={styles["social-icons"]}>
							<a
								href="https://t.me/loviexssdasch"
								target="_blank"
								rel="noreferrer"
								aria-label="Telegram"
							>
								<img src={iconTg} alt="Иконка Telegram"/>
							</a>
							<a
								href="https://vk.com/calledperch"
								target="_blank"
								rel="noreferrer"
								aria-label="ВКонтакте"
							>
								<img src={iconVk} alt="Иконка ВКонтакте"/>
							</a>
							<a
								href="https://wa.me/79266778310"
								target="_blank"
								rel="noreferrer"
								aria-label="WhatsApp"
							>
								<img src={iconWa} alt="Иконка WhatsApp"/>
							</a>
						</div>
					</div>

				</div>

				{/* Разделитель */}
				<hr className={styles["site-footer__divider"]}/>

				{/* Нижняя часть футера */}
				<div className={styles["site-footer__bottom"]}>
					<p>&copy; {currentYear} MEDARIA. Все права защищены.</p>
					<a href="#">Политика конфиденциальности</a>
				</div>

			</div>
		</footer>
	);
};

export default Footer;
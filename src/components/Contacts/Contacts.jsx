import styles from "./Contacts.module.css";
import "../../styles/common.css";

import { personalInfo } from "../../data/dataPersonalInfo";

import ContactForm from "../UI/ContactForm/ContactForm";

const Contacts = () => {
	return (
		<section className={styles["contact-section"]} id="contact">
			<div className={`container ${styles["contact-section__container"]}`}>

				<div className={styles["contact-section__info"]}>
					<h2 className={styles["contact-section__title"]}>Контакты</h2>
					<p className={styles["contact-section__subtitle"]}>
						Открыта к&nbsp;новым проектам и&nbsp;сотрудничеству. Давайте обсудим вашу задачу!
					</p>

					<ul className={styles["contact-section__list"]}>
						{personalInfo.map((item) => (
							<li key={item.id}>
								<div className={styles["icon-wrapper"]}>
									<img src={item.icon} alt={item.alt}/>
								</div>
								<div className={styles["text-wrapper"]}>
									<span className={styles["label"]}>{item.label}</span>
									{item.href ? (
										<a href={item.href}>{item.text}</a>
									) : (
										<span>{item.text}</span>
									)}
								</div>
							</li>
						))}
					</ul>
				</div>

				<ContactForm/>

			</div>
		</section>
	);
};

export default Contacts;
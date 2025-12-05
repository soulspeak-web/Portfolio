import styles from "./SkillCard.module.css";

const SkillCard = ({icon, alt, title, description, list}) => {
	return (
		<article className={styles["skill-card"]}>
			<div className={styles["skill-card__icon"]}>
				<img src={icon} alt={alt}/>
			</div>
			<h3 className={styles["skill-card__title"]}>{title}</h3>
			<p className={styles["skill-card__description"]}>
				{description}
			</p>
			<ul className={styles["skill-card__list"]}>
				{list.map((item, index) => (
					<li key={index}>{item}</li>
				))}
			</ul>
		</article>
	);
};

export default SkillCard;
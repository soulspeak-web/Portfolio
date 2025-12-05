import styles from "./ProjectCard.module.css";

import svgIconDemo from "../../../assets/icons/demo.svg";
import svgIconGit from "../../../assets/icons/github.svg";
import svgIconGitDark from "../../../assets/icons/gitdark.svg";

import {useTheme} from "../../../context/ThemeContext";

import Button from "../Button/Button";

const ProjectCard = ({image, alt, title, description, tags, demoLink, codeLink, isMergedImage}) => {
	const {theme} = useTheme();

	return (
		<article className={styles["project-card"]}>
			<div
				className={`${styles["project-card__image"]} ${isMergedImage ? styles["project-card__image--merged"] : ""}`}>
				<img src={image} alt={alt}/>
			</div>

			<div className={styles["project-card__content"]}>
				<h3>{title}</h3>
				<p>{description}</p>

				<div className={styles["project-card__tags"]}>
					{tags.map((tag, index) => (
						<span key={index}>{tag}</span>
					))}
				</div>

				<div className={styles["project-card__buttons"]}>
					<Button className={styles["project-card__btn"]} href={demoLink} name="primary" target="_blank">
						<img src={svgIconDemo} alt="Иконка Демо"/>Демо
					</Button>

					{codeLink ? (
						<Button className={styles["project-card__btn"]} href={codeLink} name="secondary"
								target="_blank">
							<img src={theme === "light" ? svgIconGit : svgIconGitDark} alt="Иконка GitHub"/>Код
						</Button>
					) : (
						<Button href={"" + codeLink} name="secondary"
								className={`${styles["project-card__btn"]} ${styles["btn-disabled"]}`} target="_blank">
							<img src={theme === "light" ? svgIconGit : svgIconGitDark} alt="Иконка GitHub"/>Код
						</Button>
					)}
				</div>
			</div>
		</article>
	);
};

export default ProjectCard;
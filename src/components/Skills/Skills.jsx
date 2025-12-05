import styles from "./Skills.module.css";
import "../../styles/common.css";

import { skills } from "../../data/dataSkills";

import SkillCard from "../UI/SkillCard/SkillCard";

const Skills = () => {
	return (
		<section className={styles["skills-section"]} id="skills">
			<div className={`container ${styles["skills-section__container"]}`}>

				<div className={styles["skills-section__header"]}>
					<h2 className={styles["skills-section__title"]}>Мои навыки</h2>
					<p className={styles["skills-section__subtitle"]}>Инструментарий для&nbsp;создания эффективных
						дизайн-решений</p>
				</div>

				<div className={styles["skills-section__grid"]}>
					{skills.map((skill) => (
						<SkillCard key={skill.id} {...skill} />
					))}
				</div>

			</div>
		</section>
	);
};

export default Skills;
import {useState, useMemo} from "react";
import styles from "./Portfolio.module.css";
import "../../styles/common.css";

import { portfolio, filterCategories } from "../../data/dataPortfolio";

import ProjectCard from "../UI/ProjectCard/ProjectCard";

const Portfolio = () => {
	// Состояние активного фильтра (по умолчанию 'all')
	const [activeFilter, setActiveFilter] = useState("all");

	// Фильтрация проектов
	// Используем useMemo, чтобы не пересчитывать массив при каждом рендере, если фильтр не менялся
	const filteredProjects = useMemo(() => {
		if (activeFilter === "all") {
			return portfolio;
		}
		return portfolio.filter((project) => project.category === activeFilter);
	}, [activeFilter]);

	// Обработчик клика по фильтру
	const handleFilterClick = (e, categoryValue) => {
		e.preventDefault();
		setActiveFilter(categoryValue);
	};

	return (
		<section className={styles["portfolio-section"]} id="works">
			<div className="container">
				<div className={styles["portfolio-section__header"]}>
					<h2 className={styles["portfolio-section__title"]}>Работы</h2>
					<p className={styles["portfolio-section__subtitle"]}>
						Кейсы, раскрывающие путь от&nbsp;задачи до&nbsp;результата
					</p>
				</div>

				<nav className={styles["portfolio-section__filters"]}>
					{filterCategories.map((filter) => (
						<a
							key={filter.value}
							href="#"
							className={`${styles["filter-btn"]} ${activeFilter === filter.value ? styles["active"] : ""}`}
							onClick={(e) => handleFilterClick(e, filter.value)}>
							{filter.name}
						</a>
					))}
				</nav>

				<div
					className={`${styles["portfolio-section__grid"]} ${filteredProjects.length === 1 ? styles["single-project"] : ""}`}>
					{filteredProjects.map((project) => (
						<ProjectCard key={project.id} {...project} />
					))}
				</div>

			</div>
		</section>
	);
};

export default Portfolio;
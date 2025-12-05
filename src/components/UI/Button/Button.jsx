import styles from "./Button.module.css";

const Button = ({href, name = "primary", className = "", children, ...props}) => {
	// Определяем тег: если передан href — это ссылка <a>, иначе кнопка <button>
	const Tag = href ? "a" : "button";

	// Собираем классы
	const combinedClasses = `${styles["btn"]} ${styles["btn-" + name]} ${className}`.trim();

	return (
		<Tag href={href} className={combinedClasses} {...props}>
			{children}
		</Tag>
	);
};

export default Button;

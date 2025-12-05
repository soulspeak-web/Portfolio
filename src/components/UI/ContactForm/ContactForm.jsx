import { useState } from "react";
import styles from "./ContactForm.module.css";
import { getValidationResult } from "../../../utils/validationUtils";
import Button from "../Button/Button";

const ContactForm = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	});

	const [fieldStatus, setFieldStatus] = useState({
		name: { type: "", text: "" },
		email: { type: "", text: "" },
	});

	const handleChange = (e) => {
		const { id, value } = e.target;

		setFormData((prev) => ({
			...prev,
			[id]: value,
		}));

		if (id === "name" || id === "email") {
			const result = getValidationResult(id, value);
			setFieldStatus((prev) => ({
				...prev,
				[id]: result,
			}));
		}
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const nameValidation = getValidationResult("name", formData.name);
		const emailValidation = getValidationResult("email", formData.email);

		if (nameValidation.type === "error" || emailValidation.type === "error") {
			setFieldStatus({
				name: nameValidation,
				email: emailValidation,
			});
			return;
		}

		alert("Спасибо! Ваше сообщение успешно отправлено!");

		setFormData({ name: "", email: "", message: "" });
		setFieldStatus({
			name: { type: "", text: "" },
			email: { type: "", text: "" },
		});
	};

	const getInputClass = (fieldName) => {
		const status = fieldStatus[fieldName].type;
		return status === "error"
			? styles["input-error"]
			: status === "success"
				? styles["input-success"]
				: "";
	};

	return (
		<div className={styles["contact-section__form-wrapper"]}>
			<h3>Напишите мне</h3>
			<form onSubmit={handleSubmit} noValidate>

				<div className={styles["form-group"]}>
					<label htmlFor="name">* Ваше имя</label>
					<input
						type="text"
						id="name"
						placeholder="Мария"
						required
						value={formData.name}
						onChange={handleChange}
						className={getInputClass("name")}
					/>
					{fieldStatus.name.text && (
						<small
							className={
								fieldStatus.name.type === "error"
									? styles["error-message"]
									: styles["success-message"]
							}
						>
							{fieldStatus.name.text}
						</small>
					)}
				</div>

				<div className={styles["form-group"]}>
					<label htmlFor="email">* Email</label>
					<input
						type="email"
						id="email"
						placeholder="maria25@gmail.com"
						required
						value={formData.email}
						onChange={handleChange}
						className={getInputClass("email")}
					/>
					{fieldStatus.email.text && (
						<small
							className={
								fieldStatus.email.type === "error"
									? styles["error-message"]
									: styles["success-message"]
							}
						>
							{fieldStatus.email.text}
						</small>
					)}
				</div>

				<div className={styles["form-group"]}>
					<label htmlFor="message">Сообщение</label>
					<textarea
						id="message"
						rows="5"
						placeholder="Расскажите о вашем проекте..."
						value={formData.message}
						onChange={handleChange}
					></textarea>
				</div>

				<Button type="submit" name="primary" className={styles["submit-button"]}>
					Отправить сообщение
				</Button>
			</form>
		</div>
	);
};

export default ContactForm;
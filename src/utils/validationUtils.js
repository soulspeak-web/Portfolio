const REGEX = {
	name: /^[A-Za-zА-Яа-яЁё\s-]{2,30}$/,
	email: /^(?!.*\.\.)[A-Za-z0-9._%+-]{2,}@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
};

export const validateName = (value) => {
	const val = value.trim();
	if (!val) {
		return {type: "error", text: "Поле «Имя» обязательно для заполнения"};
	}
	if (!REGEX.name.test(val)) {
		return {
			type: "error",
			text: "Имя должно содержать только буквы, пробелы или дефисы (2–30 символов)",
		};
	}
	return {type: "success", text: "Имя заполнено корректно"};
};

export const validateEmail = (value) => {
	const val = value.trim();
	if (!val) {
		return {type: "error", text: "Поле «Email» обязательно для заполнения"};
	}
	if (!REGEX.email.test(val)) {
		return {
			type: "error",
			text: "Введите корректный email (например, example@mail.com). Адрес должен содержать символ '@', корректный домен и не содержать подряд две точки.",
		};
	}
	return {type: "success", text: "Email введён корректно"};
};

export const getValidationResult = (fieldName, value) => {
	switch (fieldName) {
		case "name":
			return validateName(value);
		case "email":
			return validateEmail(value);
		default:
			return {type: "", text: ""};
	}
};
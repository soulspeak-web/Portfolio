import iconEmail from "../assets/icons/email.svg";
import iconPhone from "../assets/icons/phone.svg";
import iconMap from "../assets/icons/map.svg";
import iconTime from "../assets/images/time.png";

export const personalInfo = [
	{
		id: 1,
		icon: iconEmail,
		alt: "Иконка Email",
		label: "Email",
		text: "daryamedvetskaya@gmail.com",
		href: "mailto:daryamedvetskaya@gmail.com",
	},
	{
		id: 2,
		icon: iconPhone,
		alt: "Иконка телефона",
		label: "Телефон",
		text: "+7 (926) 677-83-10",
		href: "tel:+79266778310",
	},
	{
		id: 3,
		icon: iconMap,
		alt: "Иконка местоположения",
		label: "Местоположение",
		text: "Россия, Москва",
		href: null
	},
	{
		id: 4,
		icon: iconTime,
		alt: "Иконка часов",
		label: "Рабочее время",
		text: "ПН-ПТ 10:00-21:00",
		href: null,
	},
];
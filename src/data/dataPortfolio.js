import omutImg from "../assets/images/omut.png";
import smileImg from "../assets/images/smile.png";
import egoImg from "../assets/images/ego.png";
import vikaImg from "../assets/images/vika.png";
import payotImg from "../assets/images/payot.png";
import donutellaImg from "../assets/images/donutella.png";
import doubleImg from "../assets/images/double.png";
import medsmartImg from "../assets/images/medsmart.png";
import sleepImg from "../assets/images/sleep.png";

export const portfolio = [
	{
		id: 1,
		category: "uxui",
		image: omutImg,
		alt: "Сайт для тату-студии «Омут»",
		title: "Сайт для тату-студии «Омут»",
		description: "Лендинг в\u00A0нежных оттенках, созданный на\u00A0конструкторе Базиум",
		tags: ["Базиум", "Figma"],
		demoLink: "https://drive.google.com/drive/folders/1NHKkQHhch57dCtj2KFimEVonHlKhvYKP?usp=sharing",
		codeLink: null
	},
	{
		id: 2,
		category: "frontend",
		image: smileImg,
		alt: "Сайт для фотостудии «Улыбайся»",
		title: "Сайт для фотостудии «Улыбайся»",
		description: "Учебный проект — адаптивный лендинг, разработанный по\u00A0ТЗ",
		tags: ["HTML", "CSS", "Java Script"],
		demoLink: "https://drive.google.com/drive/folders/18sO6ePqqzsUKDVROCyYPemhZ-ShrJrNw?usp=sharing",
		codeLink: "https://github.com/soulspeak-web/smile"
	},
	{
		id: 3,
		category: "uxui",
		image: egoImg,
		alt: "Сайт для барбершопа «The Ego»",
		title: "Сайт для барбершопа «The Ego»",
		description: "Строгий графитово-черный лендинг, созданный на\u00A0конструкторе Базиум",
		tags: ["Базиум", "Figma"],
		demoLink: "https://drive.google.com/drive/folders/1_VJOwxpRl7jvuxPMIIo6bYS-fqfmc9PA?usp=sharing",
		codeLink: null
	},
	{
		id: 4,
		category: "graphic",
		image: vikaImg,
		alt: "Дизайн визитки «Виктория Лиханова»",
		title: "Дизайн визитки «Виктория Лиханова»",
		description: "Визитка для\u00A0профессионального тренера по\u00A0фигурному катанию",
		tags: ["Adobe Photoshop", "Figma"],
		demoLink: "https://drive.google.com/drive/folders/1Wl3CRHaPdiP90tZZE4zU_F1ZgX7FHya8?usp=sharing",
		codeLink: null
	},
	{
		id: 5,
		category: "graphic",
		image: payotImg,
		alt: "Дизайн карточки товара «Payot»",
		title: "Дизайн карточки товара «Payot»",
		description: "Продающий дизайн карточки для\u00A0маркетплейса “Крем для рук”",
		tags: ["Figma"],
		demoLink: "https://drive.google.com/drive/folders/1DGz7fJYnH00Ar-GJq3LHmWc-V1xdOUSS?usp=sharing",
		codeLink: null
	},
	{
		id: 6,
		category: "graphic",
		image: donutellaImg,
		alt: "Дизайн визитки «Donutella»",
		title: "Дизайн визитки «Donutella»",
		description: "Яркий дизайн визитки, созданный для\u00A0службы доставки пончиков",
		tags: ["Adobe Photoshop", "Figma"],
		demoLink: "https://drive.google.com/drive/folders/1VaWqn5j7vdOHpMzTdHcnyKKcnPQNRbv8?usp=sharing",
		codeLink: null
	},
	{
		id: 7,
		category: "gamedev",
		image: doubleImg,
		alt: "Интерактивная игра «Double Catch»",
		title: "Интерактивная игра «Double Catch»",
		description: "Учебный проект — мобильная игра для\u00A0сети кофеен “One and Double”",
		tags: ["Processing", "Figma"],
		demoLink: "https://drive.google.com/drive/folders/11h_sfGMt3A4OrNYVVR9GmZr17zpnNLLZ?usp=sharing",
		codeLink: "https://github.com/soulspeak-web/double-catch"
	},
	{
		id: 8,
		category: "uxui",
		image: medsmartImg,
		alt: "Дизайн веб-платформы «МЕДСМАРТ»",
		title: "Дизайн веб-платформы «МЕДСМАРТ»",
		description: "Учебный проект — экосистема для\u00A0поликлиник на\u00A0базе ИИ",
		tags: ["Figma"],
		demoLink: "https://drive.google.com/drive/folders/1MJymqLJLYxBMQ_8SkRD2m8LbbliXiVoR?usp=sharing",
		codeLink: null
	},
	{
		id: 9,
		category: "animation",
		image: sleepImg,
		alt: "Аниматик «Сон о вечности»",
		title: "Аниматик «Сон о вечности»",
		description: "Учебный проект — наглядные навыки в\u00A0раскадровке и\u00A0дизайне персонажей",
		tags: ["Figma", "Toon Boom", "CapCut"],
		demoLink: "https://drive.google.com/drive/folders/1FGVBV9t0SDq9bBdLLAkTiTiXXvqv04N-?usp=sharing",
		codeLink: null
	},
];

export const filterCategories = [
	{name: "Все", value: "all"},
	{name: "Frontend", value: "frontend"},
	{name: "Графический дизайн", value: "graphic"},
	{name: "UX/UI", value: "uxui"},
	{name: "Анимация", value: "animation"},
	{name: "GameDev", value: "gamedev"},
];
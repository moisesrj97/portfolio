import type { Locale } from "@types";

export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "en";

export const ui = {
	en: {
		htmlLang: "en",
		dateLocale: "en-GB",
		metaDescription:
			"Moisés Rodríguez, software engineer at Genially. Well-crafted software, product-minded, amplified by AI.",
		heroClauses: [
			"Well-crafted software,",
			"product-minded,",
			"amplified by AI.",
		],
		identity: "Software engineer at Genially, based in Córdoba.",
		offKeyboard:
			"Off the keyboard: animals, sport and one more game than I should.",
		portraitAlt: "Portrait of Moisés Rodríguez",
		alienHello: "Hi, earthling",
		nav: {
			home: "Home",
			path: "Path",
			projects: "Projects",
			talks: "Talks",
			writing: "Writing",
		},
		switchTo: "ES",
		switchLabel: "Leer en español",
		pathTitle: "The path so far",
		experienceTitle: "Experience",
		educationTitle: "Education",
		projectsTitle: "Projects",
		talksTitle: "Talks",
		latestTalks: "Latest talks",
		allTalks: "All talks",
		allProjects: "All projects",
		details: "Details",
		present: "now",
		archived: "Archived",
		active: "Active",
		code: "Code",
		live: "Website",
		slides: "Slides",
		video: "Video",
		writingNote: "Long-form writing, in Spanish",
		contactTitle: "Let's talk.",
		contactNote:
			"Hiring, a talk, or a chat about tests and AI: my inbox is open.",
		footer: "Handmade in Córdoba, with a little help from AI.",
		projectsDescription: "Side projects and tools I have built.",
		talksDescription:
			"Architecture, TDD, messaging and AI. Sometimes with a kitchen on fire.",
		notFoundTitle: "This page was abducted.",
		notFoundBody: "Whatever was here is now orbiting somewhere else.",
		notFoundBack: "Back to Earth",
		opensNewTab: "(opens in a new tab)",
	},
	es: {
		htmlLang: "es",
		dateLocale: "es-ES",
		metaDescription:
			"Moisés Rodríguez, software engineer en Genially. Software bien hecho, centrado en producto, amplificado con IA.",
		heroClauses: [
			"Software bien hecho,",
			"centrado en producto,",
			"amplificado con IA.",
		],
		identity: "Software engineer en Genially, desde Córdoba.",
		offKeyboard:
			"Lejos del teclado: animales, deporte y una partida más de la cuenta.",
		portraitAlt: "Retrato de Moisés Rodríguez",
		alienHello: "Hola, terrícola",
		nav: {
			home: "Inicio",
			path: "Trayectoria",
			projects: "Proyectos",
			talks: "Charlas",
			writing: "Escritura",
		},
		switchTo: "EN",
		switchLabel: "Read in English",
		pathTitle: "El camino hasta aquí",
		experienceTitle: "Experiencia",
		educationTitle: "Formación",
		projectsTitle: "Proyectos",
		talksTitle: "Charlas",
		latestTalks: "Últimas charlas",
		allTalks: "Todas las charlas",
		allProjects: "Todos los proyectos",
		details: "Detalles",
		present: "hoy",
		archived: "Archivado",
		active: "Activo",
		code: "Código",
		live: "Web",
		slides: "Diapositivas",
		video: "Vídeo",
		writingNote: "Artículos largos, en español",
		contactTitle: "Hablemos.",
		contactNote:
			"Para contratar, para una charla o para hablar de tests e IA: mi bandeja está abierta.",
		footer: "Hecho a mano en Córdoba, con un poco de ayuda de la IA.",
		projectsDescription:
			"Proyectos personales y herramientas que he construido.",
		talksDescription:
			"Arquitectura, TDD, mensajería e IA. A veces con una cocina en llamas.",
		notFoundTitle: "Esta página ha sido abducida.",
		notFoundBody: "Lo que había aquí ahora orbita en otra parte.",
		notFoundBack: "Volver a la Tierra",
		opensNewTab: "(se abre en una pestaña nueva)",
	},
} as const;

export const getLocale = (current: string | undefined): Locale =>
	current === "es" ? "es" : "en";

export const useTranslations = (locale: Locale) => ui[locale];

export const localizePath = (locale: Locale, path = "/"): string => {
	const clean = path.startsWith("/") ? path : `/${path}`;
	if (locale === defaultLocale) {
		return clean;
	}
	return clean === "/" ? `/${locale}/` : `/${locale}${clean}`;
};

export const unlocalizePath = (pathname: string): string => {
	const stripped = pathname.replace(/^\/es(?=\/|$)/, "");
	return stripped === "" ? "/" : stripped;
};

export const formatMonth = (isoMonth: string, locale: Locale): string =>
	new Date(`${isoMonth}-01T00:00:00Z`).toLocaleDateString(
		ui[locale].dateLocale,
		{ month: "short", year: "numeric", timeZone: "UTC" },
	);

export const formatDay = (date: Date, locale: Locale): string =>
	date.toLocaleDateString(ui[locale].dateLocale, {
		day: "numeric",
		month: "short",
		timeZone: "UTC",
	});

export const copy = {
	metaDescription:
		"Moisés Rodríguez, Senior Software Engineer at Genially. Well-crafted, product-minded software, amplified by AI.",
	heroClauses: [
		"Well-crafted,",
		"product-minded software,",
		"amplified by AI.",
	],
	heroMark: "software",
	role: "Senior Software Engineer",
	identity: "Senior Software Engineer at Genially.",
	alsoLove: {
		lead: "I also love",
		building: "building things",
		talking: "talking about how to build them",
	},
	offKeyboard:
		"Off the keyboard: animals, sport and one more game than I should.",
	portraitAlt: "Portrait of Moisés Rodríguez",
	alienLines: [
		"Hi, earthling.",
		"Take me to your tech lead.",
		"I come in peace. And with tests.",
		"Beam me up a pull request.",
		"We pair program on my planet too.",
		"No humans were harmed in this refactor.",
		"My other ship is a monolith.",
		"Scanning your codebase…",
	],
	nav: {
		contact: "Contact",
		path: "Approach",
		projects: "Projects",
		talks: "Talks",
		writing: "Writing",
	},
	ogImageAlt:
		"Moisés Rodríguez, Senior Software Engineer. Well-crafted, product-minded software, amplified by AI.",
	pathTitle: "How I think about software",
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
	contactNote: "Hiring, a talk, or a chat: my inbox is open.",
	footer: "Handmade in Alcalá de Henares, with a little help from AI.",
	projectsDescription: "Side projects and tools I have built.",
	talksDescription:
		"Architecture, TDD, messaging and AI. Sometimes with a kitchen on fire.",
	notFoundTitle: "This page was abducted.",
	notFoundBody: "Whatever was here is now orbiting somewhere else.",
	notFoundBack: "Back to Earth",
	opensNewTab: "(opens in a new tab)",
} as const;

const dateLocale = "en-GB";

export const formatMonth = (isoMonth: string): string =>
	new Date(`${isoMonth}-01T00:00:00Z`).toLocaleDateString(dateLocale, {
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	});

export const formatDay = (date: Date): string =>
	date.toLocaleDateString(dateLocale, {
		day: "numeric",
		month: "short",
		timeZone: "UTC",
	});

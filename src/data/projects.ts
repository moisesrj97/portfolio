import type { IProject } from "@types";

export const projects: IProject[] = [
	{
		title: "Gomander",
		description: {
			en: "Command your development workflow.",
			es: "Gestiona los comandos de tu flujo de desarrollo.",
		},
		isFeatured: true,
		isArchived: false,
		githubUrl: "https://github.com/lazylabz/gomander-app",
		liveUrl: "https://lazylabz.github.io/gomander/",
	},
	{
		title: "Express-o-Matic",
		description: {
			en: "A tool for quickly generating Express applications.",
			es: "Una herramienta para generar aplicaciones Express en un momento.",
		},
		isFeatured: true,
		isArchived: true,
		githubUrl: "https://github.com/moisesrj97/express-o-matic",
	},
	{
		title: "dotenv-switch",
		description: {
			en: "A tool for quickly changing between .env values.",
			es: "Una herramienta para cambiar rápidamente entre valores de .env.",
		},
		isFeatured: true,
		isArchived: true,
		githubUrl: "https://github.com/moisesrj97/dotenv-switch",
	},
	{
		title: "Nats GUI",
		description: {
			en: "A graphical interface for NATS events to ease development.",
			es: "Una interfaz gráfica para eventos de NATS que facilita el desarrollo.",
		},
		isFeatured: true,
		isArchived: true,
		githubUrl: "https://github.com/moisesrj97/nats-gui",
	},
];

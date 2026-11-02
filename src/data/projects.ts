import type { IProject } from "@types";

export const projects: IProject[] = [
	{
		title: "Gomander",
		description: "Command your development workflow.",
		isFeatured: true,
		isArchived: false,
		githubUrl: "https://github.com/lazylabz/gomander-app",
		liveUrl: "https://lazylabz.github.io/gomander/",
	},
	{
		title: "Express-o-Matic",
		description: "A tool for quickly generating Express applications.",
		isFeatured: true,
		isArchived: true,
		githubUrl: "https://github.com/moisesrj97/express-o-matic",
	},
	{
		title: "dotenv-switch",
		description: "A tool for quickly changing between .env values.",
		isFeatured: true,
		isArchived: true,
		githubUrl: "https://github.com/moisesrj97/dotenv-switch",
	},
	{
		title: "Nats GUI",
		description: "A graphical interface for NATS events to ease development.",
		isFeatured: true,
		isArchived: true,
		githubUrl: "https://github.com/moisesrj97/nats-gui",
	},
];

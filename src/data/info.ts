import { education } from "./education";
import { experience } from "./experience";
import { projects } from "./projects";
import { stages } from "./stages";
import { talks } from "./talks";

export const info = {
	name: "Moisés Rodríguez",
	portrait: undefined as string | undefined,
	experience,
	education,
	stages,
	socialMedia: {
		github: "https://github.com/moisesrj97",
		email: "mailto:moisesrj97@gmail.com",
		linkedin: "https://www.linkedin.com/in/moisesrodriguezjurado/",
		writing: "https://ink.moisesrj.dev/",
	},
	projects,
	talks,
};

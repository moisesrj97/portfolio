export type Locale = "en" | "es";

export type Localized<T = string> = Record<Locale, T>;

export interface IMetaHead {
	title: string;
	description: string;
	ogImageUrl: string;
}

export interface IExperience {
	company: string;
	role: Localized;
	location: Localized;
	startDate: string;
	endDate?: string;
	description: Localized<string[]>;
}

export interface IEducation {
	name: Localized;
	school: string;
	startYear: string;
	endYear?: string;
	description?: Localized;
}

export interface IProject {
	title: string;
	description: Localized;
	isFeatured: boolean;
	isArchived: boolean;
	githubUrl: string;
	liveUrl?: string;
}

export interface ITalk {
	title: string;
	date: Date;
	place: string;
	slides?: string;
	video?: string;
}

export interface IStage {
	id: "craft" | "product" | "ai";
	name: Localized;
	period: Localized;
	summary: Localized;
	evidence: Localized<string[]>;
}

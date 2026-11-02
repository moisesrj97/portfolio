export interface IMetaHead {
	title?: string;
	description: string;
	ogImageUrl: string;
}

export interface IExperience {
	company: string;
	role: string;
	location: string;
	startDate: string;
	endDate?: string;
	description: string[];
}

export interface IEducation {
	name: string;
	school: string;
	startYear: string;
	endYear?: string;
	description?: string;
}

export interface IProject {
	title: string;
	description: string;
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
	name: string;
	summary: string;
}

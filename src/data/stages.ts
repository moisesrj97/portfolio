import type { IStage } from "@types";

export const stages: IStage[] = [
	{
		id: "craft",
		name: { en: "Craft", es: "Oficio" },
		period: { en: "2021 – 2024", es: "2021 – 2024" },
		summary: {
			en: "Learning to build software properly, and teaching it.",
			es: "Aprender a construir software bien, y enseñarlo.",
		},
		evidence: {
			en: [
				"Software Craftsperson at Codurance: TDD, pairing and testing advice for client teams.",
				"Assistant teacher at ISDI Coders, mentoring bootcamp students.",
				"TDD and architecture workshops with Software Crafters Madrid and ISDI Coders.",
			],
			es: [
				"Software Craftsperson en Codurance: TDD, pairing y asesoría de testing a equipos de cliente.",
				"Profesor asistente en ISDI Coders, mentorizando a alumnos del bootcamp.",
				"Talleres de TDD y arquitectura con Software Crafters Madrid e ISDI Coders.",
			],
		},
	},
	{
		id: "product",
		name: { en: "Product", es: "Producto" },
		period: { en: "2024 – today", es: "2024 – hoy" },
		summary: {
			en: "Building the right thing, next to the people who use it.",
			es: "Construir lo correcto, junto a quien lo usa.",
		},
		evidence: {
			en: [
				"Genially: working daily with Product Design, Product Management, Sales and C-level.",
				"Co-led the full redesign of the product's main dashboard and in-genially comments.",
				"Made a critical request 3x faster.",
			],
			es: [
				"Genially: trabajo diario con Product Design, Product Management, Ventas y dirección.",
				"Codirigí el rediseño completo del dashboard principal y los comentarios dentro de los genially.",
				"Hice una petición crítica 3 veces más rápida.",
			],
		},
	},
	{
		id: "ai",
		name: { en: "AI", es: "IA" },
		period: { en: "Now", es: "Ahora" },
		summary: {
			en: "Using AI to amplify the craft, not to skip it.",
			es: "Usar la IA para amplificar el oficio, no para saltárselo.",
		},
		evidence: {
			en: [
				"Early adopter of AI-assisted development at Genially, advising the tech team on it.",
				"Part of a small squad building a new AI-powered product.",
				"Talk: GitHub Copilot to improve Developer Experience (2024).",
			],
			es: [
				"De los primeros en adoptar el desarrollo asistido por IA en Genially, asesorando al equipo técnico.",
				"Parte de un squad pequeño que construye un nuevo producto basado en IA.",
				"Charla: GitHub Copilot to improve Developer Experience (2024).",
			],
		},
	},
];

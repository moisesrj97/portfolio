/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
		extend: {
			colors: {
				paper: "rgb(var(--paper) / <alpha-value>)",
				ink: "rgb(var(--ink) / <alpha-value>)",
				"ink-soft": "rgb(var(--ink-soft) / <alpha-value>)",
				unlit: "rgb(var(--unlit) / <alpha-value>)",
				rule: "rgb(var(--rule) / <alpha-value>)",
				accent: "rgb(var(--accent) / <alpha-value>)",
			},
			fontFamily: {
				sans: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
			},
			maxWidth: {
				page: "88rem",
			},
		},
	},
	plugins: [],
};

// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import mermaid from 'astro-mermaid';
import { unified } from '@astrojs/markdown-remark';

// https://astro.build/config
export default defineConfig({
	site: 'https://gopherglide.dev',
	markdown: {
		processor: unified()
	},
	integrations: [
		mermaid(),
		sitemap(),
		starlight({
			title: 'Gopher Glide',
			description: 'Open-source HTTP load tester for any backend. Reuse .http files at 30k+ RPS with built-in ceiling autopilot, JSON diffs, IDE plugins, and MCP.',
			logo: {
				light: './public/assets/ggToolIcon.svg',
				dark: './public/assets/ggToolIcon_dark.svg',
			},
			components: {
				Footer: './src/components/Footer.astro',
				SocialIcons: './src/components/SocialIcons.astro',
				SiteTitle: './src/components/SiteTitle.astro',
				PageTitle: './src/components/PageTitle.astro'
			},
			favicon: '/assets/ggToolIcon_dark.svg',
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'meta',
					attrs: { property: 'og:image', content: 'https://gopherglide.dev/assets/og-image.png' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:type', content: 'image/png' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:width', content: '1200' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:height', content: '630' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:alt', content: 'Gopher Glide (gg) — Load-test existing .http files at 30,000+ RPS with built-in Autopilot, IDE plugins, and MCP.' },
				},
				{
					tag: 'meta',
					attrs: { name: 'twitter:image', content: 'https://gopherglide.dev/assets/og-image.png' },
				},
				{
					tag: 'meta',
					attrs: { name: 'twitter:image:alt', content: 'Gopher Glide (gg) — Load-test existing .http files at 30,000+ RPS with built-in Autopilot, IDE plugins, and MCP.' },
				},
				{
					tag: 'meta',
					attrs: { name: 'twitter:card', content: 'summary_large_image' },
				},
				{
					tag: 'meta',
					attrs: { name: 'theme-color', content: '#24273a' },
				},
				{
					tag: 'script',
					attrs: { type: 'application/ld+json' },
					content: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'SoftwareApplication',
						name: 'Gopher-Glide (gg)',
						applicationCategory: 'DeveloperApplication',
						operatingSystem: 'macOS, Linux, Windows',
						description: 'Open-source HTTP traffic and regression simulator for any backend, with a built-in autopilot, IDE plugins and an MCP server for AI agents.',
						url: 'https://gopherglide.dev',
						license: 'https://github.com/shyam-s00/gopher-glide/blob/main/LICENSE',
						offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
					}),
				},
			],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/shyam-s00/gopher-glide' }
			],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Getting Started', slug: 'getting-started' },
						{ label: 'Works With Any Backend', slug: 'any-backend' },
						{ label: 'The TUI', slug: 'tui' },
					],
				},
				{
					label: 'Run & shape traffic',
					items: [
						{ label: 'Load Profiles', slug: 'profiles' },
						{ label: 'Autopilot', slug: 'autopilot' },
						{ label: 'Driving a Run Live', slug: 'live-control' },
						{ label: 'Configuration', slug: 'configuration' },
					],
				},
				{
					label: 'Catch regressions',
					items: [
						{ label: 'Snapshots (gg snap)', slug: 'snap' },
						{ label: 'CI & Containers', slug: 'ci' },
					],
				},
				{
					label: 'Integrations',
					items: [
						{ label: 'IDE Plugins', slug: 'plugin' },
						{ label: 'AI Agents (MCP)', slug: 'mcp' },
					],
				},
				{
					label: 'Guides & Comparisons',
					items: [
						{ label: 'Load Test .http Files', slug: 'guides/load-test-http-files' },
						{ label: 'MCP Server for Load Testing', slug: 'guides/mcp-load-testing' },
						{ label: 'Gopher Glide vs. k6', slug: 'compare/gg-vs-k6' },
					],
				},
				{
					label: 'Reference',
					collapsed: true,
					items: [
						{ label: 'Benchmarks', slug: 'benchmarks' },
						{ label: 'CLI Reference', slug: 'cli-reference' },
						{ label: 'MCP Tool Reference', slug: 'mcp-tools' },
						{ label: 'Live Control Protocol', slug: 'control-protocol' },
					],
				},
			],
		}),
	],
});

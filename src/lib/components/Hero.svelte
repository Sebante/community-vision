<script>
	import { contentImage } from '#lib/images.js';
	import Section from './Section.svelte';

	/** @type {{ section: { id: string }, content?: { data: Record<string, any>, html: string }, next?: { id: string, label: string } }} */
	let { section, content, allContent, next } = $props();

	const site = $derived(allContent?.site?.data ?? {});

	const data = $derived(content?.data ?? {});
	const picture = $derived(contentImage(data.heroImage));
</script>

<Section id={section.id} theme="image" full>
	{#snippet background()}
		{#if picture}
			<enhanced:img
				class="hero-image"
				src={picture}
				alt={data.heroImageAlt ?? ''}
				sizes="100vw"
				fetchpriority="high"
			/>
		{:else}
			<!-- PLACEHOLDER: no hero photo supplied yet. Set heroImage in content/hero.md. -->
			<div class="hero-image placeholder" aria-hidden="true"></div>
		{/if}
		<div class="overlay" aria-hidden="true"></div>
	{/snippet}

	<div class="hero-content">
		{#if site.siteName}
			<p class="project-name">
				<span class="name">{site.siteName}</span>{#if site.tagline}<span class="sep" aria-hidden="true">{' - '}</span><span class="tagline">{site.tagline}</span>{/if}
			</p>
		{/if}
		<h1 id="{section.id}-heading">{data.title ?? '[Hero heading to be supplied]'}</h1>
		{#if data.byline}
			<p class="eyebrow">{data.byline}</p>
		{/if}
		<div class="subheading">
			{#if content?.html}
				{@html content.html}
			{:else}
				<p>[Subheading text to be supplied]</p>
			{/if}
		</div>
	</div>

	{#if next}
		<a class="scroll-cue" href="#{next.id}" aria-label={next.label}>
			<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
				<path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
		</a>
	{/if}
</Section>

<style>
	.hero-image,
	:global(.hero-image img) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Stand-in until a real photograph is supplied: dawn sky over fields, from the palette. */
	.placeholder {
		background:
			radial-gradient(ellipse 80% 50% at 50% 62%, color-mix(in srgb, var(--color-sunrise) 55%, transparent), transparent 70%),
			linear-gradient(to bottom, var(--color-soil) 0%, var(--color-field-green) 62%, var(--color-soil) 100%);
	}

	.overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			to bottom,
			var(--color-overlay) 0%,
			color-mix(in srgb, var(--color-overlay) 60%, transparent) 45%,
			var(--color-overlay) 100%
		);
	}

	.hero-content {
		position: relative;
		max-width: 48rem;
		margin-inline: auto;
		text-align: center;
		text-shadow: 0 1px 12px rgb(0 0 0 / 0.25);
	}

	/* The project's name: small and quiet, above the heading. */
	.project-name {
		margin: 0 0 1.5rem;
		font-family: var(--font-extra);
		font-size: 0.95rem;
		letter-spacing: 0.04em;
		opacity: 0.9;
	}

	.project-name .name {
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.16em;
	}

	@media (max-width: 40em) {
		/* Name and tagline on separate lines on phones. */
		.project-name .sep {
			display: none;
		}
		.project-name .tagline {
			display: block;
			margin-top: 0.25rem;
		}
	}

	h1 {
		margin-bottom: 1rem;
		text-wrap: balance;
	}

	.hero-content :global(.eyebrow) {
		justify-content: center;
		margin-bottom: 1.25rem;
	}

	.subheading {
		max-width: 40rem;
		margin-inline: auto;
		font-size: var(--text-subheading);
		line-height: 1.55;
		opacity: 0.95;
		text-wrap: pretty;
	}

	.subheading :global(p) {
		margin: 0;
	}

	.subheading :global(p + p) {
		margin-top: 0.75em;
	}

	.scroll-cue {
		position: absolute;
		left: 50%;
		bottom: clamp(1.25rem, 4vh, 2.5rem);
		translate: -50% 0;
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		color: var(--color-white);
		opacity: 0.8;
		transition: opacity 0.2s ease;
	}

	.scroll-cue:hover {
		opacity: 1;
	}

	@media (prefers-reduced-motion: no-preference) {
		.scroll-cue svg {
			animation: nudge 2.4s ease-in-out infinite;
		}
	}

	@keyframes nudge {
		0%, 60%, 100% { transform: translateY(0); }
		30% { transform: translateY(6px); }
	}
</style>

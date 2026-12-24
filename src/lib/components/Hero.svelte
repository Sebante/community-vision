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
		<div class="mist" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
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

	/* hero.webp is stored at twice the original illustration's size because enhanced-img treats
	   sources as 2x; that keeps the 1x version sharp on ordinary screens. */
	/* Darkens the picture so the text stays readable: an even wash, a deeper pool behind the
	   centred text, and darker top (nav) and bottom (scroll cue) edges. */
	.overlay {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(ellipse 55% 40% at 50% 52%, rgb(20 14 8 / 0.55), transparent 80%),
			linear-gradient(to bottom, rgb(20 14 8 / 0.55) 0%, rgb(20 14 8 / 0.2) 22%, rgb(20 14 8 / 0.2) 78%, rgb(20 14 8 / 0.6) 100%),
			rgb(20 14 8 / 0.4);
	}

	/* Smaller screens: rather than cropping the wide picture to fill a tall screen, show it smaller,
	   fading into a solid colour taken from the picture's own tones, with soft drifting mist
	   filling the space above and below it. */
	.mist {
		display: none;
	}

	@media (max-width: 48em) {
		:global(#home) {
			background: #26180f;
		}

		.hero-image,
		:global(.hero-image img) {
			inset: auto;
			top: 50%;
			left: 50%;
			width: 210%;
			max-width: none;
			height: auto;
			translate: -50% -50%;
			object-fit: contain;
			-webkit-mask-image:
				linear-gradient(to right, transparent, #000 22%, #000 78%, transparent),
				linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
			-webkit-mask-composite: source-in;
			mask-image:
				linear-gradient(to right, transparent, #000 22%, #000 78%, transparent),
				linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
			mask-composite: intersect;
		}

		.mist {
			display: block;
			position: absolute;
			inset: 0;
			overflow: hidden;
			pointer-events: none;
		}

		.mist span {
			position: absolute;
			width: 120%;
			height: 34%;
			left: -10%;
			border-radius: 50%;
			background: radial-gradient(closest-side, rgb(245 212 170 / 0.38), rgb(220 170 120 / 0.22) 35%, rgb(200 140 90 / 0.1) 65%, transparent);
			will-change: transform;
		}

		.mist span:nth-child(1) { top: 4%; }
		.mist span:nth-child(2) { top: 16%; left: -30%; opacity: 0.7; }
		.mist span:nth-child(3) { bottom: 16%; left: 10%; opacity: 0.7; }
		.mist span:nth-child(4) { bottom: 3%; }
	}

	@media (max-width: 48em) and (prefers-reduced-motion: no-preference) {
		.mist span {
			animation: drift 22s ease-in-out infinite alternate;
		}
		.mist span:nth-child(2) { animation-duration: 28s; animation-delay: -6s; }
		.mist span:nth-child(3) { animation-duration: 25s; animation-delay: -12s; }
		.mist span:nth-child(4) { animation-duration: 31s; animation-delay: -3s; }
	}

	@keyframes drift {
		from { transform: translateX(-8%) scale(1); }
		to { transform: translateX(8%) scale(1.12); }
	}

	/* On phones the text covers more of the picture, so darken it a little more. */
	@media (max-width: 40em) {
		.overlay {
			background:
				radial-gradient(ellipse 70% 32% at 50% 50%, rgb(20 14 8 / 0.5), transparent 85%),
				rgb(20 14 8 / 0.35);
		}
	}

	.hero-content {
		position: relative;
		max-width: 48rem;
		margin-inline: auto;
		text-align: center;
		text-shadow: 0 1px 2px rgb(0 0 0 / 0.45), 0 2px 18px rgb(0 0 0 / 0.5);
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

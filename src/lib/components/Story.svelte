<script>
	import { collection } from '#lib/collection.js';
	import { contentImage } from '#lib/images.js';
	import Section from './Section.svelte';

	/** Shown in place of a photo until one is supplied. */
	const PLACEHOLDER_EMOJI = '🌱';

	let { section, content, allContent } = $props();

	const data = $derived(content?.data ?? {});
	const picture = $derived(contentImage(data.image));
	const parts = $derived(collection(allContent, 'story'));
</script>

<Section id={section.id} theme={section.theme}>
	<div class="intro">
		<div class="photo">
			{#if picture}
				<enhanced:img src={picture} alt={data.imageAlt ?? ''} sizes="16rem" loading="lazy" />
			{:else}
				<span class="emoji" aria-hidden="true">{PLACEHOLDER_EMOJI}</span>
			{/if}
		</div>
		<div class="text">
			<h2 id="{section.id}-heading">{data.heading}</h2>
			{#if content?.html}<div class="opening">{@html content.html}</div>{/if}
		</div>
	</div>

	{#if parts.length}
		<ol class="parts">
			{#each parts as part, i (part.slug)}
				<li>
					<svelte:element
						this={part.data.link ? 'a' : 'div'}
						class="part"
						href={part.data.link || undefined}
						target={part.data.link ? '_blank' : undefined}
						rel={part.data.link ? 'noopener' : undefined}
					>
						<span class="number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
						<h3>{part.data.title}</h3>
						{#if part.data.summary}<p>{part.data.summary}</p>{/if}
					</svelte:element>
				</li>
			{/each}
		</ol>
	{/if}

	{#if data.seriesLinkLabel}
		<div class="cta">
			{#if data.seriesLink}
				<a class="button" href={data.seriesLink} target="_blank" rel="noopener">
					{data.seriesLinkLabel} <span aria-hidden="true">→</span>
				</a>
			{:else}
				<span class="button">{data.seriesLinkLabel}</span>
			{/if}
		</div>
	{/if}
</Section>

<style>
	.intro {
		display: grid;
		gap: 2rem 3.5rem;
		align-items: center;
		margin-bottom: 3.5rem;
	}

	@media (min-width: 48em) {
		.intro {
			grid-template-columns: 14rem 1fr;
		}
	}

	.photo {
		width: min(14rem, 60vw);
		aspect-ratio: 1;
		border-radius: 50%;
		overflow: hidden;
		display: grid;
		place-items: center;
		background: var(--color-sage);
		box-shadow: 0 10px 30px rgb(0 0 0 / 0.12);
	}

	.photo :global(picture),
	.photo :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.emoji {
		font-size: 5rem;
		line-height: 1;
	}

	.text {
		max-width: 42rem;
	}

	.opening :global(p) {
		margin: 0 0 1em;
	}

	.parts {
		list-style: none;
		margin: 0 0 3rem;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
		gap: 1.25rem;
	}

	.parts > li {
		display: grid;
	}

	.part {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1.5rem;
		border-radius: 0.75rem;
		background: var(--color-white);
		border: 1px solid color-mix(in srgb, var(--color-stone) 35%, transparent);
		color: inherit;
		text-decoration: none;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;
	}

	a.part:hover {
		transform: translateY(-3px);
		box-shadow: 0 10px 24px rgb(0 0 0 / 0.1);
	}

	@media (prefers-reduced-motion: reduce) {
		.part {
			transition: none;
		}

		a.part:hover {
			transform: none;
		}
	}

	.number {
		font-family: var(--font-title);
		font-size: 2rem;
		font-weight: 600;
		line-height: 1;
		color: var(--color-sunrise);
	}

	h3 {
		margin: 0;
		font-size: var(--text-lg);
	}

	.part p {
		margin: 0;
		font-size: var(--text-sm);
		line-height: 1.5;
	}

	.cta {
		display: flex;
		justify-content: center;
	}

	.button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.9rem 1.75rem;
		border-radius: 999px;
		background: var(--color-field-green);
		color: var(--color-wheat);
		font-family: var(--font-extra);
		font-weight: 500;
		letter-spacing: 0.02em;
		text-decoration: none;
	}

	a.button:hover {
		background: var(--color-soil);
	}
</style>

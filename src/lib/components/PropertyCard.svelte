<script>
	import { contentImage } from '#lib/images.js';

	/** Shown in place of a property photo until one is supplied. */
	const PLACEHOLDER_EMOJI = '🏡';

	/** @type {{ property: { data: Record<string, any>, html: string }, linkLabel?: string, subscribersNote?: string }} */
	let { property, linkLabel, subscribersNote } = $props();

	const data = $derived(property.data);
	const picture = $derived(contentImage(data.image));
	const details = $derived([data.price, data.size].filter(Boolean));
</script>

<article class="card">
	<div class="media">
		{#if picture}
			<enhanced:img
				src={picture}
				alt={data.imageAlt ?? ''}
				sizes="(min-width: 60em) 22rem, 80vw"
				loading="lazy"
			/>
		{:else}
			<span class="emoji" aria-hidden="true">{PLACEHOLDER_EMOJI}</span>
		{/if}
	</div>
	<div class="body">
		<h4>{data.title}</h4>
		{#if data.location}<p class="meta">{data.location}</p>{/if}
		{#if details.length}<p class="meta">{details.join(' · ')}</p>{/if}
		<div class="description">{@html property.html}</div>
		{#if data.link}
			<a class="link" href={data.link} target="_blank" rel="noopener noreferrer">{linkLabel}</a>
		{:else if data.detailsForSubscribers}
			<p class="note">{subscribersNote}</p>
		{/if}
	</div>
</article>

<style>
	/* At least square (100cqw = the card's own width, via its list item); grows taller only if its
	   text doesn't fit, and stretches to match the tallest card in the row. */
	.card {
		min-height: 100cqw;
		height: 100%;
		display: flex;
		flex-direction: column;
		border-radius: 0.75rem;
		background: var(--color-wheat);
		color: var(--color-soil);
		box-shadow: 0 6px 18px rgb(0 0 0 / 0.16);
	}

	.media {
		flex: none;
		aspect-ratio: 16 / 9;
		display: grid;
		place-items: center;
		background: var(--color-sage);
		overflow: hidden;
		border-radius: 0.75rem 0.75rem 0 0;
	}

	.media :global(picture) {
		display: block;
		width: 100%;
		height: 100%;
	}

	.media :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.emoji {
		font-size: 4rem;
		line-height: 1;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		flex: 1;
		padding: 1rem 1.25rem 1.25rem;
	}

	h4 {
		margin: 0;
		font-size: var(--text-lg);
	}

	.meta {
		margin: 0;
		font-family: var(--font-extra);
		font-size: var(--text-sm);
		letter-spacing: 0.04em;
		color: var(--color-field-green);
	}

	.description {
		font-size: var(--text-sm);
		line-height: 1.5;
	}

	.description :global(p) {
		margin: 0.25rem 0 0;
	}

	.note {
		margin: auto 0 0;
		padding-top: 0.5rem;
		font-family: var(--font-extra);
		font-size: var(--text-sm);
		color: var(--color-field-green);
	}

	.link {
		margin-top: auto;
		font-family: var(--font-extra);
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--color-field-green);
	}
</style>

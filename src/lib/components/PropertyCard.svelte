<script>
	import { asset } from '$app/paths';

	/** Shown in place of a property photo until one is supplied. */
	const PLACEHOLDER_EMOJI = '🏡';

	/** @type {{ property: { data: Record<string, any>, html: string }, linkLabel?: string }} */
	let { property, linkLabel } = $props();

	const data = $derived(property.data);
</script>

<article class="card">
	<div class="media">
		{#if data.image}
			<img src={asset(data.image)} alt={data.imageAlt ?? ''} loading="lazy" />
		{:else}
			<span class="emoji" aria-hidden="true">{PLACEHOLDER_EMOJI}</span>
		{/if}
	</div>
	<div class="body">
		<h4>{data.title}</h4>
		{#if data.location}<p class="location">{data.location}</p>{/if}
		<div class="description">{@html property.html}</div>
		{#if data.link}
			<a class="link" href={data.link} target="_blank" rel="noopener noreferrer">{linkLabel}</a>
		{/if}
	</div>
</article>

<style>
	.card {
		aspect-ratio: 1;
		display: grid;
		grid-template-rows: 55% 1fr;
		overflow: hidden;
		border-radius: 0.75rem;
		background: var(--color-wheat);
		color: var(--color-soil);
		box-shadow: 0 6px 18px rgb(0 0 0 / 0.16);
	}

	.media {
		display: grid;
		place-items: center;
		background: var(--color-sage);
		overflow: hidden;
	}

	.media img {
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
		padding: 1rem 1.25rem;
		min-height: 0;
		overflow: hidden;
	}

	h4 {
		margin: 0;
		font-size: var(--text-lg);
	}

	.location {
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

	.link {
		margin-top: auto;
		font-family: var(--font-extra);
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--color-field-green);
	}
</style>

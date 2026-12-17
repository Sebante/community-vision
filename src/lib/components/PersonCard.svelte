<script>
	import { contentImage } from '#lib/images.js';

	/** Shown in place of a headshot until one is supplied. */
	const PLACEHOLDER_EMOJI = '🙂';

	/** @type {{ person: { data: Record<string, any> } }} */
	let { person } = $props();

	const data = $derived(person.data);
	const picture = $derived(contentImage(data.image));
</script>

<figure class="person">
	<div class="photo">
		{#if picture}
			<enhanced:img src={picture} alt="" sizes="8rem" loading="lazy" />
		{:else}
			<span class="emoji" aria-hidden="true">{PLACEHOLDER_EMOJI}</span>
		{/if}
	</div>
	{#if data.name}<figcaption>{data.name}</figcaption>{/if}
</figure>

<style>
	.person {
		margin: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		text-align: center;
	}

	.photo {
		width: var(--person-size, 8rem);
		aspect-ratio: 1;
		border-radius: 50%;
		display: grid;
		place-items: center;
		overflow: hidden;
		background: var(--color-sage);
		border: 3px solid var(--color-wheat);
		box-shadow: 0 8px 24px rgb(0 0 0 / 0.2);
	}

	.photo :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.emoji {
		font-size: calc(var(--person-size, 8rem) * 0.5);
		line-height: 1;
	}

	figcaption {
		font-family: var(--font-extra);
		font-size: var(--text-sm);
		letter-spacing: 0.04em;
	}
</style>

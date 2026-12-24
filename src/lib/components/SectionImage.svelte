<script>
	import { contentImage } from '#lib/images.js';

	/**
	 * An illustration shown under a section heading, whole and at its own proportions.
	 * The section pictures are small originals (about 640-770 px wide), so they are kept small
	 * (at most 30rem) to stay sharp. Corners that held leftovers of neighbouring collage panels
	 * are faded to transparent in the image files themselves; the other corners are untouched.
	 */
	let { src, alt = '' } = $props();

	const picture = $derived(contentImage(src));
</script>

{#if picture}
	<figure class="section-image">
		<enhanced:img src={picture} {alt} sizes="(min-width: 32.5rem) 30rem, 100vw" loading="lazy" />
	</figure>
{/if}

<style>
	.section-image {
		width: min(30rem, 100%);
		margin: 0 auto 2rem;
	}

	.section-image :global(picture),
	.section-image :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}
</style>

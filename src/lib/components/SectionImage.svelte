<script>
	import { contentImage } from '#lib/images.js';

	/**
	 * An illustration shown under a section heading, whole and at its own proportions.
	 * The section pictures are small originals (about 640-770 px wide), so they are kept small
	 * (at most 30rem) to stay sharp. Corners that held leftovers of neighbouring collage panels
	 * are faded to transparent in the image files themselves; every edge also gets a narrow CSS fade.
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

	/* A narrow, gentle fade on every edge so each picture settles into the background.
	   It combines with the wider fades baked into the damaged corners. */
	.section-image :global(img) {
		--edge: 5%;
		-webkit-mask-image:
			linear-gradient(to right, transparent, #000 var(--edge), #000 calc(100% - var(--edge)), transparent),
			linear-gradient(to bottom, transparent, #000 var(--edge), #000 calc(100% - var(--edge)), transparent);
		-webkit-mask-composite: source-in;
		mask-image:
			linear-gradient(to right, transparent, #000 var(--edge), #000 calc(100% - var(--edge)), transparent),
			linear-gradient(to bottom, transparent, #000 var(--edge), #000 calc(100% - var(--edge)), transparent);
		mask-composite: intersect;
	}
</style>

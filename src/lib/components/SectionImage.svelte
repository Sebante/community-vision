<script>
	import { contentImage } from '#lib/images.js';

	/**
	 * An illustration shown under a section heading, whole and at its own proportions.
	 * The section pictures are small originals (about 640-770 px wide), so they are kept small
	 * (at most 30rem) to stay sharp. Corners that held leftovers of neighbouring collage panels
	 * are faded to transparent in the image files themselves; a soft oval CSS fade shapes every picture.
	 */
	/** shape 'oval': a smaller, upright oval (Values); 'oval-wide': a horizontal oval (People).
	    Both match the garden picture's oval with its feathered edge. */
	let { src, alt = '', shape = '', position = '' } = $props();

	const picture = $derived(contentImage(src));
</script>

{#if picture}
	<figure class="section-image" class:oval={shape === 'oval'} class:oval-wide={shape === 'oval-wide'}>
		<enhanced:img
			src={picture}
			{alt}
			sizes="(min-width: 32.5rem) 30rem, 100vw"
			loading="lazy"
			style:object-position={position || undefined}
		/>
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

	/* The picture dissolves into the background in a soft oval, so every image has the same calm
	   shape; a faint warm glow behind it adds a dream-like halo. This combines with the extra fades
	   baked into the corners that held leftovers of neighbouring collage panels. */
	.section-image {
		position: relative;
		isolation: isolate;
	}

	.section-image::before {
		content: '';
		position: absolute;
		inset: -8% -12%;
		/* On narrow screens the picture is already full width: keep the glow inside the screen. */
		z-index: -1;
		border-radius: 50%;
		background: radial-gradient(closest-side, rgb(255 244 220 / 0.5), rgb(255 244 220 / 0.25) 40%, rgb(227 163 54 / 0.08) 70%, transparent);
	}

	@media (max-width: 40em) {
		.section-image::before {
			inset: -6% 0;
		}
	}

	.section-image :global(img) {
		-webkit-mask-image: radial-gradient(ellipse 58% 58% at 50% 50%, #000 50%, transparent 100%);
		mask-image: radial-gradient(ellipse 58% 58% at 50% 50%, #000 50%, transparent 100%);
	}

	/* Upright oval: smaller, taller than wide, edge feathered like the garden picture. */
	.section-image.oval {
		width: min(18rem, 78%);
	}

	.section-image.oval :global(img) {
		aspect-ratio: 3 / 4;
		object-fit: cover;
		object-position: 50% 45%;
		-webkit-mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 98%);
		mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 98%);
	}

	/* Horizontal oval, the same proportions as the garden picture. */
	.section-image.oval-wide :global(img) {
		aspect-ratio: 8 / 5;
		object-fit: cover;
		object-position: 50% 62%;
		-webkit-mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 98%);
		mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 98%);
	}
</style>

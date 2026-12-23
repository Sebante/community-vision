<script>
	import { contentImage } from '#lib/images.js';

	/**
	 * A wide illustration shown under a section heading. It breaks out of narrow text columns
	 * (up to 40rem) and is cropped to a 16:9 frame; `position` (CSS object-position) picks which
	 * part of the picture stays in view.
	 */
	let { src, alt = '', position = '50% 50%' } = $props();

	const picture = $derived(contentImage(src));
</script>

{#if picture}
	<figure class="section-image">
		<enhanced:img
			src={picture}
			{alt}
			sizes="(min-width: 42.5rem) 40rem, 100vw"
			loading="lazy"
			style:object-position={position}
		/>
	</figure>
{/if}

<style>
	/* Soft-edged: the picture fades out on all four sides into the section's background colour. */
	.section-image {
		--fade: 14%;
		width: min(40rem, 100vw - 2.5rem);
		margin: 0 0 2rem 50%;
		translate: -50% 0;
		aspect-ratio: 16 / 9;
		-webkit-mask-image:
			linear-gradient(to right, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent),
			linear-gradient(to bottom, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent);
		-webkit-mask-composite: source-in;
		mask-image:
			linear-gradient(to right, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent),
			linear-gradient(to bottom, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent);
		mask-composite: intersect;
	}

	.section-image :global(picture),
	.section-image :global(img) {
		display: block;
		width: 100%;
		height: 100%;
	}

	.section-image :global(img) {
		object-fit: cover;
	}

	@media (max-width: 40em) {
		.section-image {
			--fade: 10%;
			aspect-ratio: 4 / 3;
		}
	}
</style>

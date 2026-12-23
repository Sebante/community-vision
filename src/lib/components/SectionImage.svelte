<script>
	import { contentImage } from '#lib/images.js';

	/**
	 * A wide illustration shown under a section heading. It breaks out of narrow text columns
	 * (up to 56rem) and is cropped to a 16:9 frame; `position` (CSS object-position) picks which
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
			sizes="(min-width: 60em) 56rem, 100vw"
			loading="lazy"
			style:object-position={position}
		/>
	</figure>
{/if}

<style>
	.section-image {
		width: min(56rem, 100vw - 2.5rem);
		margin: 0 0 2.5rem 50%;
		translate: -50% 0;
		aspect-ratio: 16 / 9;
		border-radius: 1rem;
		overflow: hidden;
		box-shadow: 0 0.75rem 2rem rgb(20 14 8 / 0.18);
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
			aspect-ratio: 4 / 3;
			border-radius: 0.75rem;
		}
	}
</style>

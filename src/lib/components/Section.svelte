<script>
	/**
	 * Full-width wrapper that makes each section read as its own "page".
	 * `theme` picks the background: image (dark, for photo backgrounds) | wheat | sage | green.
	 * `full` makes the section at least one viewport tall (used by the hero).
	 */
	let { id, headingId = `${id}-heading`, theme = 'wheat', full = false, background, children } = $props();
</script>

<section {id} aria-labelledby={headingId} class="section theme-{theme}" class:full>
	{@render background?.()}
	<div class="container">
		{@render children?.()}
	</div>
</section>

<style>
	.section {
		position: relative;
		scroll-margin-top: var(--nav-height);
		padding-block: var(--section-padding);
		background: var(--section-bg);
		color: var(--section-fg);
	}

	.full {
		overflow: hidden;
		min-height: 100vh;
		min-height: 100svh;
		display: flex;
		align-items: center;
		/* The hero sits under the transparent nav, so it scrolls to the very top. */
		scroll-margin-top: 0;
		padding-top: calc(var(--section-padding) + var(--nav-height));
	}

	.theme-wheat {
		--section-bg: var(--color-wheat);
		--section-fg: var(--color-soil);
	}

	.theme-sage {
		--section-bg: var(--color-sage);
		--section-fg: var(--color-soil);
	}

	.theme-green {
		--section-bg: var(--color-field-green);
		--section-fg: var(--color-wheat);
	}

	/* Dark fallback until a photograph is supplied; text is white per the hero notes. */
	.theme-image {
		--section-bg: var(--color-soil);
		--section-fg: var(--color-white);
	}
</style>

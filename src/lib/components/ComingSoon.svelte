<script>
	import Section from './Section.svelte';

	/** A simple "coming soon" stand-in for a section that is not ready yet. */
	let { section, content } = $props();

	const data = $derived(content?.data ?? {});
</script>

<Section id={section.id} theme={section.theme}>
	<div class="coming-soon">
		<h2 id="{section.id}-heading">{data.heading}</h2>
		{#if content?.html}<div class="text">{@html content.html}</div>{/if}
	</div>
</Section>

<style>
	.coming-soon {
		text-align: center;
	}

	h2 {
		margin: 0;
	}

	.text {
		margin-top: 1rem;
		font-family: var(--font-extra);
		font-size: var(--text-lg);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-field-green);
	}

	.text :global(p) {
		margin: 0;
	}
</style>

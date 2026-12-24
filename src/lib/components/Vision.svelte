<script>
	import Section from './Section.svelte';
	import SectionImage from './SectionImage.svelte';

	let { section, content } = $props();

	const data = $derived(content?.data ?? {});
</script>

<Section id={section.id} theme={section.theme}>
	<div class="vision">
		<h2 id="{section.id}-heading">{data.heading}</h2>
		<SectionImage src={data.image} alt={data.imageAlt} />
		<div class="body">{@html content?.html ?? ''}</div>
	</div>
</Section>

<style>
	.vision {
		max-width: 42rem;
		margin-inline: auto;
	}

	h2 {
		margin-bottom: 2rem;
		text-align: center;
	}

	.body {
		font-size: var(--text-lg);
		line-height: 1.7;
	}

	/* Outside links (e.g. Tamera) use a deliberately off-palette blue so they stand out. */
	.body :global(a) {
		color: #1d5f8a;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.18em;
		transition: color 0.2s ease;
	}

	.body :global(a:hover),
	.body :global(a:focus-visible) {
		color: #133f5c;
		text-decoration-thickness: 2px;
	}

	.body :global(p + p) {
		margin-top: 1.25em;
	}

	/* The motto line: set apart, centred, in the heading font, with sunrise rules either side. */
	.body :global(blockquote) {
		margin: 2.5rem 0;
		padding: 1.5rem 0;
		border-block: 2px solid var(--color-sunrise);
		text-align: center;
		font-family: var(--font-title);
		font-weight: 600;
		font-size: clamp(1.25rem, 1.05rem + 0.8vw, 1.6rem);
		line-height: 1.35;
		color: var(--color-field-green);
	}

	.body :global(blockquote p) {
		margin: 0;
	}
</style>

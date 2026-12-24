<script>
	import Section from './Section.svelte';
	import SectionImage from './SectionImage.svelte';

	/** The Story section: a heading, optional short intro, and a button (with Substack's mark) to the Substack article. */
	let { section, content } = $props();

	const data = $derived(content?.data ?? {});
</script>

<Section id={section.id} theme={section.theme}>
	<div class="story">
		<h2 id="{section.id}-heading">{data.heading}</h2>
		<SectionImage src={data.image} alt={data.imageAlt} shape={data.imageShape} position={data.imagePosition} />
		{#if content?.html}<div class="intro">{@html content.html}</div>{/if}
		{#if data.articleLink && data.articleLinkLabel}
			<a class="button" href={data.articleLink} target="_blank" rel="noopener">
				<!-- Substack's mark, so visitors can see where the link goes. -->
				<span class="substack" aria-hidden="true">
					<svg viewBox="0 0 24 24" width="14" height="14">
						<path fill="currentColor" d="M22.54 8.24H1.46V5.41h21.08v2.83zM1.46 10.81V24L12 18.11 22.54 24V10.81H1.46zM22.54 0H1.46v2.84h21.08V0z" />
					</svg>
				</span>
				{data.articleLinkLabel}
				<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
					<path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
				<span class="visually-hidden">on Substack (opens in a new tab)</span>
			</a>
		{/if}
	</div>
</Section>

<style>
	.story {
		max-width: 40rem;
		margin-inline: auto;
		text-align: center;
	}

	h2 {
		margin: 0 0 2rem;
	}

	.intro {
		margin-bottom: 2rem;
		font-size: var(--text-lg);
	}

	.button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.9rem 1.75rem;
		border-radius: 999px;
		background: var(--color-field-green);
		color: var(--color-wheat);
		font-family: var(--font-extra);
		font-weight: 500;
		letter-spacing: 0.02em;
		text-decoration: none;
	}

	.button:hover {
		background: var(--color-soil);
	}

	/* The Substack mark in its own orange, on a small wheat disc that sits inside the button. */
	.substack {
		display: grid;
		place-items: center;
		width: 1.75rem;
		height: 1.75rem;
		margin-left: -0.75rem;
		border-radius: 50%;
		background: var(--color-wheat);
		color: #ff6719;
	}
</style>

<script>
	import { collection } from '#lib/collection.js';
	import Section from './Section.svelte';
	import SectionImage from './SectionImage.svelte';

	let { section, content, allContent } = $props();

	const data = $derived(content?.data ?? {});
	const values = $derived(collection(allContent, 'values'));
</script>

<Section id={section.id} theme={section.theme}>
	<h2 id="{section.id}-heading">{data.heading}</h2>
	<SectionImage src={data.image} alt={data.imageAlt} position={data.imagePosition} />

	{#if values.length}
		<ul class="values">
			{#each values as value (value.slug)}
				<li>
					<h3>{value.data.title}</h3>
					<div class="text">{@html value.html}</div>
				</li>
			{/each}
		</ul>
	{/if}
</Section>

<style>
	h2 {
		margin-bottom: 2.5rem;
		text-align: center;
	}

	/* Any number of cards: they wrap and the last row stays centred. */
	.values {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 1.5rem;
	}

	.values > li {
		flex: 1 1 16rem;
		max-width: 22rem;
		padding: 1.75rem 1.75rem 2rem;
		background: var(--color-wheat);
		border-radius: 0.75rem;
		border-top: 3px solid var(--color-sunrise);
		box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.08);
	}

	h3 {
		margin: 0 0 0.6rem;
		font-family: var(--font-title);
		font-weight: 600;
		font-size: 1.35rem;
		color: var(--color-field-green);
	}

	.text :global(p) {
		margin: 0;
		line-height: 1.6;
	}

	@media (max-width: 40em) {
		.values > li {
			max-width: none;
		}
	}
</style>

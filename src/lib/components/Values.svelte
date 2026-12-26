<script>
	import { collection } from '#lib/collection.js';
	import Section from './Section.svelte';
	import SectionImage from './SectionImage.svelte';

	let { section, content, allContent } = $props();

	const data = $derived(content?.data ?? {});
	const values = $derived(collection(allContent, 'values'));

	/** Simple line icons (24x24); a value picks one with `icon:` in its file. Shield and handshake are from Lucide (ISC licence). */
	const icons = {
		shield:
			'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
		target:
			'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.8" fill="currentColor"/>',
		handshake:
			'<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
		people:
			'<circle cx="12" cy="7" r="2.5"/><circle cx="5.5" cy="10" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M7.5 20c0-3 2-5 4.5-5s4.5 2 4.5 5M2 19c0-2.3 1.5-4 3.5-4M22 19c0-2.3-1.5-4-3.5-4"/>',
		seedling: '<path d="M12 21v-8M12 13c0-5 4-8 8-8 0 5-3 8-8 8zM12 15c0-4-3-6-7-6 0 4 3 6 7 6z"/>'
	};
</script>

<Section id={section.id} theme={section.theme}>
	<h2 id="{section.id}-heading">{data.heading}</h2>
	<SectionImage src={data.image} alt={data.imageAlt} shape={data.imageShape} />

	{#if values.length}
		<ul class="values">
			{#each values as value (value.slug)}
				<li>
					{#if icons[value.data.icon]}
						<span class="icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{@html icons[value.data.icon]}</svg>
						</span>
					{/if}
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

	/* Icons in a row: five across on wide screens, wrapping (last row centred) on narrower ones. */
	.values {
		list-style: none;
		margin: 0 auto;
		padding: 0;
		max-width: 64rem;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 2.5rem 1.75rem;
	}

	.values > li {
		flex: 1 1 10rem;
		max-width: 13rem;
		text-align: center;
	}

	.icon {
		display: grid;
		place-items: center;
		width: 4.75rem;
		height: 4.75rem;
		margin: 0 auto 1.1rem;
		border-radius: 50%;
		background: var(--color-wheat);
		color: var(--color-field-green);
		box-shadow: 0 0 0 6px rgb(244 236 216 / 0.35);
	}

	h3 {
		margin: 0 0 0.6rem;
		font-family: var(--font-title);
		font-weight: 600;
		font-size: 1.25rem;
		color: var(--color-field-green);
	}

	.text :global(p) {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.55;
	}

	@media (max-width: 40em) {
		.values > li {
			max-width: 20rem;
		}
	}
</style>

<script>
	import { collection } from '#lib/collection.js';
	import Section from './Section.svelte';
	import SectionImage from './SectionImage.svelte';
	import PersonCard from './PersonCard.svelte';

	let { section, content, allContent } = $props();

	const data = $derived(content?.data ?? {});
	const people = $derived(collection(allContent, 'people'));

	/** Vertical offset for each person so the row of circles reads as a gentle wave. */
	const waveOffset = (/** @type {number} */ i) => `${(Math.sin(i * 1.1) * 1.75).toFixed(2)}rem`;
</script>

<Section id={section.id} theme={section.theme}>
	<h2 id="{section.id}-heading">{data.heading}</h2>
	<SectionImage src={data.image} alt={data.imageAlt} position={data.imagePosition} />

	{#if people.length}
		<ul class="row people">
			{#each people as person, i (person.slug)}
				<li style:--wave={waveOffset(i)}><PersonCard {person} /></li>
			{/each}
		</ul>
	{/if}
</Section>

<style>
	h2 {
		margin-bottom: 2rem;
		text-align: center;
	}

	/* One horizontal line of cards; scrolls sideways on narrow screens instead of wrapping. */
	.row {
		list-style: none;
		/* Padding gives the card shadows room inside the scroll area; negative margin keeps
		   the cards aligned with the text column. */
		margin: 0 -1rem;
		padding: 0.5rem 1rem 1.5rem;
		scroll-padding-inline: 1rem;
		display: flex;
		gap: 1.5rem;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scrollbar-width: thin;
	}

	.row > li {
		scroll-snap-align: start;
		flex: none;
	}

	.people {
		--person-size: 7rem;
		justify-content: safe center;
		gap: 2rem;
		/* Room for the wave above and below. */
		padding-block: 2.25rem 3rem;
	}

	@media (max-width: 40em) {
		.people {
			--person-size: 5.5rem;
			gap: 1.25rem;
		}
	}

	.people > li {
		transform: translateY(var(--wave, 0));
	}
</style>

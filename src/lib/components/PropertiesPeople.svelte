<script>
	import { collection } from '#lib/collection.js';
	import Section from './Section.svelte';
	import PropertyCard from './PropertyCard.svelte';
	import PersonCard from './PersonCard.svelte';

	let { section, content, allContent } = $props();

	const data = $derived(content?.data ?? {});
	const properties = $derived(collection(allContent, 'properties'));
	const people = $derived(collection(allContent, 'people'));

	/** Vertical offset for each person so the row of circles reads as a gentle wave. */
	const waveOffset = (/** @type {number} */ i) => `${(Math.sin(i * 1.1) * 1.75).toFixed(2)}rem`;
</script>

<Section id={section.id} theme={section.theme}>
	<header class="intro">
		<h2 id="{section.id}-heading">{data.heading}</h2>
		{#if content?.html}<div class="lead">{@html content.html}</div>{/if}
	</header>

	{#if properties.length}
		<h3>{data.propertiesHeading}</h3>
		<ul class="row properties">
			{#each properties as property (property.slug)}
				<li><PropertyCard
						{property}
						linkLabel={data.listingLinkLabel}
						subscribersNote={data.subscribersNote}
						closeLabel={data.viewerCloseLabel}
					/></li>
			{/each}
		</ul>
	{/if}

	{#if people.length}
		<h3>{data.peopleHeading}</h3>
		<ul class="row people">
			{#each people as person, i (person.slug)}
				<li style:--wave={waveOffset(i)}><PersonCard {person} /></li>
			{/each}
		</ul>
	{/if}
</Section>

<style>
	.intro {
		max-width: 44rem;
		margin-bottom: 3rem;
	}

	.lead :global(p) {
		margin: 0;
	}

	h3 {
		margin: 0 0 1.5rem;
		font-size: var(--text-lg);
		font-family: var(--font-extra);
		font-weight: 500;
		letter-spacing: 0.04em;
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

	.properties {
		margin-bottom: 4rem;
	}

	.properties > li {
		container-type: inline-size;
		width: min(20rem, 80vw);
	}

	@media (min-width: 60em) {
		.properties > li {
			flex: 1 1 0;
			width: auto;
			max-width: 22rem;
		}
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

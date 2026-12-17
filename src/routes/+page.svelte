<script>
	import Nav from '#lib/components/Nav.svelte';
	import { sections } from '#lib/sections.js';
	import { sectionComponents } from '#lib/sectionComponents.js';

	let { data } = $props();

	const site = $derived(data.content.site?.data ?? {});
</script>

<svelte:head>
	<title>{site.pageTitle}</title>
	<meta name="description" content={site.description} />
	<link rel="canonical" href={site.url} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={site.url} />
	<meta property="og:title" content={site.pageTitle} />
	<meta property="og:description" content={site.description} />
	<meta property="og:site_name" content={site.siteName} />
	{#if site.ogImage}
		<meta property="og:image" content={new URL(site.ogImage, site.url).href} />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<Nav {sections} menuLabel={site.menuButtonLabel} />

<main>
	{#each sections as section, i (section.id)}
		{@const Component = sectionComponents[section.component]}
		<Component
			{section}
			content={data.content[section.content]}
			allContent={data.content}
			next={sections[i + 1]}
		/>
	{/each}
	<div id="page-end" aria-hidden="true"></div>
</main>

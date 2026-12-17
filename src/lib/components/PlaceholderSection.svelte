<script>
	import Section from './Section.svelte';

	/** Stand-in for a section that has not been built yet. Replace per section. */
	let { section } = $props();
</script>

<Section id={section.id} theme={section.theme} full={section.id === 'home'}>
	<h2 id="{section.id}-heading">[{section.label} section to be built]</h2>
</Section>

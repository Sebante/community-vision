import Hero from './components/Hero.svelte';
import Join from './components/Join.svelte';
import PlaceholderSection from './components/PlaceholderSection.svelte';
import People from './components/People.svelte';
import Properties from './components/Properties.svelte';
import Story from './components/Story.svelte';
import StoryLink from './components/StoryLink.svelte';
import Values from './components/Values.svelte';
import Vision from './components/Vision.svelte';

/**
 * Maps the `component` names used in sections.js to Svelte components.
 * Each real section component is added here as it is built.
 */
export const sectionComponents = {
	Hero,
	Join,
	Properties,
	People,
	Story,
	StoryLink,
	Values,
	Vision,
	Placeholder: PlaceholderSection
};

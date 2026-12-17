import Hero from './components/Hero.svelte';
import PlaceholderSection from './components/PlaceholderSection.svelte';

/**
 * Maps the `component` names used in sections.js to Svelte components.
 * Each real section component is added here as it is built.
 */
export const sectionComponents = {
	Hero,
	Placeholder: PlaceholderSection
};

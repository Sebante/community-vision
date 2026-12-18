/**
 * The single source of truth for the page's sections, in display order.
 * The page and the navigation are both generated from this list.
 *
 * - id:        the section's anchor and URL hash (e.g. /#vision)
 * - label:     the short nav label
 * - component: key into src/lib/sectionComponents.js
 * - content:   markdown file name in /content (without .md)
 * - theme:     background treatment, see Section.svelte (image | wheat | sage | green)
 *
 * To reorder, add or remove a section, edit this list (plus its markdown file).
 */
export const sections = [
	{ id: 'home', label: 'Home', component: 'Hero', content: 'hero', theme: 'image' },
	{ id: 'vision', label: 'Vision', component: 'Vision', content: 'vision', theme: 'wheat' },
	{ id: 'values', label: 'Values', component: 'Values', content: 'values', theme: 'sage' },
	{ id: 'properties', label: 'Properties', component: 'Properties', content: 'properties', theme: 'green' },
	{ id: 'people', label: 'People', component: 'People', content: 'people', theme: 'sage' },
	// The story teaser (component 'Story', content 'about') is built but parked until its content is ready.
	{ id: 'story', label: 'Story', component: 'ComingSoon', content: 'story-coming-soon', theme: 'wheat' },
	{ id: 'join', label: 'Join', component: 'Join', content: 'join', theme: 'sage' }
];

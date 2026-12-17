import matter from 'gray-matter';
import { marked } from 'marked';

/**
 * Loads every markdown file under /content at build time.
 * Keyed by path relative to /content without the extension, e.g. `hero`, `properties/farm-a`.
 * Each entry is { data: frontmatter, html: rendered markdown body }.
 *
 * This is the only place that knows content comes from markdown, so swapping in a CMS later
 * means replacing this module.
 */
const files = import.meta.glob('/content/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

/** @param {string} raw */
function parse(raw) {
	const { data, content } = matter(raw);
	const body = content.trim();
	return { data, html: body ? /** @type {string} */ (marked.parse(body)) : '' };
}

export function loadContent() {
	/** @type {Record<string, { data: Record<string, any>, html: string }>} */
	const content = {};
	for (const [path, raw] of Object.entries(files)) {
		const key = path.replace(/^\/content\//, '').replace(/\.md$/, '');
		content[key] = parse(/** @type {string} */ (raw));
	}
	return content;
}

/**
 * All entries in a content folder (e.g. `properties`), sorted by an optional `order` field.
 * @param {ReturnType<typeof loadContent>} content
 * @param {string} folder
 */
export function collection(content, folder) {
	return Object.entries(content)
		.filter(([key]) => key.startsWith(`${folder}/`))
		.map(([key, entry]) => ({ slug: key.slice(folder.length + 1), ...entry }))
		.sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}

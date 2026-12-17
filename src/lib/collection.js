/**
 * All entries in a content folder (e.g. `properties`), sorted by their `order` field.
 * @param {Record<string, { data: Record<string, any>, html: string }>} content
 * @param {string} folder
 */
export function collection(content, folder) {
	return Object.entries(content)
		.filter(([key]) => key.startsWith(`${folder}/`))
		.map(([key, entry]) => ({ slug: key.slice(folder.length + 1), ...entry }))
		.sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}

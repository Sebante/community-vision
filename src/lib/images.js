/**
 * Content images live in src/lib/assets/images/ so they can be optimised at build time
 * (resized, converted to modern formats) by @sveltejs/enhanced-img.
 *
 * Markdown refers to them by path relative to that folder, e.g. `image: "properties/farm.webp"`.
 */
const images = import.meta.glob('/src/lib/assets/images/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp}', {
	eager: true,
	import: 'default',
	query: { enhanced: true }
});

/**
 * @param {string | undefined} path  relative to src/lib/assets/images/
 * @returns {any} an enhanced picture for <enhanced:img src={...}>, or undefined if not found
 */
export function contentImage(path) {
	if (!path) return undefined;
	const picture = images[`/src/lib/assets/images/${path.replace(/^\/+/, '')}`];
	if (!picture && import.meta.env.DEV) console.warn(`Content image not found: ${path}`);
	return picture;
}

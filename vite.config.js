import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			// Content Security Policy, written into each page as a <meta> tag (GitHub Pages can't send
			// headers). The page may only load its own files, and may only send data to Kit's signup
			// endpoint. SvelteKit adds hashes for its own inline startup script.
			csp: {
				mode: 'hash',
				directives: {
					'default-src': ['self'],
					'script-src': ['self'],
					'style-src': ['self', 'unsafe-inline'],
					'img-src': ['self', 'data:'],
					'font-src': ['self'],
					'connect-src': ['self', 'https://app.kit.com'],
					'form-action': ['self', 'https://app.kit.com'],
					'base-uri': ['self'],
					'object-src': ['none'],
					'frame-src': ['none'],
					'worker-src': ['none'],
					'manifest-src': ['self']
				}
			},
			paths: {
				// Set by the GitHub Pages workflow: "/community-vision" on github.io, "" on a custom domain.
				base: process.env.BASE_PATH ?? ''
			}
		})
	]
});

<script>
	/**
	 * A thumbnail that opens a larger version of the same picture in a modal <dialog>.
	 * Closes with Escape, the close button or a click anywhere; the browser returns
	 * focus to the thumbnail afterwards.
	 *
	 * @type {{ picture: any, alt?: string, label: string, closeLabel: string, thumbSizes: string }}
	 */
	let { picture, alt = '', label, closeLabel, thumbSizes } = $props();

	/** @type {HTMLDialogElement} */
	let dialog;
	let open = $state(false);

	function show() {
		open = true;
		dialog.showModal();
	}

	// A click anywhere (photo, backdrop or close button) closes the viewer.
	function onDialogClick() {
		dialog.close();
	}
</script>

<button class="thumb" type="button" aria-label={label} onclick={show}>
	<enhanced:img src={picture} {alt} sizes={thumbSizes} loading="lazy" />
</button>

<dialog bind:this={dialog} aria-label={label} onclick={onDialogClick} onclose={() => (open = false)}>
	<button class="close" type="button" aria-label={closeLabel}>
		<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
			<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
		</svg>
	</button>
	{#if open}
		<!-- Rendered only while open, so the large image downloads only when someone asks for it. -->
		<enhanced:img class="full" src={picture} {alt} sizes="92vw" />
	{/if}
</dialog>

<style>
	.thumb {
		display: block;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: none;
		cursor: zoom-in;
	}

	.thumb :global(picture) {
		display: block;
		width: 100%;
		height: 100%;
	}

	.thumb :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.3s ease;
	}

	.thumb:hover :global(img) {
		transform: scale(1.03);
	}

	@media (prefers-reduced-motion: reduce) {
		.thumb :global(img) {
			transition: none;
		}
	}

	dialog {
		max-width: none;
		max-height: none;
		width: 100vw;
		height: 100vh;
		height: 100dvh;
		margin: 0;
		padding: clamp(1rem, 4vw, 3rem);
		border: 0;
		background: transparent;
		display: none;
		place-items: center;
		cursor: zoom-out;
	}

	dialog[open] {
		display: grid;
	}

	dialog::backdrop {
		background: rgb(20 14 8 / 0.88);
	}

	/* The photo scales to fill the screen (keeping its proportions), larger than its card. */
	dialog :global(picture) {
		display: block;
		width: 100%;
		height: 100%;
		min-height: 0;
	}

	dialog :global(img.full) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
		filter: drop-shadow(0 20px 40px rgb(0 0 0 / 0.45));
	}

	.close {
		position: fixed;
		top: 1rem;
		right: 1rem;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.15);
		color: var(--color-white);
		cursor: pointer;
	}

	.close:hover {
		background: rgb(255 255 255 / 0.28);
	}

	/* Stop the page behind from scrolling while the viewer is open. */
	:global(html:has(dialog[open])) {
		overflow: hidden;
	}
</style>

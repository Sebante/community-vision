<script>
	import { onMount, tick } from 'svelte';
	import { replaceState } from '$app/navigation';

	/** @type {{ sections: { id: string, label: string }[], siteName: string, menuLabel: string }} */
	let { sections, siteName, menuLabel } = $props();

	let active = $state(sections[0]?.id);
	let solid = $state(false);
	let open = $state(false);
	let enhanced = $state(false);

	/** @type {HTMLElement} */
	let header;
	/** @type {HTMLButtonElement} */
	let toggle;
	/** @type {HTMLUListElement} */
	let list;

	async function setOpen(value, { returnFocus = false } = {}) {
		open = value;
		if (open) {
			await tick();
			list.querySelector('a')?.focus();
		} else if (returnFocus) {
			toggle.focus();
		}
	}

	/** @param {KeyboardEvent} event */
	function onKeydown(event) {
		if (event.key === 'Escape' && open) setOpen(false, { returnFocus: true });
	}

	/** Keep the URL hash in step with the visible section, without adding history entries. */
	function updateHash(id) {
		const hash = id === sections[0]?.id ? '' : `#${id}`;
		if (location.hash === hash) return;
		replaceState(hash || location.pathname + location.search, {});
	}

	onMount(() => {
		enhanced = true;
		const navHeight = header.offsetHeight;

		// Arriving via a deep link (e.g. /#values): don't rewrite the hash until we've got there.
		let pendingTarget = location.hash.slice(1) || null;
		const pendingTimeout = setTimeout(() => (pendingTarget = null), 2000);

		/** @param {string} id */
		function setActive(id) {
			active = id;
			if (pendingTarget) {
				if (id !== pendingTarget) return;
				pendingTarget = null;
			}
			updateHash(id);
		}

		// Nav turns solid once the first (hero) section has scrolled out from under it.
		const hero = document.getElementById(sections[0]?.id);
		const heroObserver = new IntersectionObserver(
			([entry]) => (solid = !entry.isIntersecting),
			{ rootMargin: `-${navHeight}px 0px 0px 0px` }
		);
		if (hero) heroObserver.observe(hero);

		// Active section: the last one whose top has passed 45% of the viewport height, or the
		// last section once the page end is in view (a short last section may never reach that
		// line). Observers only signal *when* to recompute, so there's no scroll listener.
		const sectionEls = sections
			.map(({ id }) => document.getElementById(id))
			.filter((el) => el !== null);
		const end = document.getElementById('page-end');
		let atEnd = false;

		function recompute() {
			if (atEnd) return setActive(sections[sections.length - 1].id);
			const line = innerHeight * 0.45;
			let current = sectionEls[0];
			for (const el of sectionEls) if (el.getBoundingClientRect().top <= line) current = el;
			if (current) setActive(current.id);
		}

		const spy = new IntersectionObserver(recompute, { rootMargin: '-45% 0px -55% 0px' });
		for (const el of sectionEls) spy.observe(el);

		const endObserver = new IntersectionObserver(([entry]) => {
			atEnd = entry.isIntersecting;
			recompute();
		});
		if (end) endObserver.observe(end);

		// Close the mobile menu if the layout switches to desktop.
		const desktop = matchMedia('(min-width: 60em)');
		const onChange = () => desktop.matches && (open = false);
		desktop.addEventListener('change', onChange);

		return () => {
			clearTimeout(pendingTimeout);
			heroObserver.disconnect();
			spy.disconnect();
			endObserver.disconnect();
			desktop.removeEventListener('change', onChange);
		};
	});
</script>

<svelte:window onkeydown={onKeydown} />

<header bind:this={header} class="site-header" class:solid={solid || open} class:enhanced>
	<div class="container bar">
		<a class="brand" href="#{sections[0]?.id}">{siteName}</a>

		<button
			bind:this={toggle}
			class="menu-toggle"
			type="button"
			aria-expanded={open}
			aria-controls="site-nav-list"
			onclick={() => setOpen(!open)}
		>
			<span class="visually-hidden">{menuLabel}</span>
			<span class="bars" class:open aria-hidden="true"><span></span></span>
		</button>

		<nav>
			<ul id="site-nav-list" bind:this={list} class:open>
				{#each sections as section (section.id)}
					<li>
						<a
							href="#{section.id}"
							aria-current={active === section.id ? 'location' : undefined}
							onclick={() => (open = false)}>{section.label}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<style>
	.site-header {
		position: fixed;
		inset: 0 0 auto;
		z-index: 100;
		color: var(--color-white);
		background: transparent;
		transition:
			background-color 0.3s ease,
			box-shadow 0.3s ease;
	}

	.site-header.solid {
		background: var(--color-field-green);
		box-shadow: 0 1px 0 rgb(0 0 0 / 0.15);
	}

	@media (prefers-reduced-motion: reduce) {
		.site-header {
			transition: none;
		}
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		min-height: var(--nav-height);
		gap: 0 1.5rem;
	}

	.brand {
		font-family: var(--font-title);
		font-weight: 700;
		font-size: var(--text-lg);
		text-decoration: none;
	}

	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.75rem;
		font-family: var(--font-extra);
		font-size: var(--text-sm);
		letter-spacing: 0.04em;
	}

	ul a {
		display: inline-block;
		padding-block: 0.5rem;
		text-decoration: none;
		border-bottom: 2px solid transparent;
		opacity: 0.85;
	}

	ul a:hover,
	ul a[aria-current] {
		opacity: 1;
	}

	ul a[aria-current] {
		border-bottom-color: var(--color-sunrise);
	}

	/* Without JavaScript the links simply wrap; the toggle only appears once enhanced. */
	.menu-toggle {
		display: none;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		cursor: pointer;
	}

	.bars,
	.bars::before,
	.bars::after,
	.bars span {
		display: block;
		width: 1.5rem;
		height: 2px;
		margin-inline: auto;
		background: currentColor;
		transition: transform 0.2s ease, opacity 0.2s ease;
	}

	.bars {
		position: relative;
		background: none;
	}

	.bars::before,
	.bars::after {
		content: '';
		position: absolute;
		left: 0;
	}

	.bars::before {
		top: -7px;
	}

	.bars::after {
		top: 7px;
	}

	.bars.open span {
		opacity: 0;
	}

	.bars.open::before {
		transform: translateY(7px) rotate(45deg);
	}

	.bars.open::after {
		transform: translateY(-7px) rotate(-45deg);
	}

	@media (max-width: 59.99em) {
		.enhanced .menu-toggle {
			display: block;
		}

		.enhanced nav {
			flex-basis: 100%;
		}

		.enhanced ul {
			display: none;
			flex-direction: column;
			padding-block: 0.5rem 1.25rem;
			font-size: var(--text-base);
		}

		.enhanced ul.open {
			display: flex;
		}
	}
</style>

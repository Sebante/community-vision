<script>
	import Section from './Section.svelte';
	import SectionImage from './SectionImage.svelte';

	let { section, content } = $props();

	const data = $derived(content?.data ?? {});
	/** Kit's public form endpoint. Signups need only the form ID, never an API key. */
	const action = $derived(
		data.kitFormId ? `https://app.kit.com/forms/${data.kitFormId}/subscriptions` : undefined
	);

	/** @type {'idle' | 'sending' | 'success' | 'error' | 'not-connected'} */
	let status = $state('idle');
	/** @type {string} */
	let fieldError = $state('');
	/** @type {'email' | 'consent' | ''} */
	let errorField = $state('');

	/** @param {SubmitEvent} event */
	async function submit(event) {
		const form = /** @type {HTMLFormElement} */ (event.currentTarget);
		event.preventDefault();
		fieldError = '';
		errorField = '';

		const email = /** @type {HTMLInputElement} */ (form.elements.namedItem('email_address'));
		const consent = /** @type {HTMLInputElement} */ (form.elements.namedItem('consent'));
		if (!email.value.trim() || !email.checkValidity()) {
			errorField = 'email';
			fieldError = data.invalidEmailMessage;
			email.focus();
			return;
		}
		if (!consent.checked) {
			errorField = 'consent';
			fieldError = data.consentMissingMessage;
			consent.focus();
			return;
		}

		// Spam trap: people never see this field, bots fill it in. Pretend it worked.
		const trap = /** @type {HTMLInputElement} */ (form.elements.namedItem('website'));
		if (trap.value) {
			status = 'success';
			return;
		}

		if (!action) {
			status = 'not-connected';
			return;
		}

		status = 'sending';
		const body = new FormData(form);
		body.delete('website');
		body.delete('consent');
		try {
			const response = await fetch(action, {
				method: 'POST',
				// Sent form-encoded, exactly like a normal form post.
				body: new URLSearchParams(/** @type {any} */ (body)),
				headers: { Accept: 'application/json' }
			});
			const result = await response.json().catch(() => ({}));
			if (response.ok && result.status === 'success') {
				status = 'success';
			} else if (result.status === 'quarantined' && result.url) {
				// Kit's bot check: the signup only counts once the visitor completes Kit's security
				// check (a reCAPTCHA) on this page. Kit's own embed does the same.
				window.location.assign(result.url);
			} else {
				status = 'error';
			}
		} catch {
			// The browser could not read Kit's reply (e.g. blocked by the network). Fall back to a
			// normal form post, which shows Kit's own confirmation page.
			status = 'idle';
			form.submit();
		}
	}
</script>

<Section id={section.id} theme={section.theme}>
	<div class="join">
		<h2 id="{section.id}-heading">{data.heading}</h2>
		<SectionImage src={data.image} alt={data.imageAlt} shape={data.imageShape} position={data.imagePosition} />
		{#if content?.html}<div class="intro">{@html content.html}</div>{/if}

		{#if status === 'success'}
			<p class="message success" role="status" tabindex="-1">{data.successMessage}</p>
		{:else}
			<form method="post" {action} novalidate onsubmit={submit} aria-describedby="join-status">
				<div class="field">
					<label for="join-email">{data.emailLabel}</label>
					<input
						id="join-email"
						type="email"
						name="email_address"
						autocomplete="email"
						required
						aria-invalid={errorField === 'email' || undefined}
						aria-describedby={errorField === 'email' ? 'join-error' : undefined}
					/>
				</div>
				<div class="field">
					<label for="join-name">{data.firstNameLabel}</label>
					<input id="join-name" type="text" name="fields[first_name]" autocomplete="given-name" />
				</div>
				<div class="consent">
					<input
						id="join-consent"
						type="checkbox"
						name="consent"
						required
						aria-invalid={errorField === 'consent' || undefined}
						aria-describedby={errorField === 'consent' ? 'join-error' : undefined}
					/>
					<label for="join-consent">{data.consentLabel}</label>
				</div>
				<div class="trap" aria-hidden="true">
					<label for="join-website">Website</label>
					<input id="join-website" type="text" name="website" tabindex="-1" autocomplete="off" />
				</div>

				{#if fieldError}
					<p id="join-error" class="message error">{fieldError}</p>
				{/if}

				<button type="submit" class="button" disabled={status === 'sending'}>
					{status === 'sending' ? data.sendingLabel : data.buttonLabel}
				</button>

				<p id="join-status" class="message" role="status">
					{#if status === 'error'}{data.errorMessage}{:else if status === 'not-connected'}{data.notConnectedMessage}{/if}
				</p>
			</form>
		{/if}
	</div>
</Section>

<style>
	.join {
		max-width: 34rem;
		margin-inline: auto;
		text-align: center;
	}

	h2 {
		margin-bottom: 1rem;
	}

	.intro {
		margin-bottom: 2rem;
		font-size: var(--text-lg);
	}

	form {
		display: grid;
		gap: 1.25rem;
		text-align: left;
	}

	.field {
		display: grid;
		gap: 0.4rem;
	}

	label {
		font-family: var(--font-extra);
		font-weight: 500;
	}

	input[type='email'],
	input[type='text'] {
		width: 100%;
		padding: 0.85rem 1rem;
		border: 1.5px solid var(--color-stone);
		border-radius: 0.5rem;
		background: var(--color-wheat);
		color: var(--color-soil);
		font: inherit;
	}

	input[aria-invalid='true'] {
		border-color: #9b2c1f;
	}

	.consent {
		display: flex;
		gap: 0.75rem;
		align-items: flex-start;
	}

	.consent input {
		flex: none;
		width: 1.25rem;
		height: 1.25rem;
		margin-top: 0.15rem;
		accent-color: var(--color-field-green);
	}

	.consent label {
		font-family: inherit;
		font-weight: 400;
		font-size: 0.95rem;
	}

	/* Spam trap: kept out of sight and out of the tab order. */
	.trap {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	.button {
		justify-self: center;
		padding: 0.9rem 2rem;
		border: 0;
		border-radius: 999px;
		background: var(--color-field-green);
		color: var(--color-wheat);
		font-family: var(--font-extra);
		font-weight: 500;
		font-size: 1rem;
		letter-spacing: 0.02em;
		cursor: pointer;
	}

	.button:hover:not(:disabled) {
		background: var(--color-soil);
	}

	.button:disabled {
		opacity: 0.7;
		cursor: progress;
	}

	.message {
		margin: 0;
		text-align: center;
	}

	.message:empty {
		display: none;
	}

	.error {
		color: #7d2318;
		font-weight: 600;
	}

	.success {
		font-size: var(--text-lg);
		font-weight: 600;
		padding: 1.5rem;
		border-radius: 0.75rem;
		background: var(--color-wheat);
	}
</style>

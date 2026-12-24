<!--
	A faint, dream-like layer over the whole site: slow drifting mist and a scatter of faint
	specks, like dust in sunlight or distant stars. Purely decorative: it never takes
	clicks and stays still for visitors who prefer reduced motion.
-->
<div class="atmosphere" aria-hidden="true">
	<span class="mist m1"></span>
	<span class="mist m2"></span>
	<span class="mist m3"></span>
	<span class="specks s1"></span>
	<span class="specks s2"></span>
</div>

<style>
	.atmosphere {
		position: fixed;
		inset: 0;
		z-index: 50;
		overflow: hidden;
		pointer-events: none;
	}

	.mist {
		position: absolute;
		width: 70vmax;
		height: 45vmax;
		border-radius: 50%;
		background: radial-gradient(closest-side, rgb(255 246 228 / 0.16), rgb(255 246 228 / 0.09) 35%, rgb(227 163 54 / 0.04) 65%, transparent);
		/* No blur filter: the gradient is already soft, and blurring a moving full-screen layer
		   makes browsers repaint it every frame. Only transform and opacity animate, which the
		   graphics card handles cheaply. */
		will-change: transform;
	}

	.m1 { top: -15vmax; left: -20vmax; }
	.m2 { top: 30%; right: -30vmax; background: radial-gradient(closest-side, rgb(255 250 240 / 0.13), rgb(169 183 143 / 0.05) 55%, transparent); }
	.m3 { bottom: -20vmax; left: 10%; }

	/* Tiny points of light in two staggered layers. They stay still: making a full-screen
	   pattern twinkle forced constant redrawing and slowed browsers down. */
	.specks {
		position: absolute;
		inset: -10%;
		opacity: 0.55;
		background-image:
			radial-gradient(1.5px 1.5px at 12% 18%, rgb(255 236 190 / 0.9), transparent),
			radial-gradient(1px 1px at 37% 72%, rgb(255 236 190 / 0.8), transparent),
			radial-gradient(1.5px 1.5px at 64% 31%, rgb(227 163 54 / 0.8), transparent),
			radial-gradient(1px 1px at 82% 84%, rgb(255 236 190 / 0.8), transparent),
			radial-gradient(1.5px 1.5px at 91% 12%, rgb(227 163 54 / 0.7), transparent),
			radial-gradient(1px 1px at 23% 51%, rgb(255 236 190 / 0.7), transparent);
		background-size: 420px 420px;
	}

	.s2 {
		background-size: 610px 610px;
		background-position: 180px 90px;
		opacity: 0.4;
	}

	@media (prefers-reduced-motion: no-preference) {
		.m1 { animation: drift 46s ease-in-out infinite alternate; }
		.m2 { animation: drift 58s ease-in-out infinite alternate-reverse; }
		.m3 { animation: drift 52s ease-in-out -20s infinite alternate; }
	}

	@keyframes drift {
		from { transform: translate(-6vw, -3vh) scale(1); }
		to { transform: translate(6vw, 4vh) scale(1.15); }
	}
</style>

<template>
	<section id="contact" class="contact-stage" aria-labelledby="contact-heading">
		<div class="contact-inner container" data-reveal>
			<div>
				<h2 id="contact-heading">Klaar voor een Shopify-site die <em>leeft?</em></h2>
				<p>
					Vertel me over je merk, collectie en ambitie. Je krijgt een eerlijk eerste idee
					voor de beste volgende stap.
				</p>
				<div class="contact-actions">
					<a class="button button--coral" href="mailto:info@chrisonline.nl?subject=Nieuw%20Shopify-project">
						Start een project
					</a>
					<a class="button contact-secondary" href="https://cal.eu/chrissnoek/30min">Plan een gesprek</a>
				</div>
			</div>

			<div class="contact-mark" aria-hidden="true">
				<span>C H R I S</span>
				<i />
				<span>O N L I N E</span>
			</div>
		</div>
	</section>
</template>

<style scoped>
.contact-stage {
	position: relative;
	padding: clamp(5rem, 10vw, 9rem) 0 clamp(7rem, 12vw, 12rem);
	overflow: hidden;
	background: var(--blue);
	color: white;
}

.contact-stage::after {
	position: absolute;
	right: -8%;
	bottom: -45%;
	width: 70%;
	height: 58%;
	border-radius: 50% 0 0;
	background: var(--coral);
	content: "";
	pointer-events: none;
}

.contact-inner {
	position: relative;
	z-index: 1;
	display: grid;
	grid-template-columns: minmax(0, 1.05fr) minmax(18rem, 0.95fr);
	align-items: center;
	gap: 4rem;
}

.contact-inner h2 {
	max-width: 11ch;
	margin: 0;
	font-family: var(--display);
	font-size: clamp(3.5rem, 7.8vw, 8.5rem);
	font-stretch: 68%;
	font-weight: 520;
	letter-spacing: -0.065em;
	line-height: 0.86;
}

.contact-inner h2 em {
	color: var(--coral);
	font-style: normal;
}

.contact-inner p {
	max-width: 36rem;
	margin: 2rem 0 0;
	font-size: clamp(1rem, 1.5vw, 1.2rem);
}

.contact-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 0.75rem;
	margin-top: 2rem;
}

.contact-secondary {
	border-color: white;
}

.contact-secondary:hover,
.contact-secondary:focus-visible {
	background: white;
	color: var(--ink);
}

.contact-mark {
	display: grid;
	justify-content: center;
	gap: 1rem;
	font-family: var(--display);
	font-size: clamp(1.25rem, 3vw, 3rem);
	font-stretch: 70%;
	font-weight: 600;
	letter-spacing: 0.42em;
	line-height: 1;
}

.contact-mark i {
	width: 100%;
	height: 0.35rem;
	background: var(--coral);
	transform: skewX(-30deg);
}

@media (max-width: 47.99rem) {
	.contact-inner {
		grid-template-columns: 1fr;
	}

	.contact-actions {
		align-items: stretch;
		flex-direction: column;
	}

	.contact-mark {
		justify-content: start;
	}

	.contact-stage::after {
		right: -25%;
		bottom: -20%;
		width: 90%;
		height: 25%;
	}
}
</style>

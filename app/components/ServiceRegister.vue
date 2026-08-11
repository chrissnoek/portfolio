<script setup lang="ts">
const services = [
	{
		title: "Branding & visuele identiteit",
		body: "Een herkenbare merkbasis — van logo en typografie tot een beeldtaal die ook buiten je webshop blijft kloppen.",
	},
	{
		title: "Maatwerk websites",
		body: "Snelle merk- en campagnesites in moderne frontend-techniek, met een beheersbaar CMS en zonder onnodige ballast.",
	},
	{
		title: "Automatisering & AI",
		body: "Betrouwbare workflows die terugkerend regelwerk overnemen en je bestaande systemen slim met elkaar verbinden.",
	},
	{
		title: "Tracking & analytics",
		body: "Meet wat ertoe doet met een heldere GA4- en Tag Manager-inrichting, betrouwbare events en privacybewuste data.",
	},
	{
		title: "High-impact display",
		body: "Technische realisatie van opvallende homepage takeovers en rich-mediaformaten, licht genoeg om de hostpagina snel te houden.",
	},
];
</script>

<template>
	<section class="services-section" aria-labelledby="services-heading">
		<div class="services-grid container">
			<div class="services-intro" data-reveal>
				<p class="section-label">Ook in de studio</p>
				<h2 id="services-heading">Meer gereedschap.<br />Bewust op de achtergrond.</h2>
				<p>
					Zelf doen waar het telt. Samenwerken met vaste specialisten waar dat beter is.
				</p>
			</div>

			<div class="service-register" data-reveal>
				<details v-for="(service, index) in services" :key="service.title">
					<summary>
						<span>0{{ index + 1 }}</span>
						<strong>{{ service.title }}</strong>
						<i aria-hidden="true" />
					</summary>
					<p>{{ service.body }}</p>
				</details>
			</div>
		</div>
	</section>
</template>

<style scoped>
.services-section {
	padding: clamp(5rem, 10vw, 10rem) 0;
	background: var(--ice);
}

.services-grid {
	display: grid;
	grid-template-columns: minmax(18rem, 0.7fr) minmax(0, 1.3fr);
	gap: clamp(3rem, 8vw, 9rem);
}

.services-intro h2 {
	max-width: 13ch;
	margin: 0;
	font-family: var(--display);
	font-size: clamp(2.75rem, 5vw, 5.5rem);
	font-stretch: 70%;
	font-weight: 520;
	letter-spacing: -0.06em;
	line-height: 0.92;
}

.services-intro > p:last-child {
	max-width: 27rem;
	margin: 2rem 0 0;
	font-size: 1.05rem;
}

.service-register {
	border-top: 1px solid var(--ink);
}

.service-register details {
	border-bottom: 1px solid rgb(18 19 26 / 0.35);
}

.service-register summary {
	display: grid;
	min-height: 5.25rem;
	grid-template-columns: 2.5rem 1fr 2rem;
	align-items: center;
	gap: 1rem;
	cursor: pointer;
	list-style: none;
}

.service-register summary::-webkit-details-marker {
	display: none;
}

.service-register summary > span {
	font-size: 0.72rem;
	font-weight: 600;
}

.service-register summary strong {
	font-size: clamp(1rem, 1.6vw, 1.35rem);
	font-weight: 500;
}

.service-register summary i {
	position: relative;
	width: 1.25rem;
	height: 1.25rem;
}

.service-register summary i::before,
.service-register summary i::after {
	position: absolute;
	top: 50%;
	left: 50%;
	width: 100%;
	height: 2px;
	background: var(--ink);
	content: "";
	transform: translate(-50%, -50%);
	transition: transform 180ms ease;
}

.service-register summary i::after {
	transform: translate(-50%, -50%) rotate(90deg);
}

.service-register details[open] summary {
	color: var(--blue);
}

.service-register details[open] summary i::after {
	transform: translate(-50%, -50%) rotate(0);
}

.service-register details p {
	max-width: 42rem;
	margin: -0.25rem 0 0;
	padding: 0 2rem 1.75rem 3.5rem;
	color: var(--muted);
}

@media (max-width: 47.99rem) {
	.services-grid {
		grid-template-columns: 1fr;
	}

	.service-register summary {
		min-height: 4.75rem;
		grid-template-columns: 1.5rem 1fr 1.5rem;
		gap: 0.75rem;
	}

	.service-register details p {
		padding-left: 2.25rem;
	}
}
</style>

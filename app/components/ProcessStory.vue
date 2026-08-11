<template>
	<section id="werkwijze" class="process-section" aria-labelledby="process-heading">
		<div class="process-intro container">
			<div data-reveal>
				<p class="section-label">De werkwijze</p>
				<h2 id="process-heading" class="section-heading">
					Van eerste idee tot elke volgende <em>release.</em>
				</h2>
			</div>
			<div class="process-promise" data-reveal>
				<p>Eén maker.<br />Eén lijn.<br /><strong>Geen overdrachtsverlies.</strong></p>
				<a class="button button--primary" href="#contact">Bespreek je Shopify-project</a>
			</div>
		</div>

		<div class="process-scroll">
			<div class="process-sticky process-stage">
				<div class="phase-progress" aria-hidden="true">
					<span>Fase 01</span>
					<div><i class="phase-progress__fill" /></div>
					<span>Fase 03</span>
				</div>

				<div class="phase-panels">
					<article class="phase-panel phase-panel--design">
						<div class="phase-copy">
							<span class="phase-kicker">Fase 01 · Design</span>
							<h3>Eerst maken we het verhaal <em>voelbaar.</em></h3>
							<p>
								Merk, collectie en klantreis worden één duidelijke winkelwereld. Van ruwe
								richting tot een prototype dat klopt op elk scherm.
							</p>
							<ul>
								<li>Positionering & art direction</li>
								<li>UX, wireframes & interactie</li>
								<li>Responsive designsysteem</li>
							</ul>
						</div>

						<div class="phase-device phase-device--wireframe" aria-label="Wireframe van een webshop">
							<div class="device-top"><span /><span /><span /><i /></div>
							<div class="wire-nav"><b>STUDIO OBJECT</b><i /><i /><i /></div>
							<div class="wire-body">
								<div class="wire-text"><i /><i /><i /><i class="wire-button" /></div>
								<div class="wire-image">
									<img src="/images/shop-window-lamp.webp" alt="" width="1536" height="1024" loading="lazy" />
								</div>
							</div>
						</div>
					</article>

					<article class="phase-panel phase-panel--develop">
						<div class="phase-copy">
							<span class="phase-kicker">Fase 02 · Develop</span>
							<h3>Dan brengen we de winkel <em>tot leven.</em></h3>
							<p>
								Het ontwerp wordt een maatwerk Shopify-theme: snel, toegankelijk en precies
								genoeg om als jouw merk te voelen — nooit als een template.
							</p>
							<ul>
								<li>Shopify Online Store 2.0</li>
								<li>Motion & micro-interacties</li>
								<li>Performance & WCAG AA</li>
							</ul>
						</div>

						<div class="phase-device phase-device--store" aria-label="Gebouwde premium webshop">
							<div class="device-top"><span /><span /><span /><i /></div>
							<div class="live-store">
								<img src="/images/shop-window-lamp.webp" alt="" width="1536" height="1024" loading="lazy" />
								<div class="live-store__nav"><b>STUDIO OBJECT</b><span>Collectie</span><span>Verhaal</span></div>
								<div class="live-store__copy">
									<small>Nieuwe collectie</small>
									<strong>Ruimte<br />voor licht.</strong>
									<span>Bekijk collectie ↗</span>
								</div>
							</div>
						</div>
					</article>

					<article class="phase-panel phase-panel--maintain">
						<div class="phase-copy">
							<span class="phase-kicker">Fase 03 · Maintain</span>
							<h3>En we blijven <em>vooruitkijken.</em></h3>
							<p>
								Na livegang stopt het verhaal niet. Ik onderhoud, optimaliseer en bouw door
								terwijl je collectie en ambities groeien.
							</p>
							<ul>
								<li>Monitoring & theme-updates</li>
								<li>Conversie- en UX-optimalisatie</li>
								<li>Nieuwe secties & campagnes</li>
							</ul>
						</div>

						<div class="phase-device phase-device--maintain" aria-label="Onderhoud en optimalisatie van de webshop">
							<div class="device-top"><span /><span /><span /><i /></div>
							<div class="maintain-window">
								<img src="/images/shop-window-lamp.webp" alt="" width="1536" height="1024" loading="lazy" />
								<div class="maintain-panel">
									<small>Shop health</small>
									<strong>Alles in beweging.<br />Alles onder controle.</strong>
									<ul>
										<li><i>✓</i> Theme update gecontroleerd</li>
										<li><i>✓</i> Core Web Vitals bewaakt</li>
										<li><i>✓</i> Nieuwe collectie klaargezet</li>
									</ul>
								</div>
							</div>
						</div>
					</article>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.process-section {
	padding-top: clamp(5rem, 10vw, 10rem);
	background: var(--paper);
}

.process-intro {
	display: grid;
	padding-bottom: clamp(4rem, 8vw, 8rem);
	grid-template-columns: minmax(0, 1.35fr) minmax(18rem, 0.65fr);
	align-items: end;
	gap: 3rem;
}

.process-promise {
	padding-bottom: 1rem;
}

.process-promise p {
	margin: 0 0 2rem;
	font-family: var(--display);
	font-size: clamp(1.8rem, 3.5vw, 3.5rem);
	font-stretch: 72%;
	font-weight: 450;
	letter-spacing: -0.055em;
	line-height: 1;
}

.process-promise strong {
	color: var(--blue);
	font-weight: inherit;
}

.process-scroll {
	height: 320vh;
}

.process-sticky {
	position: sticky;
	top: 0;
	height: 100svh;
	min-height: 46rem;
	overflow: hidden;
	background: var(--ice);
}

.phase-progress {
	position: absolute;
	top: 6.25rem;
	right: var(--gutter);
	left: var(--gutter);
	z-index: 10;
	display: grid;
	grid-template-columns: auto 1fr auto;
	align-items: center;
	gap: 1rem;
	color: currentColor;
	font-size: 0.66rem;
	font-weight: 600;
	letter-spacing: 0.1em;
	text-transform: uppercase;
}

.phase-progress > div {
	height: 2px;
	background: rgb(18 19 26 / 0.22);
}

.phase-progress__fill {
	display: block;
	width: 100%;
	height: 100%;
	background: var(--coral);
	transform: scaleX(0);
	transform-origin: left;
}

.phase-panels,
.phase-panel {
	position: absolute;
	inset: 0;
}

.phase-panel {
	display: grid;
	grid-template-columns: minmax(18rem, 0.7fr) minmax(32rem, 1.3fr);
	align-items: center;
	gap: clamp(2rem, 5vw, 6rem);
	padding: 9rem var(--gutter) 3rem;
}

.phase-panel--design {
	background: linear-gradient(135deg, #dceaff 0%, #f7f7f2 68%);
}

.phase-panel--develop {
	background: linear-gradient(135deg, #ff968b 0%, var(--coral) 46%, #f0a276 100%);
}

.phase-panel--maintain {
	background: radial-gradient(circle at 72% 38%, #2948d0 0%, #111a60 33%, #12131a 72%);
	color: white;
}

.phase-copy {
	max-width: 36rem;
}

.phase-kicker {
	display: block;
	margin-bottom: 1.5rem;
	font-size: 0.72rem;
	font-weight: 600;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.phase-copy h3 {
	margin: 0;
	font-family: var(--display);
	font-size: clamp(3.35rem, 6vw, 7rem);
	font-stretch: 65%;
	font-weight: 560;
	letter-spacing: -0.065em;
	line-height: 0.87;
}

.phase-copy h3 em {
	font-style: normal;
	text-decoration: underline;
	text-decoration-color: var(--blue);
	text-decoration-thickness: 0.08em;
	text-underline-offset: 0.08em;
}

.phase-panel--maintain .phase-copy h3 em {
	text-decoration-color: var(--coral);
}

.phase-copy > p {
	max-width: 31rem;
	margin: 1.5rem 0;
	font-size: clamp(1rem, 1.4vw, 1.2rem);
}

.phase-copy > ul {
	display: grid;
	margin: 0;
	padding: 0;
	list-style: none;
}

.phase-copy > ul li {
	padding: 0.55rem 0;
	border-top: 1px solid currentColor;
	font-size: 0.85rem;
	font-weight: 500;
}

.phase-device {
	position: relative;
	width: min(58vw, 58rem);
	margin-left: auto;
	overflow: hidden;
	border: clamp(0.55rem, 1vw, 0.9rem) solid #15161b;
	border-radius: clamp(1.5rem, 3vw, 3rem);
	background: white;
	box-shadow: 0 3rem 7rem rgb(18 19 26 / 0.3);
	transform: perspective(90rem) rotateY(-4deg);
}

.device-top {
	display: flex;
	height: 2.4rem;
	align-items: center;
	gap: 0.4rem;
	padding: 0 1rem;
	background: #15161b;
}

.device-top span {
	width: 0.5rem;
	height: 0.5rem;
	border: 1px solid #777;
	border-radius: 50%;
}

.device-top i {
	width: 34%;
	height: 0.25rem;
	margin-left: auto;
	border-radius: 1rem;
	background: #43444b;
}

.phase-device--wireframe {
	background: #f7f7f2;
}

.wire-nav {
	display: flex;
	height: 4rem;
	align-items: center;
	gap: 1rem;
	padding: 0 1.5rem;
	border-bottom: 1px solid #bbb;
}

.wire-nav b {
	margin-right: auto;
	font-size: 0.75rem;
}

.wire-nav i {
	width: 3.5rem;
	height: 0.45rem;
	background: #c8c9c6;
}

.wire-body {
	display: grid;
	height: clamp(23rem, 52vh, 35rem);
	grid-template-columns: 0.8fr 1.2fr;
	gap: 1rem;
	padding: 2rem;
}

.wire-text {
	display: flex;
	flex-direction: column;
	justify-content: center;
	gap: 0.8rem;
}

.wire-text i {
	display: block;
	height: 1.25rem;
	background: #d0d1ce;
}

.wire-text i:first-child {
	width: 80%;
	height: 3rem;
}

.wire-text i:nth-child(3) {
	width: 68%;
}

.wire-text .wire-button {
	width: 7rem;
	height: 2.5rem;
	background: #bec0be;
}

.wire-image {
	position: relative;
	overflow: hidden;
	border: 1px dashed #868883;
}

.wire-image::before,
.wire-image::after {
	position: absolute;
	top: 50%;
	left: 50%;
	z-index: 2;
	width: 150%;
	height: 1px;
	background: #868883;
	content: "";
	transform: translate(-50%, -50%) rotate(33deg);
}

.wire-image::after {
	transform: translate(-50%, -50%) rotate(-33deg);
}

.wire-image img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	opacity: 0.16;
	filter: grayscale(1);
}

.live-store,
.maintain-window {
	position: relative;
	height: clamp(27rem, 60vh, 40rem);
	overflow: hidden;
}

.live-store > img,
.maintain-window > img {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.live-store__nav {
	position: absolute;
	top: 0;
	right: 0;
	left: 0;
	display: flex;
	height: 4.5rem;
	align-items: center;
	gap: 1.25rem;
	padding: 0 2rem;
	background: rgb(247 247 242 / 0.84);
	backdrop-filter: blur(10px);
	font-size: 0.75rem;
}

.live-store__nav b {
	margin-right: auto;
}

.live-store__copy {
	position: absolute;
	bottom: 8%;
	left: 7%;
	display: grid;
	color: var(--ink);
}

.live-store__copy small {
	font-size: 0.65rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.live-store__copy strong {
	margin: 0.5rem 0 1rem;
	font-family: var(--display);
	font-size: clamp(3rem, 5vw, 5rem);
	font-stretch: 60%;
	font-weight: 650;
	letter-spacing: -0.07em;
	line-height: 0.82;
}

.live-store__copy span {
	width: max-content;
	padding: 0.75rem 1rem;
	background: var(--coral);
	font-size: 0.72rem;
	font-weight: 600;
}

.maintain-window > img {
	filter: saturate(0.75) brightness(0.7);
}

.maintain-panel {
	position: absolute;
	top: 50%;
	right: 4%;
	width: min(24rem, 48%);
	padding: clamp(1.25rem, 2.5vw, 2.5rem);
	border: 1px solid rgb(255 255 255 / 0.55);
	border-radius: 1.5rem;
	background: rgb(18 19 26 / 0.83);
	color: white;
	backdrop-filter: blur(14px);
	transform: translateY(-50%);
}

.maintain-panel small {
	color: var(--coral);
	font-size: 0.68rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.maintain-panel > strong {
	display: block;
	margin: 0.75rem 0 1.5rem;
	font-family: var(--display);
	font-size: clamp(1.5rem, 2.6vw, 2.6rem);
	font-stretch: 72%;
	font-weight: 520;
	letter-spacing: -0.05em;
	line-height: 0.95;
}

.maintain-panel ul {
	margin: 0;
	padding: 0;
	list-style: none;
}

.maintain-panel li {
	display: flex;
	align-items: center;
	gap: 0.65rem;
	padding: 0.6rem 0;
	border-top: 1px solid rgb(255 255 255 / 0.2);
	font-size: 0.72rem;
}

.maintain-panel li i {
	display: grid;
	width: 1.25rem;
	height: 1.25rem;
	place-items: center;
	border-radius: 50%;
	background: var(--coral);
	color: var(--ink);
	font-size: 0.72rem;
	font-style: normal;
}

@media (max-width: 74.99rem) {
	.phase-panel {
		grid-template-columns: minmax(18rem, 0.85fr) minmax(28rem, 1.15fr);
	}

	.phase-device {
		width: 56vw;
	}
}

@media (max-width: 61.99rem) {
	.process-intro {
		grid-template-columns: 1fr;
	}

	.process-scroll {
		height: 360vh;
	}

	.process-sticky {
		min-height: 42rem;
	}

	.phase-progress {
		top: 5.5rem;
	}

	.phase-panel {
		grid-template-columns: 0.82fr 1.18fr;
		gap: 1.5rem;
		padding-top: 8rem;
	}

	.phase-copy h3 {
		font-size: clamp(3rem, 7vw, 5rem);
	}

	.phase-device {
		width: 55vw;
	}
}

@media (max-width: 47.99rem) {
	.process-scroll {
		height: 380vh;
	}

	.process-sticky {
		min-height: 45rem;
	}

	.phase-progress {
		top: 5.25rem;
	}

	.phase-panel {
		grid-template-columns: 1fr;
		align-content: center;
		gap: 1.5rem;
		padding: 7.75rem 1rem 1.5rem;
	}

	.phase-kicker {
		margin-bottom: 0.7rem;
	}

	.phase-copy h3 {
		font-size: clamp(2.75rem, 13vw, 4.4rem);
	}

	.phase-copy > p {
		margin: 1rem 0;
		font-size: 0.92rem;
	}

	.phase-copy > ul {
		display: none;
	}

	.phase-device {
		width: 100%;
		border-width: 0.45rem;
		border-radius: 1.25rem;
		transform: none;
	}

	.device-top {
		height: 1.6rem;
	}

	.wire-body,
	.live-store,
	.maintain-window {
		height: min(54vw, 18rem);
		min-height: 14rem;
	}

	.wire-nav,
	.live-store__nav {
		height: 2.75rem;
	}

	.live-store__copy {
		bottom: 7%;
	}

	.live-store__copy strong {
		font-size: 2.3rem;
	}

	.maintain-panel {
		width: 58%;
		padding: 0.9rem;
		border-radius: 0.75rem;
	}

	.maintain-panel > strong {
		margin-bottom: 0.7rem;
		font-size: 1.15rem;
	}

	.maintain-panel li {
		padding: 0.35rem 0;
		font-size: 0.58rem;
	}
}

@media (prefers-reduced-motion: reduce) {
	.process-scroll {
		height: auto;
	}

	.process-sticky,
	.phase-panels,
	.phase-panel {
		position: relative;
		inset: auto;
		height: auto;
		min-height: 0;
	}

	.phase-progress {
		display: none;
	}

	.phase-panels {
		display: grid;
	}

	.phase-panel {
		min-height: 90vh;
		opacity: 1 !important;
		visibility: visible !important;
		transform: none !important;
	}
}
</style>

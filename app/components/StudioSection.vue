<template>
	<section id="studio" class="studio-section" aria-labelledby="studio-heading">
		<div class="studio-grid container">
			<figure class="studio-portrait" data-reveal>
				<img
					src="/images/chris-snoek.avif"
					alt="Portret van Chris Snoek"
					width="900"
					height="1200"
					loading="lazy"
				/>
				<figcaption>Chris Snoek · Designer & developer</figcaption>
			</figure>

			<div class="studio-copy" data-reveal>
				<p class="section-label">Studio</p>
				<h2 id="studio-heading">
					Klein genoeg voor korte lijnen. Sterk genoeg voor het hele traject.
				</h2>
				<p>
					Ik ben Chris Snoek — designer en developer met meer dan tien jaar ervaring.
					Je werkt rechtstreeks met de maker, van eerste richting tot livegang en groei.
				</p>

				<dl class="studio-proof" aria-label="Ervaring en resultaten">
					<div>
						<dt>Jaar ervaring</dt>
						<dd>10+</dd>
					</div>
					<div>
						<dt>Projecten opgeleverd</dt>
						<dd>25+</dd>
					</div>
					<div>
						<dt>Lighthouse als doel</dt>
						<dd>100</dd>
					</div>
				</dl>
			</div>
		</div>
	</section>
</template>

<style scoped>
.studio-section {
	padding: clamp(6rem, 12vw, 12rem) 0;
	background: var(--paper);
}

.studio-grid {
	display: grid;
	grid-template-columns: minmax(20rem, 0.82fr) minmax(0, 1.18fr);
	align-items: center;
	gap: clamp(3rem, 8vw, 9rem);
}

.studio-portrait {
	position: relative;
	margin: 0;
}

.studio-portrait::before {
	position: absolute;
	top: -4%;
	right: -6%;
	z-index: 0;
	width: 70%;
	height: 38%;
	border-radius: 50% 50% 0 50%;
	background: var(--blue);
	content: "";
}

.studio-portrait img {
	position: relative;
	z-index: 1;
	width: 100%;
	max-height: 44rem;
	object-fit: cover;
	object-position: center 30%;
	clip-path: ellipse(78% 62% at 41% 48%);
	filter: saturate(0.88) contrast(1.03);
}

.studio-portrait figcaption {
	position: absolute;
	right: 0;
	bottom: 0;
	z-index: 2;
	padding: 0.75rem 1rem;
	background: var(--coral);
	font-size: 0.72rem;
	font-weight: 600;
}

.studio-copy h2 {
	max-width: 15ch;
	margin: 0;
	font-family: var(--display);
	font-size: clamp(3.1rem, 6.3vw, 7rem);
	font-stretch: 68%;
	font-weight: 540;
	letter-spacing: -0.065em;
	line-height: 0.9;
}

.studio-copy > p:last-of-type {
	max-width: 41rem;
	margin: 2rem 0 0;
	color: var(--muted);
	font-size: clamp(1.05rem, 1.5vw, 1.25rem);
}

.studio-proof {
	display: grid;
	margin: clamp(2.5rem, 5vw, 5rem) 0 0;
	grid-template-columns: repeat(3, 1fr);
	border-top: 1px solid var(--line);
}

.studio-proof div {
	display: flex;
	padding: 1.5rem 1rem;
	flex-direction: column-reverse;
	border-right: 1px solid var(--line);
}

.studio-proof div:first-child {
	padding-left: 0;
}

.studio-proof div:last-child {
	border-right: 0;
}

.studio-proof dt {
	font-size: 0.75rem;
}

.studio-proof dd {
	margin: 0;
	color: var(--blue);
	font-family: var(--display);
	font-size: clamp(2.75rem, 5vw, 5.5rem);
	font-stretch: 68%;
	font-weight: 520;
	letter-spacing: -0.05em;
	line-height: 1;
}

@media (max-width: 61.99rem) {
	.studio-grid {
		gap: 3rem;
	}

	.studio-proof {
		grid-template-columns: 1fr;
	}

	.studio-proof div,
	.studio-proof div:first-child {
		padding: 1rem 0;
		border-right: 0;
		border-bottom: 1px solid var(--line);
	}
}

@media (max-width: 47.99rem) {
	.studio-grid {
		grid-template-columns: 1fr;
	}

	.studio-portrait {
		width: 92%;
	}

	.studio-portrait img {
		max-height: 31rem;
	}

	.studio-proof {
		grid-template-columns: repeat(3, 1fr);
	}

	.studio-proof div,
	.studio-proof div:first-child {
		padding: 1rem 0.4rem;
		border-right: 1px solid var(--line);
		border-bottom: 0;
	}

	.studio-proof div:last-child {
		border-right: 0;
	}

	.studio-proof dd {
		font-size: clamp(2.2rem, 11vw, 3.5rem);
	}
}
</style>

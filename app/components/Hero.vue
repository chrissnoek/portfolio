<template>
	<section class="hero" aria-labelledby="hero-title">
		<div class="hero-canvas container">
			<div class="hero-content">
				<h1 id="hero-title" class="hero-title display">
					<span class="hero-line"><span>Webshops die</span></span>
					<span class="hero-line"><span>voelen als</span></span>
					<span class="hero-line hero-line--last"><span>je merk<i>.</i></span></span>
				</h1>

				<p class="hero-copy">
					Ik ontwerp, bouw en onderhoud premium Shopify-websites met een verhaal dat
					blijft bewegen.
				</p>

				<div class="hero-actions">
					<a class="button button--primary" href="#werk">Bekijk het werk</a>
					<a class="button" href="https://cal.eu/chrissnoek/30min">Plan een kennismaking</a>
				</div>

				<p class="hero-availability">
					<span aria-hidden="true" />
					Shopify · Design · Development · Onderhoud
				</p>
			</div>

			<article class="shop-window" aria-label="Voorbeeld van een premium webshop">
				<div class="browser-bar" aria-hidden="true">
					<span /><span /><span />
					<div>studio-object.nl</div>
				</div>
				<div class="store-nav">
					<strong>STUDIO<br />OBJECT</strong>
					<span>Collectie</span>
					<span>Verhaal</span>
					<span>Winkelmand (0)</span>
				</div>
				<div class="store-scene">
					<img
						src="/images/shop-window-lamp.webp"
						alt="Sculpturale tafellamp met geplooide kap en donkere natuurstenen voet"
						width="1536"
						height="1024"
						fetchpriority="high"
					/>
					<div class="store-copy">
						<span>Object 04</span>
						<h2>Licht dat<br />ruimte maakt.</h2>
						<p>Gevouwen papier · natuursteen</p>
						<span class="store-action">Ontdek het object <ArrowIcon /></span>
					</div>
				</div>
				<div class="store-rail" aria-hidden="true">
					<span>01 / 04</span>
					<i />
					<span>Een winkelwereld in beweging</span>
				</div>
			</article>
		</div>

		<a class="next-chapter" href="#werk">
			<span>
				<small>Volgende</small>
				Werk dat merken laat groeien.
			</span>
			<i aria-hidden="true">↓</i>
		</a>
	</section>
</template>

<style scoped>
.hero {
	position: relative;
	min-height: 100svh;
	padding-top: 7.25rem;
	overflow: hidden;
}

.hero::after {
	position: absolute;
	right: -12vw;
	bottom: 4rem;
	width: 32vw;
	height: 16vw;
	border-radius: 100% 0 0;
	background: var(--blue);
	content: "";
	pointer-events: none;
}

.hero-canvas {
	position: relative;
	display: grid;
	min-height: calc(100svh - 13rem);
	grid-template-columns: minmax(0, 0.9fr) minmax(32rem, 1.1fr);
	align-items: center;
}

.hero-content {
	position: relative;
	z-index: 3;
	padding: clamp(1.75rem, 3.5vw, 3.5rem) 0 clamp(2rem, 4vw, 4rem);
}

.hero-title {
	position: relative;
	z-index: 2;
	width: min(8.5ch, 58vw);
	margin: 0;
	font-size: clamp(5rem, 9vw, 9rem);
	font-stretch: 68%;
	font-weight: 480;
}

.hero-line {
	display: block;
	overflow: hidden;
	padding-right: 0.08em;
}

.hero-line > span {
	display: block;
}

.hero-line--last i {
	color: var(--blue);
	font-style: normal;
}

.hero-copy {
	max-width: 31rem;
	margin: 1.75rem 0 0;
	font-size: clamp(1.05rem, 1.65vw, 1.35rem);
}

.hero-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 0.75rem;
	margin-top: 1.5rem;
}

.hero-availability {
	display: flex;
	align-items: center;
	gap: 0.7rem;
	margin: 1.25rem 0 0;
	color: var(--muted);
	font-size: 0.86rem;
}

.hero-availability span {
	width: 0.75rem;
	height: 0.75rem;
	border-radius: 50%;
	background: var(--blue);
	box-shadow: 0 0 0 0.35rem var(--ice);
}

.shop-window {
	position: absolute;
	top: clamp(1rem, 5vh, 4rem);
	right: var(--gutter);
	z-index: 1;
	width: min(60vw, 58rem);
	min-width: 42rem;
	overflow: hidden;
	border: 1px solid rgb(18 19 26 / 0.22);
	border-radius: 42% 1rem 1rem 34%;
	background: var(--paper-raised);
	box-shadow: var(--shadow);
	transform-origin: 70% 50%;
}

.browser-bar {
	display: flex;
	height: 3rem;
	align-items: center;
	gap: 0.45rem;
	padding: 0 1.1rem;
	border-bottom: 1px solid var(--line);
	background: var(--paper-raised);
}

.browser-bar > span {
	width: 0.55rem;
	height: 0.55rem;
	border-radius: 50%;
	background: var(--ink);
}

.browser-bar div {
	min-width: 13rem;
	margin: auto;
	padding: 0.3rem 1rem;
	border: 1px solid #d9d9d6;
	color: var(--muted);
	font-size: 0.7rem;
	text-align: center;
}

.store-nav {
	display: grid;
	height: 4.25rem;
	grid-template-columns: 1fr auto auto auto;
	align-items: center;
	gap: 1.4rem;
	padding: 0 1.6rem 0 clamp(8rem, 17vw, 13rem);
	font-size: 0.7rem;
}

.store-nav strong {
	font-family: Georgia, serif;
	font-size: 0.92rem;
	font-weight: 500;
	line-height: 0.85;
}

.store-scene {
	position: relative;
	height: clamp(28rem, 59vh, 39rem);
	overflow: hidden;
}

.store-scene img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: center;
}

.store-copy {
	position: absolute;
	top: 20%;
	left: 28%;
	width: 14rem;
}

.store-copy > span {
	font-size: 0.68rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.store-copy h2 {
	margin: 0.75rem 0;
	font-family: Georgia, serif;
	font-size: clamp(2.25rem, 3.4vw, 3.8rem);
	font-weight: 400;
	letter-spacing: -0.045em;
	line-height: 0.92;
}

.store-copy p {
	font-size: 0.76rem;
}

.store-action {
	display: inline-flex;
	min-height: 2.75rem;
	align-items: center;
	gap: 1.5rem;
	margin-top: 0.75rem;
	padding: 0 0.9rem;
	border: 1px solid var(--ink);
	background: var(--ink);
	color: white;
	font-size: 0.72rem;
}

.store-action svg {
	width: 1rem;
}

.store-rail {
	display: flex;
	height: 3.5rem;
	align-items: center;
	gap: 1rem;
	padding: 0 1.5rem 0 18%;
	background: var(--ice);
	font-size: 0.68rem;
}

.store-rail i {
	flex: 1;
	height: 1px;
	background: var(--ink);
}

.next-chapter {
	position: relative;
	z-index: 3;
	display: flex;
	min-height: 8.5rem;
	align-items: center;
	justify-content: space-between;
	padding: 1.5rem max(var(--gutter), calc((100vw - 96rem) / 2 + var(--gutter)));
	border-radius: var(--radius-stage) var(--radius-stage) 0 0;
	background: var(--ice);
	font-family: var(--display);
	font-size: clamp(1.8rem, 4vw, 4rem);
	font-stretch: 75%;
	letter-spacing: -0.05em;
}

.next-chapter span {
	display: grid;
}

.next-chapter small {
	margin-bottom: 0.3rem;
	color: var(--blue);
	font-family: var(--body);
	font-size: 0.68rem;
	font-weight: 600;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.next-chapter i {
	display: grid;
	width: 3.75rem;
	height: 3.75rem;
	place-items: center;
	border-radius: 50%;
	background: var(--blue);
	color: white;
	font-family: var(--body);
	font-size: 1.4rem;
	font-style: normal;
	transition: transform 180ms ease;
}

.next-chapter:hover i,
.next-chapter:focus-visible i {
	transform: translateY(0.3rem);
}

@media (max-width: 74.99rem) {
	.hero-canvas {
		grid-template-columns: 1fr 1fr;
	}

	.hero-title {
		font-size: clamp(4.5rem, 11vw, 8.5rem);
	}

	.shop-window {
		right: -11rem;
		width: 66vw;
	}
}

@media (max-width: 61.99rem) {
	.hero {
		padding-top: 5.25rem;
	}

	.hero::after {
		display: none;
	}

	.hero-canvas {
		display: block;
		min-height: 0;
	}

	.hero-content {
		padding: 3.25rem 0 2.5rem;
	}

	.hero-title {
		width: 8.5ch;
		font-size: clamp(4rem, 16vw, 7rem);
	}

	.shop-window {
		position: relative;
		top: auto;
		right: auto;
		width: calc(100% + var(--gutter));
		min-width: 0;
		margin-left: calc(var(--gutter) * -0.25);
		border-radius: 30% 0 0 1rem;
	}

	.store-scene {
		height: min(64vw, 31rem);
		min-height: 22rem;
	}

	.next-chapter {
		margin-top: 2rem;
	}
}

@media (max-width: 39.99rem) {
	.hero-content {
		padding-top: 2.25rem;
	}

	.hero-copy {
		margin-top: 1.5rem;
	}

	.hero-actions {
		align-items: stretch;
		flex-direction: column;
	}

	.store-nav {
		height: 3.5rem;
		grid-template-columns: 1fr auto;
		padding-left: 2.25rem;
	}

	.store-nav span:nth-of-type(-n + 2) {
		display: none;
	}

	.store-copy {
		top: 13%;
		left: 7%;
		width: 11rem;
	}

	.store-copy h2 {
		font-size: 2.35rem;
	}

	.store-copy p {
		display: none;
	}

	.store-scene img {
		object-position: 58% center;
	}

	.store-rail {
		padding-left: 2rem;
	}

	.next-chapter {
		min-height: 7rem;
		border-radius: 2rem 2rem 0 0;
		font-size: 1.8rem;
	}

	.next-chapter i {
		width: 3rem;
		height: 3rem;
	}
}
</style>

<script setup lang="ts">
const projects = [
	{
		title: "VI Travel",
		type: "Reisplatform",
		role: "Design",
		description:
			"Een nieuwe winkelervaring voor complete voetbalreizen, met inspiratie en boeken in één duidelijke flow.",
		image: "/images/projects/vi-travel.avif",
		alt: "VI Travel reisplatform getoond op een laptop",
		accent: "blue",
	},
	{
		title: "GP Travel",
		type: "F1-ticketplatform",
		role: "Design",
		description:
			"Een snelle, sportieve merkwereld waarin raceweekenden direct voelbaar én eenvoudig boekbaar worden.",
		image: "/images/projects/gp-travel.avif",
		alt: "GP Travel F1-ticketplatform getoond op een tablet",
		accent: "coral",
	},
	{
		title: "VoetbalreizenXL",
		type: "Boekingsplatform",
		role: "Design",
		description:
			"Een heldere interface die veel reisopties terugbrengt tot een overtuigende, rustige keuze-ervaring.",
		image: "/images/projects/voetbalreizenxl.avif",
		alt: "VoetbalreizenXL boekingsplatform getoond op een tablet",
		accent: "ice",
	},
] as const;

const activeIndex = ref(0);
type Project = (typeof projects)[number];
const activeProject = computed<Project>(
	() => projects[activeIndex.value] ?? projects[0]!,
);
</script>

<template>
	<section id="werk" class="work-section" aria-labelledby="work-heading">
		<div class="container">
			<div class="work-heading-row">
				<div data-reveal>
					<p class="section-label">Geselecteerd werk</p>
					<h2 id="work-heading" class="section-heading">
						Werk dat merken laat <em>bewegen.</em>
					</h2>
				</div>
				<p class="work-note" data-reveal>
					Van boekingsplatform tot merkervaring. Altijd op het snijvlak van ontwerp,
					techniek en een verhaal dat richting geeft.
				</p>
			</div>

			<div class="work-explorer">
				<div class="project-list" aria-label="Selecteer een project" data-reveal>
					<button
						v-for="(project, index) in projects"
						:key="project.title"
						type="button"
						class="project-tab"
						:class="{ 'project-tab--active': activeIndex === index }"
						:aria-pressed="activeIndex === index"
						aria-controls="active-project"
						@click="activeIndex = index"
						@focus="activeIndex = index"
					>
						<span class="project-number">0{{ index + 1 }}</span>
						<span class="project-name">
							<strong>{{ project.title }}</strong>
							<small>{{ project.type }}</small>
						</span>
						<span class="project-role">{{ project.role }}</span>
						<ArrowIcon />
					</button>
				</div>

				<div
					id="active-project"
					class="project-stage"
					:class="`project-stage--${activeProject.accent}`"
					aria-live="polite"
					data-reveal
				>
					<Transition name="project-swap" mode="out-in">
						<figure :key="activeProject.title">
							<div class="project-meta">
								<span>{{ activeProject.title }}</span>
								<span>{{ activeProject.type }} · {{ activeProject.role }}</span>
							</div>
							<img
								:src="activeProject.image"
								:alt="activeProject.alt"
								width="1280"
								height="960"
								loading="lazy"
							/>
							<figcaption>
								{{ activeProject.description }}
							</figcaption>
						</figure>
					</Transition>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.work-section {
	padding: clamp(5rem, 11vw, 11rem) 0 clamp(6rem, 12vw, 12rem);
	background: var(--paper);
}

.work-heading-row {
	display: grid;
	grid-template-columns: minmax(0, 1.3fr) minmax(16rem, 0.7fr);
	align-items: end;
	gap: 3rem;
}

.work-note {
	max-width: 27rem;
	margin: 0 0 1rem auto;
	font-size: clamp(1.05rem, 1.7vw, 1.35rem);
}

.work-explorer {
	display: grid;
	min-width: 0;
	margin-top: clamp(3.5rem, 7vw, 7rem);
	grid-template-columns: minmax(20rem, 0.75fr) minmax(0, 1.55fr);
	align-items: center;
}

.project-list {
	position: relative;
	z-index: 2;
	min-width: 0;
	border-top: 1px solid var(--ink);
}

.project-tab {
	position: relative;
	display: grid;
	width: 100%;
	min-height: 9rem;
	grid-template-columns: 2rem minmax(0, 1fr) auto 1.5rem;
	align-items: center;
	gap: 1rem;
	padding: 1.2rem 1.25rem;
	border: 0;
	border-bottom: 1px solid var(--line);
	background: transparent;
	text-align: left;
	cursor: pointer;
	transition: color 250ms ease, background 250ms ease;
}

.project-tab:hover,
.project-tab:focus-visible,
.project-tab--active {
	background: var(--ink);
	color: white;
}

.project-number,
.project-role {
	font-size: 0.7rem;
	letter-spacing: 0.08em;
	text-transform: uppercase;
}

.project-name {
	display: grid;
}

.project-name strong {
	font-family: var(--display);
	font-size: clamp(1.65rem, 2.7vw, 2.6rem);
	font-stretch: 72%;
	font-weight: 520;
	letter-spacing: -0.05em;
	line-height: 0.95;
}

.project-name small {
	margin-top: 0.4rem;
	font-size: 0.9rem;
}

.project-tab svg {
	width: 1.4rem;
	transition: transform 200ms ease;
}

.project-tab:hover svg,
.project-tab:focus-visible svg,
.project-tab--active svg {
	transform: translate(0.2rem, -0.2rem);
}

.project-stage {
	position: relative;
	min-width: 0;
	min-height: 44rem;
	margin-left: -1px;
	overflow: hidden;
	background: var(--blue);
	transition: background 300ms ease;
}

.project-stage--coral {
	background: var(--coral);
}

.project-stage--ice {
	background: var(--ice);
}

.project-stage figure {
	display: flex;
	min-width: 0;
	min-height: 44rem;
	margin: 0;
	flex-direction: column;
	justify-content: center;
	padding: clamp(2rem, 5vw, 5.5rem);
}

.project-meta {
	display: flex;
	justify-content: space-between;
	gap: 1rem;
	font-size: 0.7rem;
	font-weight: 500;
	letter-spacing: 0.08em;
	text-transform: uppercase;
}

.project-stage img {
	width: 100%;
	margin: auto;
	filter: drop-shadow(0 2rem 2rem rgb(18 19 26 / 0.25));
	transform: rotate(-1.5deg) scale(1.04);
}

.project-stage figcaption {
	max-width: 34rem;
	margin-left: auto;
	font-size: 0.95rem;
	font-weight: 500;
}

.project-stage--blue {
	color: white;
}

.project-swap-enter-active,
.project-swap-leave-active {
	transition: opacity 220ms ease, transform 300ms ease;
}

.project-swap-enter-from {
	opacity: 0;
	transform: translateY(1.5rem);
}

.project-swap-leave-to {
	opacity: 0;
	transform: translateY(-1rem);
}

@media (max-width: 61.99rem) {
	.work-heading-row {
		grid-template-columns: 1fr;
	}

	.work-note {
		margin-left: 0;
	}

	.work-explorer {
		grid-template-columns: minmax(16rem, 0.85fr) minmax(0, 1.15fr);
	}

	.project-tab {
		min-height: 7.5rem;
		grid-template-columns: 1.5rem 1fr 1.25rem;
	}

	.project-role {
		display: none;
	}

	.project-stage,
	.project-stage figure {
		min-height: 34rem;
	}
}

@media (max-width: 47.99rem) {
	.work-explorer {
		grid-template-columns: 1fr;
	}

	.project-list {
		order: 2;
	}

	.project-stage {
		order: 1;
		min-height: 26rem;
	}

	.project-stage figure {
		min-height: 26rem;
		padding: 1.5rem;
	}

	.project-stage figcaption {
		font-size: 0.88rem;
	}

	.project-tab {
		min-height: 6.5rem;
	}
}

@media (prefers-reduced-motion: reduce) {
	.project-swap-enter-active,
	.project-swap-leave-active {
		transition: none;
	}
}
</style>

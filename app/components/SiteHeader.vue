<script setup lang="ts">
const dialog = ref<HTMLDialogElement>();
const menuButton = ref<HTMLButtonElement>();
const isMenuOpen = ref(false);

function openMenu() {
	dialog.value?.showModal();
	isMenuOpen.value = true;
}

function closeMenu() {
	dialog.value?.close();
	isMenuOpen.value = false;
	menuButton.value?.focus();
}

function onDialogClose() {
	isMenuOpen.value = false;
	menuButton.value?.focus();
}

function onBackdropClick(event: MouseEvent) {
	if (event.target === dialog.value) closeMenu();
}
</script>

<template>
	<header class="site-header">
		<nav class="header-shell" aria-label="Hoofdnavigatie">
			<a class="wordmark" href="#main" aria-current="page" aria-label="Chris Online, naar boven">
				<span>CHRIS</span><i aria-hidden="true" /><span>ONLINE</span>
			</a>

			<div class="desktop-links">
				<a href="#werk">Werk</a>
				<a href="#werkwijze">Werkwijze</a>
				<a href="#studio">Studio</a>
			</div>

			<a class="header-cta" href="#contact">
				<span>Start een project</span>
				<ArrowIcon />
			</a>

			<button
				ref="menuButton"
				class="menu-toggle"
				type="button"
				aria-controls="mobile-navigation"
				:aria-expanded="isMenuOpen"
				@click="openMenu"
			>
				Menu
				<span aria-hidden="true">+</span>
			</button>
		</nav>

		<dialog
			id="mobile-navigation"
			ref="dialog"
			class="mobile-dialog"
			aria-label="Mobiele navigatie"
			@click="onBackdropClick"
			@keydown.esc.prevent.stop="closeMenu"
			@close="onDialogClose"
		>
			<div class="mobile-dialog__inner">
				<div class="mobile-dialog__top">
					<span class="wordmark wordmark--dialog" aria-hidden="true">
						<span>CHRIS</span><i /><span>ONLINE</span>
					</span>
					<button type="button" class="menu-close" aria-label="Sluit menu" @click="closeMenu">
						Sluiten <span aria-hidden="true">×</span>
					</button>
				</div>

				<nav class="mobile-routes" aria-label="Navigatiemenu">
					<a href="#werk" @click="closeMenu"><small>01</small> Werk</a>
					<a href="#werkwijze" @click="closeMenu"><small>02</small> Werkwijze</a>
					<a href="#studio" @click="closeMenu"><small>03</small> Studio</a>
				</nav>

				<div class="mobile-dialog__footer">
					<a class="button button--coral" href="#contact" @click="closeMenu">Start een project</a>
					<a href="mailto:info@chrisonline.nl">info@chrisonline.nl</a>
				</div>
			</div>
		</dialog>
	</header>
</template>

<style scoped>
.site-header {
	position: fixed;
	top: 0;
	left: 0;
	z-index: 100;
	width: 100%;
	padding: 1rem var(--gutter) 0;
	pointer-events: none;
}

.header-shell {
	display: grid;
	width: min(100%, 96rem);
	min-height: 4.5rem;
	margin: 0 auto;
	grid-template-columns: minmax(13rem, 1fr) auto minmax(13rem, 1fr);
	align-items: stretch;
	border: 1px solid rgb(18 19 26 / 0.2);
	background: rgb(247 247 242 / 0.92);
	backdrop-filter: blur(18px);
	pointer-events: auto;
}

.wordmark {
	display: flex;
	min-width: max-content;
	align-items: center;
	gap: 0.32rem;
	padding: 0 1.25rem;
	font-family: var(--display);
	font-size: clamp(1.1rem, 1.8vw, 1.65rem);
	font-stretch: 64%;
	font-weight: 560;
	letter-spacing: -0.055em;
}

.wordmark i {
	display: inline-block;
	width: 1.8rem;
	height: 0.2rem;
	background: var(--blue);
	transition: width 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.wordmark:hover i,
.wordmark:focus-visible i {
	width: 3rem;
}

.desktop-links {
	display: flex;
	align-items: stretch;
}

.desktop-links a {
	position: relative;
	display: flex;
	min-width: 7.5rem;
	align-items: center;
	justify-content: center;
	font-size: 0.92rem;
	font-weight: 500;
}

.desktop-links a::after {
	position: absolute;
	right: 1rem;
	bottom: -1px;
	left: 1rem;
	height: 3px;
	background: var(--blue);
	content: "";
	transform: scaleX(0);
	transform-origin: right;
	transition: transform 200ms ease;
}

.desktop-links a:hover::after,
.desktop-links a:focus-visible::after {
	transform: scaleX(1);
	transform-origin: left;
}

.header-cta {
	display: flex;
	min-width: 13rem;
	align-items: center;
	justify-content: space-between;
	justify-self: end;
	padding: 0 1.25rem;
	background: var(--blue);
	color: white;
	font-size: 0.95rem;
	font-weight: 500;
	white-space: nowrap;
	transition: background 180ms ease;
}

.header-cta:hover,
.header-cta:focus-visible {
	background: var(--blue-deep);
}

.header-cta svg {
	width: 1.25rem;
}

.menu-toggle {
	display: none;
}

.mobile-dialog {
	width: 100%;
	max-width: none;
	height: 100dvh;
	max-height: none;
	margin: 0;
	padding: 0;
	border: 0;
	background: transparent;
	pointer-events: auto;
}

.mobile-dialog::backdrop {
	background: rgb(18 19 26 / 0.42);
}

.mobile-dialog__inner {
	display: flex;
	min-height: 100%;
	flex-direction: column;
	padding: max(1.25rem, env(safe-area-inset-top)) 1.25rem max(1.25rem, env(safe-area-inset-bottom));
	background: var(--blue);
	color: white;
}

.mobile-dialog__top {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.wordmark--dialog {
	padding: 0;
}

.wordmark--dialog i {
	background: var(--coral);
}

.menu-close {
	display: flex;
	min-height: 2.75rem;
	align-items: center;
	gap: 0.55rem;
	padding: 0 0.25rem;
	border: 0;
	background: transparent;
}

.menu-close span {
	font-size: 1.75rem;
}

.mobile-routes {
	display: grid;
	margin: auto 0;
}

.mobile-routes a {
	display: flex;
	min-height: 5.6rem;
	align-items: baseline;
	gap: 1rem;
	border-bottom: 1px solid rgb(255 255 255 / 0.35);
	font-family: var(--display);
	font-size: clamp(2.7rem, 14vw, 5rem);
	font-stretch: 72%;
	font-weight: 500;
	letter-spacing: -0.06em;
}

.mobile-routes small {
	font-family: var(--body);
	font-size: 0.7rem;
	letter-spacing: 0.08em;
}

.mobile-dialog__footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1rem;
	font-size: 0.9rem;
}

.mobile-dialog__footer > a {
	display: inline-flex;
	min-height: 2.75rem;
	align-items: center;
}

@media (max-width: 61.99rem) {
	.site-header {
		padding: 0.75rem;
	}

	.header-shell {
		min-height: 3.8rem;
		grid-template-columns: 1fr auto;
	}

	.desktop-links,
	.header-cta {
		display: none;
	}

	.wordmark {
		padding-inline: 1rem;
		font-size: 1.2rem;
	}

	.menu-toggle {
		display: flex;
		min-width: 6.5rem;
		align-items: center;
		justify-content: space-between;
		padding: 0 1rem;
		border: 0;
		border-left: 1px solid rgb(18 19 26 / 0.2);
		background: transparent;
		font-weight: 500;
	}

	.menu-toggle span {
		font-size: 1.5rem;
	}
}

@media (max-width: 29.99rem) {
	.mobile-dialog__footer {
		align-items: stretch;
		flex-direction: column;
	}
}
</style>

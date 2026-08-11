<template>
	<footer class="site-footer">
		<div class="footer-inner container">
			<a class="footer-wordmark" href="#main" aria-label="Chris Online, naar boven">CHRIS—ONLINE</a>
			<a href="mailto:info@chrisonline.nl">info@chrisonline.nl</a>
			<div class="footer-links">
				<a href="https://www.linkedin.com/in/chrissnoek">LinkedIn</a>
			</div>
			<p>© {{ new Date().getFullYear() }} Chris Snoek</p>
		</div>
	</footer>
</template>

<style scoped>
.site-footer {
	background: var(--paper);
}

.footer-inner {
	display: grid;
	min-height: 6rem;
	grid-template-columns: 1fr auto auto auto;
	align-items: center;
	gap: clamp(1rem, 4vw, 4rem);
	font-size: 0.82rem;
}

.footer-wordmark {
	font-family: var(--display);
	font-size: 1.15rem;
	font-stretch: 65%;
	font-weight: 580;
	letter-spacing: 0.12em;
}

.footer-inner a {
	display: inline-flex;
	min-height: 2.75rem;
	align-items: center;
}

.footer-links {
	display: flex;
	gap: 1.5rem;
}

.footer-inner a:not(.footer-wordmark) {
	text-decoration: underline;
	text-decoration-thickness: 1px;
	text-underline-offset: 0.25rem;
}

.footer-inner p {
	margin: 0;
	color: var(--muted);
}

@media (max-width: 47.99rem) {
	.footer-inner {
		padding-top: 2rem;
		padding-bottom: 2rem;
		grid-template-columns: 1fr auto;
	}

	.footer-inner > a:nth-child(2) {
		grid-column: 1 / -1;
		grid-row: 2;
	}
}
</style>

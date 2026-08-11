<script setup lang="ts">
useSeoMeta({
	title: "Premium Shopify-websites | Chris Online",
	description:
		"Chris Snoek ontwerpt, bouwt en onderhoudt premium Shopify-websites met een sterk merkverhaal, next-level UX en levende frontends.",
	ogTitle: "Shopify-websites die voelen als je merk — Chris Online",
	ogDescription:
		"Design, development en onderhoud voor premium Shopify-websites die verhalen vertellen en blijven bewegen.",
	ogType: "website",
	ogLocale: "nl_NL",
});

useStoryMotion();
</script>

<template>
	<UApp>
		<a class="skip-link" href="#main">Direct naar de inhoud</a>
		<SiteHeader />
		<main id="main">
			<Hero />
			<WorkShowcase />
			<ProcessStory />
			<StudioSection />
			<ServiceRegister />
			<ContactStage />
		</main>
		<SiteFooter />
	</UApp>
</template>

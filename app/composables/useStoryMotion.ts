export function useStoryMotion() {
	if (import.meta.server) return;

	let cleanup: (() => void) | undefined;

	onMounted(async () => {
		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		if (reducedMotion) return;

		const [{ gsap }, { ScrollTrigger }] = await Promise.all([
			import("gsap"),
			import("gsap/ScrollTrigger"),
		]);

		gsap.registerPlugin(ScrollTrigger);
		const context = gsap.context(() => {
			gsap.from(".hero-line > span", {
				yPercent: 115,
				duration: 0.82,
				stagger: 0.07,
				ease: "power4.out",
				delay: 0.06,
			});

			gsap.from(".hero-copy, .hero-actions, .hero-availability", {
				y: 30,
				opacity: 0,
				duration: 0.75,
				stagger: 0.08,
				ease: "power3.out",
				delay: 0.7,
			});

			gsap.from(".shop-window", {
				xPercent: 14,
				scale: 0.92,
				opacity: 0,
				duration: 1.2,
				ease: "power4.out",
				delay: 0.3,
			});

			gsap.to(".shop-window", {
				yPercent: 12,
				rotate: -1.5,
				ease: "none",
				scrollTrigger: {
					trigger: ".hero",
					start: "top top",
					end: "bottom top",
					scrub: 0.8,
				},
			});

			document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
				gsap.from(item, {
					y: 64,
					opacity: 0,
					duration: 0.85,
					ease: "power3.out",
					scrollTrigger: {
					trigger: item,
					start: "top 88%",
					once: true,
				},
			});
			});

			const processPanels = gsap.utils.toArray<HTMLElement>(".phase-panel");
			if (processPanels.length > 1) {
				gsap.set(processPanels.slice(1), { opacity: 0, yPercent: 8 });
				const processTimeline = gsap.timeline({
					scrollTrigger: {
						trigger: ".process-scroll",
						start: "top top",
						end: "bottom bottom",
						scrub: 0.8,
					},
				});

				processPanels.slice(1).forEach((panel, index) => {
					const previous = processPanels[index];
					if (!previous) return;
					processTimeline
						.to(previous, {
							opacity: 0,
							yPercent: -7,
							duration: 0.45,
							ease: "power2.inOut",
						})
						.fromTo(
							panel,
							{ opacity: 0, yPercent: 8 },
							{
								opacity: 1,
								yPercent: 0,
								duration: 0.45,
								ease: "power2.inOut",
							},
							"<",
						)
						.from(
							panel.querySelector(".phase-device"),
							{ scale: 0.94, rotate: index % 2 ? -1.5 : 1.5, duration: 0.5 },
							"<",
						);
				});

				gsap.fromTo(
					".phase-progress__fill",
					{ scaleX: 0 },
					{
						scaleX: 1,
						ease: "none",
						scrollTrigger: {
							trigger: ".process-scroll",
							start: "top top",
							end: "bottom bottom",
							scrub: true,
						},
					},
				);
			}
		});

		cleanup = () => {
			context.revert();
			ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
		};
	});

	onUnmounted(() => cleanup?.());
}

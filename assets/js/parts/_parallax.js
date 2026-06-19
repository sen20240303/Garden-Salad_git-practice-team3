// =======================================
// parallax（画像固定・画像内パララックス）
// =======================================
gsap.registerPlugin(ScrollTrigger);

const parallaxSection = document.querySelector(".js-parallax");

if (parallaxSection) {
  const parallaxImg = parallaxSection.querySelector(".p-parallax__img");

  gsap.fromTo(
    parallaxImg,
    { yPercent: -15 },
    {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: parallaxSection,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    },
  );
}

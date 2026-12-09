<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import Arrow from "./Arrow.svelte";

  let { photo, sticker } = $props();
  const t = useT("Clubs");
  const C = "/hcsite/clubs";
  let sectionEl = $state();
  let placed = $state(null);

  $effect(() => {
    if (!sectionEl || placed === true) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    placed = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          placed = true;
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(sectionEl);
    return () => io.disconnect();
  });
</script>

<section class="clubs-perks" aria-labelledby="perks-title" bind:this={sectionEl} data-placed={placed ?? undefined}>
  <div class="clubs-perks-bg-layer" aria-hidden="true">
    <div class="clubs-perks-dots"></div>
    <div class="clubs-perks-glow"></div>
  </div>
  <div class="clubs-perks-photo clubs-perks-photo-one fill" aria-hidden="true"><img src={photo} alt="" /></div>
  <div class="clubs-perks-sticker clubs-perks-sticker-one fill" aria-hidden="true"><img src={sticker} alt="" /></div>

  <div class="clubs-perks-heading">
    <p class="clubs-eyebrow">{t("perksEyebrow")}</p>
    <h2 id="perks-title">{t("perksTitle1")}<br />{t("perksTitle2")}</h2>
    <p>{t("perksBody")}</p>
  </div>

  <div class="clubs-perks-grid">
    <article class="clubs-perk clubs-perk-yellow">
      <div class="clubs-perk-sticker clubs-perk-sticker-sledding fill" aria-hidden="true"><img src="{C}/sledding.avif" alt="" /></div>
      <div class="clubs-perk-sticker clubs-perk-sticker-apple fill" aria-hidden="true"><img src="{C}/randomAppleCuzWhyNot.webp" alt="" /></div>
      <img src="{C}/start.svg" alt="Start" class="clubs-perk-icon" width="48" height="48" />
      <h3>{t("starterTitle")}</h3>
      <p>{t("starterBody")}</p>
      <a href={href("https://startgrant.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-joining-card-cta cta-btn"
        >{t("starterCta")} <Arrow /></a
      >
    </article>

    <article class="clubs-perk clubs-perk-purple">
      <div class="clubs-perk-sticker clubs-perk-sticker-heidi fill" aria-hidden="true"><img src="{C}/heidi.avif" alt="" /></div>
      <div class="clubs-perk-sticker clubs-perk-sticker-pcb fill" aria-hidden="true"><img src="{C}/pcb.avif" alt="" /></div>
      <span class="clubs-perk-icon">
        <svg
          fill-rule="evenodd"
          clip-rule="evenodd"
          stroke-linejoin="round"
          stroke-miterlimit="1.414"
          xmlns="http://www.w3.org/2000/svg"
          aria-label={t("shopIconLabel")}
          viewBox="0 0 32 32"
          preserveAspectRatio="xMidYMid meet"
          fill="currentColor"
          width="70"
          height="70"
        >
          <path d="M16,7c-0.552,0 -1,0.448 -1,1l0,2.019l2,-0.004l0,-2.015c0,-0.552 -0.448,-1 -1,-1Z" />
          <path d="M17,24l0,-2.015l-2,0l0,2.015c0,0.552 0.448,1 1,1c0.552,0 1,-0.448 1,-1Z" />
          <path
            d="M21.909,12.004c0.107,0.542 -0.358,0.995 -0.91,0.995c-0.552,0.001 -0.942,-0.492 -1.25,-0.95c-0.402,-0.598 -0.499,-1.049 -3.749,-1.049c-3.25,0 -4,0 -4,2c0,2 0.606,2 4,2c5.143,0 6,0.8 6,4c0,2.95 -1.275,3.86 -5,3.985c-0.631,0.021 -1.369,0.021 -2,0c-2.872,-0.096 -4.559,-0.785 -4.924,-2.988c-0.091,-0.545 0.372,-0.997 0.924,-0.997c0.552,0 0.925,0.463 1.075,0.995c0.208,0.736 0.99,1.005 3.925,1.005c4,0 4,-0.5 4,-1.998l0,-0.004c0,-1.498 0,-1.998 -4,-1.998c-5.143,0 -6,-1 -6,-4c0,-2.766 1.275,-3.832 5,-3.981c0.631,-0.026 1.369,-0.025 2,-0.004c3.006,0 4.537,1.096 4.909,2.989Z"
          />
        </svg>
      </span>
      <h3>{t("shopTitle")}</h3>
      <p>{t("shopBody")}</p>
      <a href={href("https://clubs.hackclub.com/shop")} target="_blank" rel="noreferrer" class="clubs-joining-card-cta cta-btn"
        >{t("shopCta")} <Arrow /></a
      >
    </article>

    <article class="clubs-perk clubs-perk-blue">
      <div class="clubs-perk-sticker clubs-perk-sticker-cascade fill" aria-hidden="true"><img src="{C}/cascade.avif" alt="" /></div>
      <img src="{C}/spaces.avif" alt="Spaces" class="clubs-perk-icon" width="48" height="48" />
      <h3>Spaces</h3>
      <p>{t("spacesBody")}</p>
      <a href={href("https://spaces.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-joining-card-cta cta-btn"
        >{t("spacesCta")} <Arrow /></a
      >
    </article>
  </div>

  <div class="clubs-perks-footer">
    <a href={href("https://toolbox.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-text-link cta-btn"
      >{t("allPerksCta")} <Arrow /></a
    >
  </div>

  <img src="{C}/creature1.avif" alt="Canva" class="layover-creature1" />

  <div class="wave-container" style="position: absolute; bottom: -2px; left: 0; right: 0; line-height: 0; z-index: 4; pointer-events: none">
    <svg viewBox="0 0 1920 22" preserveAspectRatio="none" style="width: 100%; height: 22px; display: block; margin-bottom: -8px">
      <path
        d="M0,18 C40,18 40,2 80,2 C120,2 120,18 160,18 C200,18 200,2 240,2 C280,2 280,18 320,18 C360,18 360,2 400,2 C440,2 440,18 480,18 C520,18 520,2 560,2 C600,2 600,18 640,18 C680,18 680,2 720,2 C760,2 760,18 800,18 C840,18 840,2 880,2 C920,2 920,18 960,18 C1000,18 1000,2 1040,2 C1080,2 1080,18 1120,18 C1160,18 1160,2 1200,2 C1240,2 1240,18 1280,18 C1320,18 1320,2 1360,2 C1400,2 1400,18 1440,18 C1480,18 1480,2 1520,2 C1560,2 1560,18 1600,18 C1640,18 1640,2 1680,2 C1720,2 1720,18 1760,18 C1800,18 1800,2 1840,2 C1880,2 1880,18 1920,18"
        fill="none"
        class="clubs-perks-wave-stroke"
        stroke-width="2.5"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <svg viewBox="0 0 1920 40" preserveAspectRatio="none" style="width: 100%; height: 40px; display: block">
      <path
        d="M0,40 L0,27 C40,27 40,8 80,8 C120,8 120,27 160,27 C200,27 200,8 240,8 C280,8 280,27 320,27 C360,27 360,8 400,8 C440,8 440,27 480,27 C520,27 520,8 560,8 C600,8 600,27 640,27 C680,27 680,8 720,8 C760,8 760,27 800,27 C840,27 840,8 880,8 C920,8 920,27 960,27 C1000,27 1000,8 1040,8 C1080,8 1080,27 1120,27 C1160,27 1160,8 1200,8 C1240,8 1240,27 1280,27 C1320,27 1320,8 1360,8 C1400,8 1400,27 1440,27 C1480,27 1480,8 1520,8 C1560,8 1560,27 1600,27 C1640,27 1640,8 1680,8 C1720,8 1720,27 1760,27 C1800,27 1800,8 1840,8 C1880,8 1880,27 1920,27 L1920,40 Z"
        class="clubs-perks-wave-fill"
      />
    </svg>
  </div>
</section>

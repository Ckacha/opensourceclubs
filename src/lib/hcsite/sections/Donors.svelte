<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import BtnArrow from "../components/BtnArrow.svelte";
  import Wave from "../components/Wave.svelte";

  const t = useT("Home");

  const donors = [
    { src: "/hcsite/cdn/donorGithub.webp", width: 147, height: 147, invert: true },
    { src: "/hcsite/cdn/amd.webp", width: 821, height: 197, invert: true },
    { src: "/hcsite/cdn/donorMIT.webp", width: 125, height: 159, invert: true },
    { src: "/hcsite/cdn/donorLogoMasked.webp", width: 143, height: 143 },
    { src: "/hcsite/cdn/donorLogo4.webp", width: 248, height: 161 },
  ];
  const names = [t("donorsMusk"), t("donorsDell"), t("donorsAMD"), t("donorsShopify"), t("donorsGithub")];
</script>

<section class="section-padded donors">
  <div class="red-fade"></div>
  <Wave position="bottom" color="var(--surface)" />

  <h2 class="headline">{t("donorsTitle")}</h2>
  <p class="free">{t("donorsFree")}</p>

  <div class="logos">
    {#each donors as d}
      <div
        class="logo"
        style="aspect-ratio: {d.width} / {d.height}; width: clamp(28px, 7vw, {Math.min(d.width * 0.9, 240)}px)"
      >
        <img src={d.src} alt="Donor logo" width={d.width} height={d.height} class:invert={d.invert} />
      </div>
    {/each}
  </div>

  <div class="names">
    {#each names as name}
      <div class="name"><span>{name}</span></div>
    {/each}
  </div>

  <div class="copy">
    <p class="open-line">
      {t("donorsOpen")}
      <a href={href("https://hcb.hackclub.com/hq")} target="_blank" rel="noopener noreferrer">{t("donorsSeeSpend")}</a>
    </p>
    <p style="margin: 0.75em 0 0">
      {t("donorsBelieve")}
      <a href={href("/philanthropy")}>{t("donorsSupport")}</a>
    </p>
  </div>

  <a href={href("/philanthropy")} class="cta-btn dark-btn pill-btn">{t("donorsCta")}<BtnArrow wrap={false} /></a>
</section>

<style>
  .donors {
    position: relative;
    background: var(--background);
    padding: 80px clamp(24px, 14.29%, 220px) 160px;
    text-align: center;
  }
  .red-fade {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 30%;
    background: linear-gradient(0deg, rgba(236, 55, 80, 0.4) 0%, rgba(236, 55, 80, 0.04) 75%, transparent 100%);
    pointer-events: none;
    z-index: 0;
  }
  .headline {
    font-family: var(--font-zarathustra);
    font-size: clamp(26px, 2.4vw, 40px);
    font-weight: normal;
    line-height: 1;
    color: var(--foreground);
    margin: 48px auto 32px;
    max-width: 1200px;
    text-align: center;
  }
  .free {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    margin: 0 auto 40px;
    max-width: 560px;
    line-height: 1.2;
  }
  .logos {
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    gap: clamp(10px, 3.5vw, 52px);
    max-width: 1080px;
    width: 100%;
    margin: 0 auto 24px;
    padding: 8px 0;
  }
  .logo {
    min-width: 0;
    flex-shrink: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .logo img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
  :global(.hcsite.dark) .logo img.invert {
    filter: invert(1);
  }
  .names {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 12px;
    margin: 0 auto 48px;
    max-width: 980px;
  }
  .name {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--surface-hover);
    border-radius: 9999px;
    min-height: 40px;
    padding: 0 20px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .name span {
    font-family: var(--font-phantom);
    font-size: 16px;
    color: var(--foreground);
  }
  .copy {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    margin: 0 auto 36px;
    max-width: 900px;
    line-height: 1.2;
    text-align: center;
  }
  .copy p {
    margin: 0;
  }
  .copy a {
    color: var(--red-text);
    text-decoration: underline;
  }
  .open-line {
    white-space: nowrap;
  }
  @media (max-width: 1000px) {
    .open-line {
      white-space: normal;
    }
  }
  .pill-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    line-height: 1;
    background: var(--foreground);
    color: var(--background);
    border-radius: 41px;
    height: 48px;
    padding: 0 32px;
    font-family: var(--font-phantom);
    font-size: 20px;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    position: relative;
    z-index: 1;
    margin-bottom: 80px;
  }
  @media (max-width: 900px) {
    .headline {
      font-size: clamp(26px, 3.2vw, 44px);
      white-space: normal;
      padding: 0 24px;
    }
  }
</style>

<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import EmailSignup from "../components/EmailSignup.svelte";
  import YouTubeEmbed from "../components/YouTubeEmbed.svelte";

  const t = useT("Home");
  const tc = useT("Common");
  const base = Array.from({ length: 17 }, (_, i) => `/hcsite/assets/backImg${i + 1}.webp`);
  const backImgs = [...base, ...base, ...base];
</script>

<section class="video">
  <div class="fade-top"></div>

  <div class="grid">
    <img src="/hcsite/cdn/bigCollage.webp" alt="" width="1920" height="1280" decoding="async" fetchpriority="high" class="collage" />
    {#each backImgs as src}
      <img {src} alt="" width="320" height="220" loading="lazy" decoding="async" />
    {/each}
  </div>

  <div class="content">
    <div class="card">
      <h2>
        {t("videoTitle")}<span class="video-headline-break" style="display: inline">{" "}</span><span class="accent"
          >{t("videoTitleAccent")}</span
        >
      </h2>

      <div class="player">
        <YouTubeEmbed id="YQOjl_NyeZc" title={t("videoAria")} />
      </div>

      <div class="signup"><EmailSignup variant="video" /></div>

      <p class="terms">
        {tc("termsAgree")}
        <a href={href("/privacy-and-terms")} class="terms-link">{tc("terms")}</a>
      </p>
    </div>
  </div>

  <div class="fade-bottom"></div>
</section>

<style>
  .video {
    position: relative;
    overflow: hidden;
    padding: 0;
  }
  .fade-top {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 180px;
    background: linear-gradient(180deg, var(--background) 0%, transparent 100%);
    z-index: 3;
    pointer-events: none;
  }
  .fade-bottom {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 280px;
    background: linear-gradient(0deg, var(--background) 40%, transparent 100%);
    z-index: 3;
    pointer-events: none;
  }
  .grid {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    grid-template-rows: 380px repeat(4, auto);
    gap: 0;
    z-index: 0;
  }
  .grid img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .grid .collage {
    grid-column: 1 / -1;
  }
  .content {
    position: relative;
    z-index: 4;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: clamp(160px, 20vw, 320px) 24px;
  }
  .card {
    background: var(--background);
    border-radius: 24px;
    padding: clamp(32px, 5vw, 60px) clamp(24px, 5vw, 60px);
    width: min(640px, calc(100vw - 48px));
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  h2 {
    font-family: var(--font-zarathustra);
    font-weight: normal;
    font-size: 40px;
    line-height: 1.05;
    color: var(--foreground);
    margin: 0 auto 32px;
    max-width: 640px;
  }
  .accent {
    background: linear-gradient(90deg, #ec3750 0%, #ff8c37 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .player {
    width: min(520px, calc(100vw - 96px));
    border-radius: 12px;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    background: rgba(0, 0, 0, 0.3);
    margin-bottom: 32px;
  }
  .signup {
    margin-bottom: 12px;
    width: 100%;
    display: flex;
    justify-content: center;
  }
  .terms {
    font-family: var(--font-phantom);
    font-style: italic;
    font-size: 16px;
    color: var(--muted);
    margin: 0;
  }
  .terms-link {
    color: var(--red-text);
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  .terms-link:hover,
  .terms-link:focus-visible {
    text-decoration-thickness: 2px;
  }
</style>

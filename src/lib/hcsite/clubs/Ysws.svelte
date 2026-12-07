<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import Rich from "../components/Rich.svelte";

  const t = useT("Clubs");
  const C = "/hcsite/clubs";
</script>

{#snippet cards()}
  <li style="display: contents">
    <a href={href("https://boba.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-bobadrops">
      <div class="clubs-project-content">
        <img src="{C}/boba.webp" alt="Boba Drops" class="clubs-project-logo" />
        <h3>Boba Drops</h3>
        <p>{t("bobaBody")}</p>
        <img src="{C}/bobaOrph.avif" alt="" class="clubs-project-icon-bobadrops" />
      </div>
    </a>
  </li>
  <li style="display: contents">
    <a href={href("https://fusering.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-fusering">
      <img src="{C}/fuseringBG.avif" alt="" class="clubs-project-background fill" />
      <div class="clubs-project-content">
        <img src="{C}/fusering.svg" alt="" class="clubs-project-logo" />
        <h3>FuseRing</h3>
        <p>{t("fuseringBody")}</p>
      </div>
    </a>
  </li>
  <li style="display: contents">
    <a href={href("https://sprig.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-sprig">
      <img src="{C}/sprigBG.avif" alt="" class="clubs-project-background fill" />
      <div class="clubs-project-content">
        <h3>Sprig</h3>
        <p>{t("sprigBody")}</p>
        <div class="clubs-project-logo-sprig"><img src="{C}/sprig.svg" alt="Sprig" /></div>
      </div>
    </a>
  </li>
  <li style="display: contents">
    <a href={href("https://terminalcraft.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-terminalcraft">
      <div class="clubs-project-content">
        <img src="{C}/terminalcraft.webp" alt="" class="clubs-project-logo" />
        <h3>TerminalCraft</h3>
        <p>{t("terminalcraftBody")}</p>
      </div>
    </a>
  </li>
  <li style="display: contents">
    <a href={href("https://swirl.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-swirl">
      <div class="clubs-project-content">
        <img src="{C}/swirl.svg" alt="" class="clubs-project-logo" />
        <p>{t("swirlBody")}</p>
        <img src="{C}/icecream.svg" alt="" class="clubs-project-icon-swirl" />
      </div>
    </a>
  </li>
  <li style="display: contents">
    <a href={href("https://toppings.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-toppings">
      <div class="clubs-project-content">
        <img src="{C}/toppings.avif" alt="" class="clubs-project-logo" />
        <p>{t("toppingsBody")}</p>
        <img src="{C}/parrot.gif" alt="" class="clubs-project-icon-toppings" />
      </div>
    </a>
  </li>
  <li style="display: contents">
    <a href={href("https://waffles.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-waffles">
      <div class="clubs-project-content">
        <img src="{C}/waffles.svg" alt="" class="clubs-project-logo" />
        <h3>Waffles</h3>
        <p>{t("wafflesBody")}</p>
      </div>
    </a>
  </li>
  <li style="display: contents">
    <a href={href("https://downscale.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-project clubs-project-downscale">
      <div class="clubs-project-content">
        <img src="{C}/downscale.avif" alt="" class="clubs-project-logo" />
        <p>{t("downscaleBody")}</p>
      </div>
    </a>
  </li>
{/snippet}

<section class="clubs-ysws" aria-labelledby="ysws-title">
  <div class="clubs-ysws-top">
    <div>
      <p class="clubs-eyebrow">{t("yswsEyebrow")}</p>
      <h2 id="ysws-title">{t("yswsTitle1")}<br /><span>{t("yswsTitle2")}</span></h2>
    </div>
    <p>
      <Rich text={t("yswsBody")} tags={{ hl: { el: "span" }, shop: { el: "a", href: href("https://clubs.hackclub.com/shop") } }} />
    </p>
  </div>

  <div class="clubs-scroll-wrap">
    <div class="clubs-scroll-container loop">
      <div class="track">
        <ul class="clubs-scroll-row">{@render cards()}</ul>
        <ul class="clubs-scroll-row" aria-hidden="true" inert>{@render cards()}</ul>
      </div>
    </div>
  </div>
</section>

<style>
  .loop {
    overflow: hidden;
  }
  .track {
    display: flex;
    width: max-content;
    animation: ysws-slide 45s linear infinite;
  }
  .track:hover {
    animation-play-state: paused;
  }
  .track :global(.clubs-scroll-row) {
    padding: 10px 32px 10px 0;
  }

  @keyframes ysws-slide {
    to {
      transform: translateX(-50%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .loop {
      overflow-x: auto;
    }
    .track {
      animation: none;
    }
  }
</style>

<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import YouTubeEmbed from "../components/YouTubeEmbed.svelte";

  const t = useT("Home");

  const photos = [
    { title: "Hack Club Daydream event showcase", id: "vvdoW2gh9YU", caption: "photoDaydreamCaption" },
    { title: "Hack Club Undercity hardware hackathon showcase", id: "kaEFv7e49mo", caption: "photoUndercityCaption" },
    { title: "Hack Club Juice popup games cafe showcase", id: "Gtjyyu82pw4", caption: "photoJuiceCaption" },
  ];
</script>

<section class="section-padded photos">
  <h2>
    {t("photosTagline")}
    <br />
    {t("photosSeeMore")}
    <a href={href("https://www.youtube.com/@HackClubHQ")} class="yt-link">{t("photosYoutube")}</a>
  </h2>

  <div class="grid">
    {#each photos as photo, i}
      <div>
        <div class="thumb"><YouTubeEmbed id={photo.id} title={photo.title} /></div>
        <div class="logo">
          {#if i === 0}
            <div style="display: flex; align-items: center; gap: 8px">
              <img src="/hcsite/cdn/hereLogoDaydream.webp" alt="Daydream" width="182" height="52" style="height: 52px; width: auto; display: block" />
            </div>
          {:else if i === 1}
            <img
              src="/hcsite/cdn/hereLogoUndercity.webp"
              alt="Undercity"
              width="159"
              height="58"
              style="height: 58px; width: auto; display: block; filter: drop-shadow(2px 2px 0px #000)"
            />
          {:else}
            <div style="display: flex; align-items: center; gap: 10px">
              <img src="/hcsite/cdn/sticker.webp" alt="" width="48" height="56" style="height: 56px; width: auto; display: block" />
              <img
                class="juice"
                src="/hcsite/cdn/heroLogoJuice.webp"
                alt="Juice"
                width="100"
                height="44"
                style="height: 44px; width: auto; display: block"
              />
            </div>
          {/if}
        </div>
        <p class="caption">{t(photo.caption)}</p>
      </div>
    {/each}
  </div>
</section>

<style>
  .photos {
    background: var(--background);
    padding: 48px clamp(24px, 14.29%, 220px) 80px;
  }
  h2 {
    font-family: var(--font-phantom);
    font-size: 20px;
    font-weight: normal; 
    color: var(--foreground);
    text-align: center;
    margin: 0 0 36px;
    line-height: 1.2;
  }
  .yt-link {
    color: var(--red-text);
    text-decoration: underline;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(8px, 1.2vw, 16px);
    margin-bottom: 56px;
  }
  .thumb {
    border-radius: 8px;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    margin-bottom: 18px;
    position: relative;
  }
  .logo {
    margin-bottom: 10px;
    display: flex;
    justify-content: center;
  }
  .caption {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    margin: 0;
    line-height: 1.2;
    text-align: center;
  }
  :global(.hcsite.dark) .juice {
    filter: invert(1);
  }
  @media (max-width: 640px) {
    .grid {
      grid-template-columns: 1fr;
      gap: 48px;
    }
  }
  @media (min-width: 641px) and (max-width: 900px) {
    .grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 32px;
    }
    .grid > div {
      flex: 0 0 calc(50% - 16px);
    }
  }
</style>

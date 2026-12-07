
<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import BtnArrow from "../components/BtnArrow.svelte";
  import Wave from "../components/Wave.svelte";
  import projectList from "../data/projects.json";

  const t = useT("Home");
  const tc = useT("Common");
  const MIN_CARDS = 15;
  const projects = [];
  while (projectList.length && projects.length < MIN_CARDS) projects.push(...projectList);
  const items = [...projects, ...projects, ...projects];
  const duration = projects.length ? projects.length * 4 : 60;
  const distance = projects.length ? projects.length * (290 + 20) : 1600;
  const viewSource = tc("viewSource");

  let paused = $state(false);
</script>

<section class="projects-section" class:paused>
  <div class="section-padded head" style="margin-bottom: 8px; max-width: {1017 + 260}px">
    <h2>{t("projectsTitle")} <span class="accent">{t("projectsTitleAccent")}</span></h2>
  </div>

  <div class="section-padded head" style="margin-bottom: 40px; max-width: {1279 + 260}px">
    <p class="sub">{t("projectsSubtext")}</p>
  </div>

  <div class="carousel">
    <div class="fade fade-left"></div>
    <div class="fade fade-right"></div>
    <div class="track" style="--dur: {duration}s; --dist: -{distance}px">
      {#each items as p}
        <div class="card">
          <div class="shot">
            <img src={p.imageUrl} alt={p.projectName} width="290" height="200" />
          </div>
          <div class="body">
            <p>
              <strong>{p.person}</strong>{p.age ? ` (${p.age})` : ""}{p.country ? ` from ${p.country}` : ""} made
              <strong>{p.projectName}</strong>{p.programName ? ` for Hack Club ${p.programName}` : ""}.
            </p>
            <div class="links">
              {#if p.playableUrl}
                <a href={href(p.playableUrl)} target="_blank" rel="noopener noreferrer" class="cta-btn try">Try it out <BtnArrow /></a>
              {/if}
              {#if p.codeUrl}
                <a href={href(p.codeUrl)} target="_blank" rel="noopener noreferrer" aria-label={viewSource} title={viewSource} class="code">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M2.6 10.59L8.38 4.8l1.69 1.7c-.24.85.15 1.78.93 2.23v5.54c-.6.34-1 .99-1 1.73a2 2 0 0 0 2 2a2 2 0 0 0 2-2c0-.74-.4-1.39-1-1.73V9.41l2.07 2.09c-.07.15-.07.32-.07.5a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2c-.18 0-.35 0-.5.07L13.93 7.5a1.98 1.98 0 0 0-1.15-2.34c-.43-.16-.88-.2-1.28-.09L9.8 3.38l.79-.78c.78-.79 2.04-.79 2.82 0l7.99 7.99c.79.78.79 2.04 0 2.82l-7.99 7.99c-.78.79-2.04.79-2.82 0L2.6 13.41c-.79-.78-.79-2.04 0-2.82"
                    />
                  </svg>
                </a>
              {/if}
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <div class="section-padded head" style="margin-top: 8px">
    <div class="cta-row">
      <a href={href("https://magazine.hackclub.com")} target="_blank" rel="noopener noreferrer" class="cta-btn dark-btn pill-btn">
        <span class="cta-full">{t("projectsCtaFull")}</span><span class="cta-short">{t("projectsCtaShort")}</span>
        <BtnArrow />
      </a>

      <label class="pause">
        <input type="checkbox" bind:checked={paused} aria-label={tc("pauseCarousel")} />
        {#if paused}
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M8 6 Q8 5 9 5 L16.5 9.9 Q17.8 10.8 17.8 12 Q17.8 13.2 16.5 14.1 L9 19 Q8 19 8 18 Z" fill="currentColor" />
          </svg>
        {:else}
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <line x1="8" y1="6" x2="8" y2="18" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" />
            <line x1="16" y1="6" x2="16" y2="18" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" />
          </svg>
        {/if}
      </label>
    </div>
  </div>

  <img src="/hcsite/assets/creature2.webp" alt="" width="560" height="620" class="creature" />

  <Wave position="under" kind="down" color="var(--background)" z={10} />
</section>

<style>
  .projects-section {
    position: relative;
    z-index: 1;
    background: var(--background);
    padding: 80px 0 100px;
  }
  .head {
    position: relative;
    z-index: 5;
    padding-left: clamp(24px, 15vw, 260px);
    padding-right: 32px;
  }
  h2 {
    font-family: var(--font-zarathustra);
    font-size: 40px;
    line-height: 1;
    color: var(--foreground);
    margin: 0;
    font-weight: normal;
  }
  .accent {
    background: linear-gradient(90deg, #b3203d 0%, #d96b1d 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    display: inline;
  }
  .sub {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    line-height: 1.2;
    margin: 0;
  }
  .carousel {
    position: relative;
    z-index: 5;
    margin-bottom: 24px;
    overflow: hidden;
  }
  .fade {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 120px;
    z-index: 2;
    pointer-events: none;
  }
  .fade-left {
    left: 0;
    background: linear-gradient(90deg, var(--background) 0%, transparent 100%);
  }
  .fade-right {
    right: 0;
    background: linear-gradient(270deg, var(--background) 0%, transparent 100%);
  }
  .track {
    display: flex;
    gap: 20px;
    padding: 8px 0 16px;
    width: max-content;
    animation: carousel-scroll var(--dur) linear infinite;
  }
  .track:hover,
  .paused .track {
    animation-play-state: paused;
  }
  @keyframes carousel-scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(var(--dist));
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .track {
      animation: none !important;
    }
  }
  .card {
    flex-shrink: 0;
    width: 290px;
    border-radius: 16px;
    overflow: hidden;
    background: var(--surface);
    box-shadow: 0 2px 16px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
  }
  .shot {
    width: 100%;
    height: 200px;
    overflow: hidden;
    flex-shrink: 0;
    background: var(--surface-hover);
  }
  .shot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .body {
    padding: 16px 18px 18px;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .body p {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    margin: 0;
    line-height: 1.2;
    flex: 1;
  }
  .links {
    display: flex;
    align-items: flex-end;
    gap: 8px;
  }
  .try {
    font-size: 20px;
    color: var(--red-text);
    text-decoration: none;
    font-family: var(--font-phantom);
    display: inline-flex;
    align-items: center;
    font-weight: 600;
  }
  .code {
    color: var(--foreground);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-left: auto;
  }
  .cta-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }
  .pill-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--foreground);
    color: var(--background);
    border-radius: 41px;
    height: 52px;
    padding: 0 32px;
    font-family: var(--font-phantom);
    font-size: 20px;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
  }
  .cta-short {
    display: none;
  }
  .pause {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: var(--muted);
    background: transparent;
    border: 3px solid var(--muted);
    border-radius: 999px;
    cursor: pointer;
    user-select: none;
  }
  .pause input {
    position: absolute;
    inset: 0;
    opacity: 0;
    margin: 0;
    cursor: pointer;
  }
  .pause:has(input:focus-visible) {
    outline: 3px solid var(--orange);
    outline-offset: 2px;
  }
  .creature {
    position: absolute;
    left: 0;
    bottom: -18px;
    width: calc(560 / 1920 * 100vw);
    height: auto;
    transform: translateY(85%);
    z-index: 15;
    pointer-events: none;
  }
  @media (max-width: 640px) {
    .fade {
      display: none;
    }
    .cta-full {
      display: none;
    }
    .cta-short {
      display: inline;
    }
  }
</style>

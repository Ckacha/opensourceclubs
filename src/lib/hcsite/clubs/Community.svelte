<script>
  import { onMount } from "svelte";
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import Rich from "../components/Rich.svelte";
  import Arrow from "./Arrow.svelte";

  const t = useT("Clubs");
  const th = useT("Home");

  let stats = $state(null);
  let visible = $state(false);
  let values = $state([0, 0, 0, 0]);
  let statsEl = $state();

  onMount(async () => {
    try {
      const r = await fetch("https://slack-data.hackclub.dev/full", { cache: "no-store" });
      if (!r.ok) return;
      const latest = (await r.json()).stats?.at(-1);
      if (!latest) return;
      stats = [
        { key: "online", value: latest.readers_count_1d, label: "joiningStatOnline" },
        { key: "channels", value: latest.chats_channels_count_1d, label: "joiningStatChannels" },
        { key: "messages", value: latest.messages_count_1d, label: "joiningStatMessages" },
        { key: "members", value: latest.total_members_count, label: "joiningStatMembers" },
      ];
    } catch {}
  });

  $effect(() => {
    if (!statsEl || visible) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          visible = true;
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(statsEl);
    return () => io.disconnect();
  });

  $effect(() => {
    if (!visible || !stats) return;
    const list = stats;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      values = list.map((s) => s.value);
      return;
    }
    let raf;
    const begin = performance.now();
    const tick = (now) => {
      let done = true;
      values = list.map((s, i) => {
        const p = Math.min(1, Math.max(0, (now - begin - i * 80) / 900));
        if (p < 1) done = false;
        return Math.round(s.value * (1 - Math.pow(1 - p, 3)));
      });
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });
</script>

<section class="clubs-intro">
  <div class="clubs-intro-photo fill" aria-hidden="true"><img src="/hcsite/cdn/joiningCard1Bg.webp" alt="" /></div>
  <div class="clubs-intro-photo-overlay" aria-hidden="true"></div>
  <div class="clubs-section-heading">
    <p class="clubs-eyebrow">{t("slackEyebrow")}</p>
    <h2><Rich text={t("slackTitle")} tags={{ em: { el: "em" } }} /></h2>
    <div class="clubs-intro-body">
      <p>{t("slackBody")}</p>
      <a href={href("https://slack.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-button clubs-button-red cta-btn">
        <img src="/hcsite/clubs/slack.svg" alt="" width="20" height="20" />
        {t("slackCta")} <Arrow />
      </a>
    </div>
  </div>

  <div class="clubs-slack-stats" bind:this={statsEl}>
    {#each stats ?? [] as stat, i (stat.key)}
      <div class="clubs-slack-stat" data-visible={visible} style="transition-delay: {i * 80}ms">
        <span class="clubs-slack-stat-icon">
          <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" aria-hidden="true">
            {#if stat.key === "online"}
              <circle cx="12" cy="12" r="5.2" stroke="currentColor" stroke-width="1.8" />
              <circle cx="12" cy="12" r="2.25" fill="currentColor" />
            {:else if stat.key === "channels"}
              <path d="M10 3.8L8.8 20.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M15.2 3.8L14 20.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M3.8 10H20.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M3.8 15.2H20.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            {:else if stat.key === "messages"}
              <path
                d="M6.1 5.7H17.9C18.9 5.7 19.7 6.5 19.7 7.5V14.6C19.7 15.6 18.9 16.4 17.9 16.4H10.6L6.1 19V7.5C6.1 6.5 5.1 5.7 6.1 5.7Z"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
              />
              <circle cx="9.4" cy="11" r="1" fill="currentColor" />
              <circle cx="12" cy="11" r="1" fill="currentColor" />
              <circle cx="14.6" cy="11" r="1" fill="currentColor" />
            {:else}
              <circle cx="9.5" cy="9.2" r="2.7" stroke="currentColor" stroke-width="1.8" />
              <circle cx="15.9" cy="10.4" r="2.1" stroke="currentColor" stroke-width="1.8" opacity="0.78" />
              <path d="M4.8 18.8C5.3 15.9 7.5 14.3 9.9 14.3C12.3 14.3 14.6 15.9 15.1 18.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path
                d="M13.9 18.2C14.1 16.6 15.5 15.5 17 15.5C18.4 15.5 19.7 16.6 19.9 18.2"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                opacity="0.78"
              />
            {/if}
          </svg>
        </span>
        <span class="clubs-slack-stat-text"><strong>{values[i].toLocaleString("en-US")}</strong> {th(stat.label)}</span>
      </div>
    {/each}
  </div>

  <div class="clubs-intro-sticker fill" aria-hidden="true"><img src="/hcsite/clubs/slack.svg" alt="" /></div>
</section>

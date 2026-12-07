<script>
  import { onMount } from "svelte";
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import BtnArrow from "../components/BtnArrow.svelte";

  const t = useT("Home");
  const tc = useT("Common");
  const tp = useT("Programs");
  const TEXT_SHADOW = "0 1px 3px rgba(0, 0, 0, 0.6)";

  let cards = $state(null);

  function parseLocalDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function isOngoing(e, now) {
    if (parseLocalDate(e.startDate) > now) return false;
    return !e.endDate || parseLocalDate(e.endDate) >= now;
  }
  function selectFeatured(events, limit = 4, now = new Date()) {
    const pinned = events.find((e) => e.pinned);
    const ongoing = events.filter((e) => isOngoing(e, now));
    for (let i = ongoing.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ongoing[i], ongoing[j]] = [ongoing[j], ongoing[i]];
    }
    ongoing.sort(
      (a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        Number(Boolean(b.background?.imageUrl)) - Number(Boolean(a.background?.imageUrl)) ||
        Number(Boolean(b.logoUrl)) - Number(Boolean(a.logoUrl)),
    );
    ongoing.splice(limit);
    if (pinned && !ongoing.some((e) => e.pinned)) {
      if (ongoing.length >= limit) ongoing.pop();
      ongoing.unshift(pinned);
    }
    return ongoing;
  }

  onMount(() => {
    fetch("https://hackclub.com/api/v1/events?status=ongoing")
      .then((r) => r.json())
      .then((json) => (cards = selectFeatured(json.data)))
      .catch(() => (cards = []));
  });

  function badge(e) {
    const now = new Date();
    if (parseLocalDate(e.startDate) > now) return tp("statusUpcoming");
    const irlStart = e.inPerson?.start ?? null;
    const irlEnd = e.inPerson?.end ?? null;
    if (irlStart) {
      const start = parseLocalDate(irlStart);
      const end = irlEnd ? parseLocalDate(irlEnd) : null;
      const month = start.toLocaleDateString("en", { month: "short" });
      const year = start.getFullYear();
      if (!end || irlStart === irlEnd) return `${start.getDate()} ${month} ${year}`;
      if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear())
        return `${start.getDate()}–${end.getDate()} ${month} ${year}`;
      return `${start.getDate()} ${month} – ${end.getDate()} ${end.toLocaleDateString("en", { month: "short" })} ${end.getFullYear()}`;
    }
    if (e.endDate)
      return tp("ends", { date: parseLocalDate(e.endDate).toLocaleDateString("en", { day: "numeric", month: "short" }) });
    return tp("statusOngoing");
  }

  function tilt(el) {
    const move = (ev) => {
      const r = el.getBoundingClientRect();
      const dx = (ev.clientX - r.left) / r.width - 0.5;
      const dy = (ev.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) scale(1.012) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg)`;
    };
    let timer;
    const leave = () => {
      el.style.transition = "transform 0.4s ease";
      el.style.transform = "perspective(900px) scale(1) rotateY(0deg) rotateX(0deg)";
      timer = setTimeout(() => (el.style.transition = "transform 0.06s ease"), 400);
    };
    const enter = () => (el.style.transition = "transform 0.06s ease");
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("mouseenter", enter);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("mouseenter", enter);
    };
  }
</script>

<section class="section-padded events">
  <div class="red-fade"></div>
  <img src="/hcsite/assets/background.webp" alt="" width="1920" height="1080" class="magazine" />

  <h2>
    <span class="title">{t("eventsTitle")}</span>
    <span class="accent">{t("eventsTitleAccent")}</span>
  </h2>
  <p class="sub">{t("eventsSubtext")}</p>

  <div class="grid">
    {#if cards === null}
      {#each [0, 1, 2, 3] as _}<div class="skeleton"></div>{/each}
    {:else}
      {#each cards as e (e.id)}
        {@const th = e.theme}
        {@const bgImage = e.background?.type === "image" ? e.background.imageUrl : null}
        {@const text = th?.text ?? "var(--foreground)"}
        {@const shadow = th?.textShadow ? TEXT_SHADOW : "none"}
        {@const logoSize = th?.logoSize ?? 48}
        <div class="wrap" {@attach tilt}>
          <div class="card" style:background={bgImage ? "transparent" : (e.background?.color ?? "var(--surface)")}>
            {#if e.pinned}
              <div class="pin">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" /></svg>
              </div>
            {/if}
            {#if bgImage}<img src={bgImage} alt="" width="400" height="260" class="bg" />{/if}

            {#if e.logoUrl}
              <img src={e.logoUrl} alt={e.name} width={logoSize} height={logoSize} class="logo" style:height="{logoSize}px" />
            {:else}
              <h3 style:color={text} style:text-shadow={shadow}>{e.name}</h3>
            {/if}

            {#if e.description}
              <p class="desc" style:color={text} style:text-shadow={shadow}>{e.description}</p>
            {/if}

            <div style="flex: 1 0 12px"></div>

            {#if e.url}
              <a
                href={href(e.url)}
                target="_blank"
                rel="noopener noreferrer"
                class="cta-btn start"
                style:background={th?.button.color ?? "#ec3750"}
                style:border-radius="{th?.button.borderRadius ?? 44}px"
                style:border="{th?.button.borderWidth ?? 0}px solid {th?.button.borderColor ?? 'var(--foreground)'}"
                style:color={th?.button.textColor ?? "#ffffff"}
                style:margin-bottom={e.slackChannel ? "6px" : "0"}
              >
                {tc("startNow")} <BtnArrow />
              </a>
            {/if}

            {#if e.slackChannel}
              <p class="slack" style:color={text} style:text-shadow={shadow}>
                {t("eventsSlack")}
                <a href={href(e.slackUrl ?? "#")} target="_blank" rel="noopener noreferrer" style:color={th?.accent ?? "#ec3750"}
                  >#{e.slackChannel.replace(/^#/, "")}</a
                >
              </p>
            {/if}

            <div class="badge"><span>{badge(e)}</span></div>
          </div>
        </div>
      {/each}
    {/if}
  </div>

  <div class="bottom">
    <p>{t("eventsNone")}</p>
    <a href={href("/programs")} class="cta-btn dark-btn pill-btn">{t("eventsExplore")} <BtnArrow /></a>
  </div>
</section>

<style>
  .events {
    background: var(--background);
    padding: 80px clamp(24px, 14.29%, 220px) 60px;
    position: relative;
  }
  .red-fade {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(180deg, rgba(236, 55, 80, 0.15) 0%, transparent 100%);
    pointer-events: none;
    z-index: 0;
  }
  .magazine {
    position: absolute;
    top: -40px;
    left: 0;
    width: 100%;
    height: auto;
    transform: scaleY(-1);
    opacity: 0.12;
    pointer-events: none;
    z-index: 0;
  }
  h2 {
    text-align: right;
    margin: 100px 0 4px;
    position: relative;
    z-index: 1;
  }
  .title {
    display: block;
    font-family: var(--font-zarathustra);
    font-size: 40px;
    line-height: 1;
    color: var(--foreground);
    margin: 0;
    font-weight: normal;
  }
  .accent {
    font-family: var(--font-zarathustra);
    font-size: 40px;
    line-height: 1.15;
    margin: 0;
    font-weight: normal;
    display: inline-block;
    background: linear-gradient(90deg, #ec3750 0%, #ff8c37 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    padding-bottom: 4px;
  }
  .sub {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    text-align: right;
    margin: 8px 0 32px;
    line-height: 1.2;
    position: relative;
    z-index: 1;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    position: relative;
    z-index: 1;
    align-items: stretch;
  }
  .skeleton {
    border-radius: 16px;
    background: var(--surface-hover);
    min-height: 260px;
    box-shadow: 2px 4px 6px rgba(0, 0, 0, 0.1);
    animation: events-pulse 1.5s ease-in-out infinite;
  }
  @keyframes events-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  .wrap {
    position: relative;
    transition: transform 0.06s ease;
    will-change: transform;
  }
  .card {
    position: relative;
    border-radius: 16px;
    box-shadow: 2px 4px 6px rgba(0, 0, 0, 0.25);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 28px 32px 16px;
    min-height: 260px;
    height: 100%;
    box-sizing: border-box;
  }
  .pin {
    position: absolute;
    top: 0;
    left: 0;
    width: 36px;
    height: 36px;
    background: #ec3750;
    border-bottom-right-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }
  .bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }
  .logo {
    width: auto;
    max-width: 100%;
    object-fit: contain;
    margin-bottom: 12px;
    position: relative;
    z-index: 1;
    align-self: center;
  }
  h3 {
    position: relative;
    z-index: 1;
    font-family: var(--font-zarathustra);
    font-size: 40px;
    font-weight: normal;
    margin: 0 0 8px;
    line-height: 1;
    text-align: center;
    width: 100%;
  }
  .desc {
    position: relative;
    z-index: 1;
    font-family: var(--font-phantom);
    font-size: 20px;
    opacity: 0.9;
    margin: 0 0 4px;
    line-height: 1.2;
  }
  .start {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 6px 20px;
    font-family: var(--font-phantom);
    font-weight: bold;
    font-size: 20px;
    text-decoration: none;
    white-space: nowrap;
  }
  .start:hover {
    opacity: 0.85;
  }
  .slack {
    position: relative;
    z-index: 1;
    font-family: var(--font-phantom);
    font-style: italic;
    font-size: 16px;
    margin: 0;
    line-height: 1.2;
    padding-right: 110px;
  }
  .slack a {
    text-decoration: none;
    display: inline-block;
    white-space: nowrap;
  }
  .badge {
    position: absolute;
    bottom: 0;
    right: 0;
    height: 36px;
    width: 130px;
    background: #ec3750;
    border-top-left-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .badge span {
    font-family: var(--font-phantom);
    font-weight: bold;
    font-size: 16px;
    color: var(--paper);
    white-space: nowrap;
  }
  .bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 24px;
  }
  .bottom p {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    margin: 40px 0 8px;
  }
  .pill-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--foreground);
    color: var(--background);
    border-radius: 41px;
    height: 48px;
    padding: 0 28px;
    font-family: var(--font-phantom);
    font-size: 20px;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
  }
  @media (max-width: 640px) {
    .grid {
      grid-template-columns: 1fr;
    }
    .grid > div {
      min-height: 280px;
    }
  }
</style>

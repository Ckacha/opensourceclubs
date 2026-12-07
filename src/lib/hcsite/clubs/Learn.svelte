<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import Rich from "../components/Rich.svelte";
  import Arrow from "./Arrow.svelte";
  import { IMAGES, STICKERS, shuffle } from "./media.js";

  const t = useT("Clubs");

  const NEW_FAQS = ["whatIs", "experience", "ages", "inPerson", "teacher", "multiple", "activities", "support", "coLeaders"];
  const CONVERT_FAQS = ["sameClub", "programs", "requirements", "dormant", "benefits"];
  const bg = { new: "/hcsite/assets/backImg2.webp", convert: "/hcsite/assets/backImg6.webp" };
  const links = {
    apply: { el: "a", href: href("https://apply.hackclub.com"), target: "_blank", rel: "noreferrer" },
    shop: { el: "a", href: href("https://clubs.hackclub.com/shop"), target: "_blank", rel: "noreferrer" },
  };

  let open = $state(null);
  let decor = $state({ photos: [], stickers: [] });

  function show(kind) {
    decor = { photos: shuffle(IMAGES).slice(0, 2), stickers: shuffle(STICKERS).slice(0, 2) };
    open = kind;
  }

  const faqs = $derived(
    open === "convert"
      ? CONVERT_FAQS.map((id) => ({ q: t(`convertFaqs.${id}.q`), a: t(`convertFaqs.${id}.a`) }))
      : open === "new"
        ? [...NEW_FAQS.map((id) => ({ q: t(`newFaqs.${id}.q`), a: t(`newFaqs.${id}.a`) })), { q: t("newFaqs.steps.q"), steps: true }]
        : [],
  );

  $effect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && (open = null);
    addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prevHtml = html.style.overflow;
    const prevBody = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      html.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  });
</script>

{#snippet card(title, body, image, plain)}
  <img src={image} alt="" class="clubs-joining-card-bg fill" />
  <div class="clubs-joining-card-overlay"></div>
  <div class="clubs-joining-card-content">
    <h3 class="clubs-joining-card-title">{title}</h3>
    <p class="clubs-joining-card-body">{body}</p>
    <span class="clubs-joining-card-link cta-btn">{t("learnMore")} <Arrow {plain} /></span>
  </div>
{/snippet}

<section class="clubs-learn" id="learn-more" aria-labelledby="learn-title">
  <p class="clubs-eyebrow">{t("learnEyebrow")}</p>
  <h2 id="learn-title">{t("learnTitle")}</h2>
  <div class="clubs-path-grid">
    {#each ["new", "convert"] as kind}
      <button type="button" class="clubs-joining-card" onclick={() => show(kind)}>
        {@render card(t(`${kind}Title`), t(`${kind}Body`), bg[kind], true)}
      </button>
    {/each}
    <a href={href("/teachers")} class="clubs-joining-card">
      {@render card(t("teacherZoneTitle"), t("teacherZoneBody"), "/hcsite/assets/backImg10.webp")}
    </a>
    <a class="clubs-joining-card" href={href("https://school-toolbox.hackclub.com")} target="_blank" rel="noreferrer" aria-label={t("toolboxTitle")}>
      {@render card(t("toolboxTitle"), t("toolboxBody"), "/hcsite/assets/backImg13.webp")}
    </a>
  </div>
</section>

{#if open}
  <div
    class="clubs-modal-backdrop"
    role="presentation"
    onmousedown={(e) => {
      if (e.target === e.currentTarget) open = null;
    }}
  >
    {#each decor.photos as src, i}
      <div class="clubs-modal-decor-photo clubs-modal-decor-photo-{i ? 'right' : 'left'} fill" aria-hidden="true"><img {src} alt="" /></div>
    {/each}
    {#each decor.stickers as src, i}
      <div class="clubs-modal-decor-sticker clubs-modal-decor-sticker-{i ? 'right' : 'left'} fill" aria-hidden="true"><img {src} alt="" /></div>
    {/each}
    <dialog open class="clubs-modal" aria-modal="true" aria-labelledby="clubs-modal-title">
      <img src={bg[open]} alt="" class="clubs-modal-photo fill" />
      <div class="clubs-modal-photo-overlay"></div>
      <button type="button" class="clubs-modal-close" onclick={() => (open = null)} aria-label={t("close")}>×</button>
      <h3 id="clubs-modal-title" class="clubs-modal-title">{t(`${open}ModalTitle`)}</h3>

      <div class="clubs-modal-faqs">
        {#each faqs as faq, index (faq.q)}
          <details class="clubs-modal-faq" style="animation-delay: {Math.min(index, 10) * 0.035}s">
            <summary class="clubs-modal-faq-summary">
              <span>{faq.q}</span>
              <span class="clubs-modal-faq-icon">
                <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
                  <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </summary>
            <div class="clubs-modal-faq-content">
              <div class="clubs-modal-faq-answer">
                {#if faq.steps}
                  <ol>
                    <li><Rich text={t("newFaqs.steps.step1")} tags={links} /></li>
                    <li>{t("newFaqs.steps.step2")}</li>
                    <li>{t("newFaqs.steps.step3")}</li>
                  </ol>
                {:else}
                  <Rich text={faq.a} tags={links} />
                {/if}
              </div>
            </div>
          </details>
        {/each}
      </div>

      <a href={href("https://apply.hackclub.com")} target="_blank" rel="noreferrer" class="clubs-modal-cta cta-btn">{t("applyCta")} <Arrow plain /></a>
    </dialog>
  </div>
{/if}

<script>
  import { useT } from "../utils/i18n.js";
  import { href } from "../utils/links.js";
  import BtnArrow from "../components/BtnArrow.svelte";
  import EmailSignup from "../components/EmailSignup.svelte";

  const t = useT("Home");
  const tc = useT("Common");
</script>

<section class="ready">
  <div class="inner">
    <h2>{t("readyTitle")}</h2>
    <EmailSignup variant="ready" />
    <p class="body">{t("readyBody")}</p>
    <a href={href("/programs")} class="cta-btn dark-btn pill-btn">{t("readyCta")} <BtnArrow /></a>
    <p class="terms">
      {tc("termsAgree")}
      <a href={href("/privacy-and-terms")} class="terms-link">{tc("terms")}</a>
    </p>
  </div>
</section>

<style>
  .ready {
    position: relative;
    background: var(--surface);
    padding: clamp(80px, 15vw, 192px) 24px clamp(60px, 10vw, 120px);
    text-align: center;
  }
  .inner {
    position: relative;
    z-index: 1;
    max-width: 720px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  h2 {
    font-family: var(--font-zarathustra);
    font-weight: 400;
    font-size: 40px;
    line-height: 1;
    color: var(--foreground);
    margin: 0 0 24px;
  }
  .body {
    font-family: var(--font-phantom);
    font-size: 20px;
    color: var(--foreground);
    margin: 48px 0 0;
    line-height: 1.2;
  }
  .pill-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--foreground);
    color: var(--background);
    border-radius: 41px;
    height: 52px;
    padding: 0 36px;
    font-family: var(--font-phantom);
    font-size: 20px;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    margin-top: 16px;
  }
  .terms {
    font-family: var(--font-phantom);
    font-style: italic;
    font-size: 16px;
    color: var(--foreground);
    margin: 20px 0 0;
    line-height: 1.2;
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

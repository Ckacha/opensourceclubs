<script>
  let { id, title = "Hack Club video" } = $props();

  let mounted = $state(false);
  let visible = $state(false);

  function open() {
    mounted = true;
    requestAnimationFrame(() => (visible = true));
  }
  function close() {
    visible = false;
  }
  
  $effect(() => {
    if (!mounted || visible) return;
    const t = setTimeout(() => (mounted = false), 180);
    return () => clearTimeout(t);
  });
  $effect(() => {
    if (!mounted) return;
    const onKey = (e) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });
</script>

<button type="button" class="thumb" onclick={open} aria-label="Play {title}">
  <img src="https://img.youtube.com/vi/{id}/maxresdefault.jpg" alt={title} loading="lazy" />
  <svg viewBox="0 0 68 48">
    <path
      d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
      fill="red"
    />
    <path d="M45 24L27 14v20" fill="#fff" />
  </svg>
</button>

{#if mounted}
  <dialog open aria-label="Video player" aria-modal="true" style:opacity={visible ? 1 : 0}>
    <button type="button" class="backdrop" aria-label="Close video" onclick={close}></button>
    <div class="frame">
      <button type="button" class="x" aria-label="Close video" onclick={close}>✕</button>
      <iframe
        src="https://www.youtube.com/embed/{id}?autoplay=1"
        {title}
        aria-label={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
  </dialog>
{/if}

<style>
  .thumb {
    position: relative;
    width: 100%;
    height: 100%;
    border: none;
    padding: 0;
    cursor: pointer;
    background: #000;
  }
  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .thumb svg {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 68px;
    height: 48px;
    opacity: 0.8;
  }
  dialog {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: none;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 180ms ease-out;
  }
  .backdrop {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
  }
  .frame {
    width: min(90vw, 1280px);
    aspect-ratio: 16 / 9;
    position: relative;
    z-index: 1;
  }
  .x {
    position: absolute;
    top: -40px;
    right: 0;
    background: none;
    border: none;
    color: #fff;
    font-size: 32px;
    cursor: pointer;
    line-height: 1;
  }
  iframe {
    width: 100%;
    height: 100%;
    border: none;
    border-radius: 12px;
    background: #000;
  }
</style>

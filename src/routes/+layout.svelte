<script>
  import "../app.css";
  import { page } from "$app/state";
  let { children } = $props();

  import { onMount } from "svelte";
  import { goto } from "$app/navigation";

  const path = $derived(page.url.pathname.replace(/\/$/, ""));
  const mock = $derived(path !== "/globe");
  const REPLAY_KEY = "hc-club-globe-replay";
  
  let replay = $state(false);
  onMount(() => {
    try {
      replay = localStorage.getItem(REPLAY_KEY) === "1";
    } catch {}
  });
  let notice = $state(false);
  let noticeTimer;
  function onDemoClick(e) {
    if (!mock) return;
    const link = e.target.closest?.("a");
    if (!link || link.hasAttribute("href")) return;
    e.preventDefault();
    notice = true;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => (notice = false), 2600);
  }

  function setReplay(on) {
    replay = on;
    try {
      if (on) localStorage.setItem(REPLAY_KEY, "1");
      else localStorage.removeItem(REPLAY_KEY);
    } catch {}
  }
</script>

<svelte:document onclick={onDemoClick} />

{@render children()}

{#if notice}
  <div class="demo-notice" role="status">
    That doesn't work in this demo. Only <b>Home</b>, <b>Clubs</b> and <b>Start a club</b> do!
  </div>
{/if}

<!-- Switches between the two views: the hackclub.com demo and the full globe. -->
<div class="toggles">
  <label>
    <input type="checkbox" checked={replay} onchange={(e) => setReplay(e.currentTarget.checked)} />
    Replay intro on reload
  </label>
  <label>
    <input type="checkbox" checked={!mock} onchange={(e) => goto(e.currentTarget.checked ? "/globe" : "/")} />
    Full globe
  </label>
</div>

<style>
  .demo-notice {
    position: fixed;
    left: 50%;
    bottom: 24px;
    z-index: 200;
    transform: translateX(-50%);
    padding: 12px 20px;
    font: 600 15px var(--font);
    color: var(--dark);
    background: #fff;
    border: 2px solid var(--dark);
    border-radius: 999px;
    box-shadow: 3px 3px 0 var(--red);
    white-space: nowrap;
    animation: pop 0.25s cubic-bezier(0.2, 0.9, 0.3, 1.3);
  }
  @keyframes pop {
    from {
      opacity: 0;
      transform: translate(-50%, 12px) scale(0.95);
    }
  }
  .toggles {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 100;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 10px 14px;
    font: 600 13px var(--font);
    color: var(--dark);
    background: rgba(255, 255, 255, 0.96);
    border: 2px solid var(--dark);
    border-radius: 12px;
    box-shadow: 3px 3px 0 var(--dark);
  }
  .toggles label {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }
  .toggles input {
    accent-color: var(--red);
    width: 15px;
    height: 15px;
  }
</style>

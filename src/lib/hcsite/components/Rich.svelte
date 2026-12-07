<script>
  import Rich from "./Rich.svelte";
  import { parseRich } from "../utils/i18n.js";

  let { text = "", nodes = parseRich(text), tags = {} } = $props();
</script>

{#each nodes as node}{#if typeof node === "string"}{node}{:else}{@const { el = "span", ...attrs } = tags[node.tag] ?? {}}<svelte:element this={el} {...attrs}><Rich nodes={node.children} {tags} /></svelte:element>{/if}{/each}

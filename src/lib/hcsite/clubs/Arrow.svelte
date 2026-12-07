<script>
  import BtnArrow from "../components/BtnArrow.svelte";
  let { plain = false } = $props();
</script>

<span class={plain ? "btn-arrow" : "clubs-arrow btn-arrow"} aria-hidden="true"><BtnArrow wrap={false} /></span>

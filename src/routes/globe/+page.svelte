<script>
  import ClubGlobe from "../../lib/globe/ClubGlobe.svelte";
  let { data } = $props();
</script>

<svelte:head>
  <title>Hack Club Clubs · Globe</title>
</svelte:head>

<ClubGlobe clubs={data.clubs} variant="full" intro="once" spin pauseOnHover zoom={2.05} class="globe-page" />

<style>
  :global(.stage.globe-page) {
    height: 100vh;
    min-height: 560px;
  }
</style>

<script>
  import { onMount } from "svelte";
  import "../lib/hcsite/styles/site.css";
  import { theme, initTheme } from "../lib/hcsite/utils/theme.svelte.js";
  import Navbar from "../lib/hcsite/sections/Navbar.svelte";
  import Hero from "../lib/hcsite/sections/Hero.svelte";
  import Projects from "../lib/hcsite/sections/Projects.svelte";
  import Events from "../lib/hcsite/sections/Events.svelte";
  import Photos from "../lib/hcsite/sections/Photos.svelte";
  import Video from "../lib/hcsite/sections/Video.svelte";
  import Donors from "../lib/hcsite/sections/Donors.svelte";
  import Joining from "../lib/hcsite/sections/Joining.svelte";
  import Ready from "../lib/hcsite/sections/Ready.svelte";
  import Footer from "../lib/hcsite/sections/Footer.svelte";

  let { data } = $props();

  onMount(initTheme);
</script>

<svelte:head>
  <title>hackclub.com mockup · club globe</title>
</svelte:head>

<div class="hcsite" class:dark={theme.dark}>
  <Navbar />
  <main id="main" tabindex="-1">
    <Hero />
    <Projects />
    <Events />
    <Photos />
    <Video />
    <Donors />
    <Joining clubs={data.clubs} />
    <Ready />
  </main>
  <Footer />
</div>

<script setup lang="ts">
import SocialMedia from '@/components/SocialMedia.vue';

</script>

<template>
  <v-parallax class="parallax" src="/images/collar-necklaces.png" height="350" />
  <div class="about-container container-fluid mb-4 mt-4">
    <h1>About</h1>
    <p class="mb-4">
      I am a lifetime crafter that decided to start offering my creations for purchase. I have done everything from sewing, to
      jewelry, to cake decorating and baking, all the way to jewelry making, crotcheting, and jewelry creation. I am very creative
      and love having something to work on to express my creativity. My shop also has suncatchers and resin art available for purchase.
    </p>
    <p class="mb-4">
      I currently have many of my creations available for purchase at
      <a href="https://www.vividvibesboutique.com/" target="_blank" title="Vivid Vibes Boutique">Vivid Vibes Boutique</a>. This is a
      very lovely local shop that sells a variety of handmade goods such as baked goods, jewelry, &amp; tallow in various forms. The
      owner also sells clothing, hosts events, &amp; has a spa in it. Stop in and check out all of the amazing things if you can!
    </p>
    <p class="mb-4">
      In addition to physical products I make, I am also a skilled graphic designer and front end developer. I have been doing these
      for upward of 17 years professionally, but I have been designing and building websites since I was 16 years old, which is more
      than half of my life. I have also designed logos, flyers, brochures, websites, &amp; resumes. Some of the things I have worked
      on are displayed on my <a href="https://kristinalhall.net" target="_blank">Portfolio</a> website.
    </p>
  </div>
  <SocialMedia />
  <v-parallax class="parallax" src="/images/dd-dice.png" height="350" />
</template>

<style scoped lang="scss">
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.about-container {
  background: v.$content-bg;
  padding-top: f.rem-calc(20);
}
</style>

<script setup lang="ts">
import { ref } from 'vue'

// Define a reactive or standard constant for the year
const currentYear: any = ref(new Date().getFullYear());
</script>

<template>
  <footer>
    <div class="container-fluid">
      <div class="copyright mb-0">
        Kraftistry Creations &copy; {{ currentYear }}. All rights reserved.
      </div>
      <div class="social-media">
          <a href="https://kraftistrycreations.etsy.com" target="_blank" title="Kraftistry Creations Etsy Shop">
            <img src="/icons/etsy-icon.svg" class="icon" alt="Kraftistry Creations Etsy Shop" />
          </a>
          <a href="https://www.tiktok.com/@pokahydee" target="_blank" title="Pokahydee TikTok">
            <img src="/icons/tiktok-icon.svg" class="icon" alt="Pokahydee TikTok" />
          </a>
          <a href="https://www.youtube.com/@Pokahydee" target="_blank" title="Pokahyde Youtube Channel">
            <img src="/icons/youtube-icon.svg" class="icon" alt="Pokahydee Youtube Channel" />
          </a>
          <a href="https://www.facebook.com/KraftistryCreations/" target="_blank" title="Kraftistry Creations Facebook Page">
            <img src="/icons/fb-icon.svg" class="icon" alt="Kraftistry Creations Facebook Page" />
          </a>
          <a href="https://www.instagram.com/kraftistrycreations/" target="_blank" title="Kraftistry Creations Instagram">
            <img src="/icons/insta-icon.svg" class="icon" alt="Kraftistry Creations Instagram" />
          </a>
          <a href="https://x.com/KraftistryShop" target="_blank" title="Kraftistry Creations X">
            <img src="/icons/x-icon.svg" class="icon" alt="Kraftistry Creations X" />
          </a>
        </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

footer {
  background: v.$secondary;
  height: v.$footer-height;
  width: 100%;

  .container-fluid {
    align-items: center;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    height: v.$footer-height;
    justify-content: space-between;
  }

  .social-media {
    align-items: center;
    display: flex;
    flex-direction: row;
    gap: f.rem-calc(12);
    justify-content: flex-end;
    max-height: f.rem-calc(50);

    .icon {
      height: 100%;
      width: f.rem-calc(50);
    }
  }
}
</style>

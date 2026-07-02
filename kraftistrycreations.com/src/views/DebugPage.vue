<script setup lang="ts">
import ThemeOptions from '@/components/ThemeOptions.vue';
</script>

<template>
    <main className="debug-container container ml-auto mr-auto pt-6">
        <h1>Debug Page</h1>
        <div className="rounded-box mb-4">
            <p>Just listing available styles/etc build into the portfolio site.</p>
            <h2 id="text" className="mb-2">
                Text
                <a href="#text" className="anchor-link"></a>
            </h2>
            <div className="container-fluid border border-primary-drk rounded-2 p-2 mb-2">
                <h1>h1. This is an header tag</h1>
                <h2>h2. This is an header tag</h2>
                <h3>h3. This is an header tag</h3>
                <h4>h4. This is an header tag</h4>
                <h5>h5. This is an header tag</h5>
                <h6>h6. This is an header tag</h6>
            </div>
        </div>
        <ThemeOptions />
    </main>
</template>

<style scoped lang="scss">
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.debug-container {
  background: v.$content-bg;
  padding-top: f.rem-calc(20);
}
</style>

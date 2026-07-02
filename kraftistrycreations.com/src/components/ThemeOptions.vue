<script setup lang="ts">
import { theme, subtle, emphasis } from '@/data/theme';

const chunkedItems = (items: any) => {
  const size = 4;
  const results = [];
  for (let i = 0; i < items.length; i += size) {
    results.push(items.slice(i, i + size));
  }
  return results;
};
</script>

<template>
    <div class="theme-options-container">
        <section class="css-vars-container container ml-auto mr-auto mb-4 rounded-box">
            <h2 id="cssColorThemeVars" class="mb-2">
                CSS Color Theme Variables
                <a href="#cssColorThemeVars" class="anchor-link"></a>
            </h2>
            <v-expansion-panels>
                <v-expansion-panel>
                    <v-expansion-panel-title>
                        <h3 id="cssColors" class="mb-0">
                            CSS Colors
                            <a href="#cssColors" class="anchor-link"></a>
                        </h3>
                    </v-expansion-panel-title>
                    <v-expansion-panel-text>
                        <v-row v-for="(row, rowIndex) in chunkedItems(theme.colors)" :key="rowIndex">
                            <!-- Loop through items within the chunk -->
                            <v-col
                                v-for="color in row"
                                :key="color.name"
                                :class="`color-box bg-${color.name}-emphasis border-${color.name}`"
                            >
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Name:</div> <div :class="`text-${color.name}`">{{ color.name }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Hex:</div> <div :class="`text-${color.name}`">{{ color.hex }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">RGB:</div> <div :class="`text-${color.name}`">{{ color.rgb }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Options:</div> <div :class="`text-${color.name}`">
                                        <ul class="list-none">
                                            <li v-for="type in theme.types" :key="type">
                                                .{{ type }}-{{ color.name }}
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </v-col>
                        </v-row>
                    </v-expansion-panel-text>
                </v-expansion-panel>
                <v-expansion-panel>
                    <v-expansion-panel-title>
                        <h3 id="cssColorThemeSubtle" class="mb-0">
                            CSS Color Theme Subtle
                            <a href="#cssColorThemeSubtle" class="anchor-link"></a>
                        </h3>
                    </v-expansion-panel-title>
                    <v-expansion-panel-text>
                        <v-row v-for="(row, rowIndex) in chunkedItems(subtle.colors)" :key="rowIndex">
                            <!-- Loop through items within the chunk -->
                            <v-col
                                v-for="color in row"
                                :key="color.name"
                                :class="`color-option option css-color p-2 mr-2 mb-2 border border-2 border-${color.name} bg-${color.name}-subtle`"
                            >
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Name:</div> <div :class="`text-${color.name}-emphasis`">{{ color.name }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Hex:</div> <div :class="`text-${color.name}-emphasis`">{{ color.hex }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">RGB:</div> <div :class="`text-${color.name}-emphasis`">{{ color.rgb }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Options:</div> <div :class="`text-${color.name}-emphasis`">
                                        <ul class="list-none">
                                            <li v-for="type in subtle.types" :key="type">
                                                .{{ type }}-{{ color.name }}
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </v-col>
                        </v-row>
                    </v-expansion-panel-text>
                </v-expansion-panel>
                <v-expansion-panel>
                    <v-expansion-panel-title>
                        <h3 id="cssColorThemeEmphasis" class="mb-0">
                            CSS Color Theme Emphasis
                            <a href="#cssColorThemeEmphasis" class="anchor-link"></a>
                        </h3>
                    </v-expansion-panel-title>
                    <v-expansion-panel-text>
                        <v-row v-for="(row, rowIndex) in chunkedItems(emphasis.colors)" :key="rowIndex">
                            <!-- Loop through items within the chunk -->
                            <v-col
                                v-for="color in row"
                                :key="color.name"
                                :class="`color-option option bg-white p-2 mr-2 mb-2 text-black border border-2 border-${color.name}`"
                            >
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Name:</div> <div :class="`text-${color.name}-emphasis`">{{ color.name }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Hex:</div> <div :class="`text-${color.name}-emphasis`">{{ color.hex }}</div>
                                </div>
                                <div class="option-text flex flex-row flex-nowrap justify-between">
                                    <div class="text-medium pr-2">Options:</div> <div :class="`text-${color.name}-emphasis`">
                                        <ul class="list-none">
                                            <li v-for="type in emphasis.types" class="text-sm" :key="type">
                                                .{{ type }}-{{ color.name }}
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </v-col>
                        </v-row>
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
        </section>

        <section class="text-options-container container ml-auto mr-auto mb-4 rounded-box">
            <h2 id="textColorOptions" class="mb-2">
                Text Color Options
                <a href="#textColorOptions" class="anchor-link"></a>
            </h2>
            <div class="text-options options">
                <div v-for="color in theme.colors" class="d-block" :key="color.name">
                    <p :class="`text-${color.name}`">This text is using the <strong>.text-{{ color.name }}</strong> class.</p>
                    <p :class="`bg-${color.name}-subtle text-${color.name}-emphasis`">This text is using the <strong>.text-{{ color.name }}-emphasis</strong> class.</p>
                </div>
            </div>
        </section>

        <section class="bg-options-container container ml-auto mr-auto mb-4 rounded-box">
            <h2 id="bgColorOptions" class="mb-2">
                Background Color Options
                <a href="#bgColorOptions" class="anchor-link"></a>
            </h2>
            <div class="theme-options options flex flex-wrap mb-4">
                <div v-for="color in theme.colors" class="d-inline-flex" :key="color.name">
                    <div :class="`bg-option option flex items-center justify-center text-center mr-1 mb-1 w-20 h-20 p-1 text-xs text-bg-${color.name}`">.text-bg-{color.name}</div>
                    <div :class="`bg-option option flex items-center justify-center text-center mr-1 mb-1 w-20 h-20 p-1 text-xs bg-${color.name}-subtle text-${color.name}-emphasis`">.bg-{{ color.name }}-subtle</div>
                </div>
            </div>
        </section>

        <section class="bg-borders-container container ml-auto mr-auto mb-4 rounded-box">
            <h2 id="borderOptions" class="mb-2">
                Border Options
                <a href="#borderOptions" class="anchor-link"></a>
            </h2>
            <div class="theme-options options flex flex-wrap mb-2">
                <div v-for="color in theme.colors" class="d-inline-flex" :key="color.name">
                    <div :class="`border-option option flex items-center justify-center text-center mr-2 mb-2 p-2 text-xs border border-1 border-${color.name} text-${color.name}`">.border-{{ color.name }}</div>
                    <div :class="`border-option option flex items-center justify-center text-center mr-2 mb-2 p-2 text-xs border border-1 border-${color.name}-subtle text-${color.name}`">.border-{{ color.name }}-subtle</div>
                </div>
            </div>
        </section>

        <section class="bg-buttons-container container ml-auto mr-auto mb-4 rounded-box">
            <h2 id="buttonOptions" class="mb-2">
                Button Options
                <a href="#buttonOptions" class="anchor-link"></a>
            </h2>
            <div class="theme-options options flex flex-wrap mb-4">
                <div v-for="color in theme.colors" class="d-inline-flex" :key="color.name">
                    <div class="button-option option flex items-center justify-center text-center mr-2 mb-2">
                        <button :class="`btn btn-${color.name}`">
                            .btn-{{ color.name }}
                        </button>
                    </div>
                    <div class="button-option option flex items-center justify-center text-center mr-2 mb-2">
                        <button :class="`btn btn-outline-${color.name}`">
                            .btn-{{ color.name }}-outline
                        </button>
                    </div>
                </div>
            </div>

            <h3 class="mb-2">Button Sizes</h3>
            <div class="d-block button-size-options options">
                <button class="btn btn-lg btn-primary ml-2">Large Button</button>
                <button class="btn btn-primary ml-2">Regular Button</button>
                <button class="btn btn-sm btn-primary ml-2">Small Button</button>
            </div>
        </section>
    </div>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.color-box {
    border: f.rem-calc(1) solid v.$tertiary-lgt;
    border-radius: f.rem-calc(4);
    padding: f.rem-calc(8);
}
</style>

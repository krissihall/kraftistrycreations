import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { useGlobalDataStore } from '@/stores/globalData.store.ts';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.js';
import './assets/scss/global.scss';
import App from './App.vue';
import router from './router';
import vuetify from './plugins/vuetify';
import { VueReCaptcha } from 'vue-recaptcha-v3';
import rippleClick from './directives/vRippleClick.ts';

const defaultTheme = 'light';
// You might add logic here to check localStorage or system preferences
// Example: const savedTheme = localStorage.getItem('user-theme')
// const initialTheme = savedTheme || defaultTheme;

document.documentElement.setAttribute('data-theme', defaultTheme);

const app = createApp(App);
app.use(router);
app.use(createPinia());
app.use(vuetify);
app.use(VueReCaptcha, {
  siteKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
  loaderOptions: {
    useRecaptchaNet: true, // Uses recaptcha.net for stricter regions
  }
});
app.directive('ripple-click', rippleClick);
const etsyData = useGlobalDataStore();
etsyData.fetchGlobalData();

app.mount('#app');

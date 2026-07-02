import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/HomePage.vue';
import ProductLanding from '../views/ProductLanding.vue';
import AboutUs from '../views/AboutUs.vue';
import ContactPage from '../views/ContactPage.vue';
import DebugPage from '@/views/DebugPage.vue';
import AddProduct from '@/views/admin/AddProduct.vue';

const routes = [
{
  path: '/',
  name: 'home',
  component: Home,
},
{
  path: '/products',
  name: 'products',
  component: ProductLanding,
},
{
  path: '/about',
  name: 'about',
  component: AboutUs,
},
{
  path: '/contact',
  name: 'contact',
  component: ContactPage,
},
{
  path: '/debug',
  name: 'debug',
  component: DebugPage,
},
{
  path: '/admin/add-product',
  name: 'AddProduct',
  component: AddProduct,
}
// Placeholder for additional routes
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

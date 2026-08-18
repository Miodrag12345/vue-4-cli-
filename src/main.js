
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import ProductsView from './views/ProductsView.vue'
import SingleProductsView from "@/views/SingleProductsView.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'Home',
            component: HomeView,
        },
        {
            path: '/products',
            name: 'Products',
            component: ProductsView,
        },
        {
            path: '/product/:id',
            name: 'SingleProduct',
            component: SingleProductsView
        }
    ],
});

createApp(App)
    .use(router)
    .mount('#app')


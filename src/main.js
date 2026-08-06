import { createApp } from 'vue'
import App from './App.vue'



const router =createRouter ({
    history:createWebHistory(),
    routes:[
        {
         path:'/',
         name:'Home',
         view:HomeView

        },
    ],
});
createApp(App).use(router)
    .mount('#app')



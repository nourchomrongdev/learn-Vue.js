import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import Table from './components/table.vue'
import Loading from './components/loading.vue'

import "./assets/main.css";

createApp(App)
    .use(router)
    .component('Table', Table)
    .component('Loading', Loading)
    .mount('#app')

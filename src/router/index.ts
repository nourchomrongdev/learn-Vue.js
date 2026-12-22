import { createRouter, createWebHistory } from "vue-router";
import databindingView from "../views/Data_Binding.vue";
import homeView from "../views/Home.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name:'home', component: homeView },
    { path: '/databinding', name: 'databinding', component: databindingView },
  ],
  
})

export default router
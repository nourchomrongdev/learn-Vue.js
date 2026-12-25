import { createRouter, createWebHistory } from "vue-router";
import databindingView from "@/views/Data_Binding.vue";
import homeView from "@/views/Home.vue";
import studentdashboardView from "@/views/Student/StudentDashboard.vue";
import TodoListDashboard from "@/views/TodoListApp/TodoListDashboard.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name:'home', component: homeView },
    { path: '/databinding', name: 'databinding', component: databindingView },
    { path: '/studentdashboard', name: 'studentdashboard', component: studentdashboardView },
    { path: '/todolistdashboard', name: 'todolistdashboard', component: TodoListDashboard }
  ],
  
})

export default router
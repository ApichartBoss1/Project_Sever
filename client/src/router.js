import { createRouter, createWebHistory } from "vue-router";
import UserPage from "./views/UserPage.vue";
import AdminPage from "./views/AdminPage.vue";
import LoginPage from "./views/LoginPage.vue";
import MyScore from "./views/MyScore.vue";
import Dashboard from "./views/Dashboard.vue";


export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: UserPage },
    { path: "/admin", component: AdminPage },
    { path: "/login", component: LoginPage },
    { path: "/score", component: MyScore },
    { path: "/dashboard", component: Dashboard },
  ],
});

import { createRouter, createWebHistory } from "vue-router";

import UserPage from "../views/UserPage.vue";
import AdminPage from "../views/AdminPage.vue";
import LoginPage from "../views/LoginPage.vue";
import Dashboard from "../views/Dashboard.vue";

const routes = [
  { path: "/", component: UserPage },
  { path: "/login", component: LoginPage },

  {
    path: "/admin",
    component: AdminPage,
    meta: { requiresAdmin: true },
  },

  {
    path: "/dashboard",
    component: Dashboard,
    meta: { requiresAdmin: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 🔥 ตัวกันเข้า admin
router.beforeEach((to, from, next) => {
  const role = localStorage.getItem("role");

  if (to.meta.requiresAdmin && role !== "admin") {
    next("/login");
  } else {
    next();
  }
});

export default router;

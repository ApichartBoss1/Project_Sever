<template>
    <nav class="nav">
        <!-- logo -->
        <div class="logo" @click="goHome">
            Assignment
        </div>

        <!-- menu -->
        <div class="menu">
            <router-link to="/" class="nav-btn" active-class="active">
                ส่งงาน
            </router-link>

            <router-link to="/score" class="nav-btn" active-class="active">
                คะแนน
            </router-link>

            <button class="nav-btn" :class="{ active: isAdminPage }" @click="goAdmin">
                Admin
            </button>

            <router-link to="/dashboard" class="nav-btn" active-class="active">
                Dashboard
            </router-link>

            <button v-if="isLogin" class="logout" @click="logout">
                Logout
            </button>
        </div>
    </nav>
</template>

<script setup>
import { computed } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const isLogin = computed(() => {
    return localStorage.getItem("role") === "admin";
});

// highlight ปุ่ม admin
const isAdminPage = computed(() => {
    return route.path === "/admin";
});

const goHome = () => router.push("/");

const goAdmin = () => {
    const role = localStorage.getItem("role");

    if (role === "admin") {
        router.push("/admin");
    } else {
        router.push("/login");
    }
};

const logout = () => {
    localStorage.removeItem("role");
    router.push("/");
};
</script>
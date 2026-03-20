<template>
    <div class="container">
        <div class="card">
            <h2 class="title">Login</h2>

            <input v-model="u" placeholder="Username" />
            <input v-model="p" type="password" placeholder="Password" />

            <button @click="login">Login</button>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const u = ref("");
const p = ref("");
const router = useRouter();

const login = async () => {
    try {
        const res = await axios.post("http://localhost:3001/login", {
            username: u.value,
            password: p.value
        });

        // 🔥 เก็บ role
        localStorage.setItem("role", res.data.role);

        // 🔥 ไป admin
        if (res.data.role === "admin") {
            router.push("/admin");
        } else {
            router.push("/");
        }

    } catch {
        alert("login ไม่สำเร็จ");
    }
};
</script>
<template>
    <Navbar />

    <div class="container">
        <div class="card">
            <h2 class="title">📊 ดูคะแนน</h2>

            <input v-model="studentId" placeholder="รหัสนักศึกษา" />
            <button @click="load">ค้นหา</button>

            <p v-if="searched && list.length === 0">
                ❌ ไม่พบข้อมูล
            </p>

            <div v-for="i in list" :key="i.id" class="item">
                <p><b>{{ i.firstName }} {{ i.lastName }}</b></p>
                <p>รหัส: {{ i.studentId }}</p>
                <p v-if="i.score !== null">คะแนน: {{ i.score }}</p>
                <p class="status">{{ i.status }}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const studentId = ref("");
const list = ref([]);       // 🔥 สำคัญ
const searched = ref(false);

const load = async () => {
    if (!studentId.value) {
        return alert("กรอกรหัสนักศึกษา");
    }

    try {
        const res = await axios.get(
            `http://localhost:3001/my-score/${studentId.value}`
        );

        console.log("RESULT:", res.data);

        list.value = res.data;
        searched.value = true;

    } catch (err) {
        console.error(err);
        alert("โหลดข้อมูลไม่สำเร็จ");
    }
};
</script>
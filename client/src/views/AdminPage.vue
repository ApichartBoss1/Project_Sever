<template>
    <Navbar />

    <div class="container">
        <div class="card">
            <h2 class="title">Admin</h2>

            <div v-for="i in list" :key="i.id" class="item">
                <p><b>{{ i.firstName }} {{ i.lastName }}</b></p>

                <p class="student-id">รหัส: {{ i.studentId }}</p>

                <input v-model="i.score" placeholder="ใส่คะแนน" />

                <button @click="save(i.id, i.score)">
                    บันทึกคะแนน
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const list = ref([]);

// โหลดข้อมูล
const load = async () => {
    try {
        const res = await axios.get("http://localhost:3001/assignments");
        list.value = res.data;
    } catch (err) {
        alert("โหลดข้อมูลไม่ได้ ❌");
    }
};

// 🔥 เปลี่ยนชื่อเป็น save
const save = async (id, score) => {
    if (score === undefined || score === "") {
        return alert("กรอกคะแนนก่อน");
    }

    try {
        await axios.put(`http://localhost:3001/score/${id}`, {
            score,
        });

        alert("บันทึกแล้ว ✅");
        load(); // refresh
    } catch (err) {
        console.error(err);
        alert("บันทึกไม่สำเร็จ ❌");
    }
};

onMounted(load);
</script>
<template>
    <div class="container">
        <div class="card">
            <h2 class="title">ส่งงาน</h2>

            <input v-model="firstName" placeholder="ชื่อ" />
            <input v-model="lastName" placeholder="นามสกุล" />
            <input v-model="studentId" placeholder="รหัสนักศึกษา" />
            <input v-model="number" placeholder="เลขที่" />

            <input type="file" @change="onFileChange" />

            <button @click="submit">ส่งงาน</button>

            <router-link to="/score">
                <button class="secondary">📊 ดูคะแนน</button>
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const firstName = ref("");
const lastName = ref("");
const studentId = ref("");
const number = ref("");
const file = ref(null);

// เลือกไฟล์
const onFileChange = (e) => {
    file.value = e.target.files[0];
};

// submit
const submit = async () => {
    if (!firstName.value || !lastName.value || !studentId.value) {
        return alert("กรอกข้อมูลให้ครบ");
    }

    if (!file.value) {
        return alert("กรุณาเลือกไฟล์");
    }

    try {
        const data = new FormData();
        data.append("firstName", firstName.value);
        data.append("lastName", lastName.value);
        data.append("studentId", studentId.value);
        data.append("number", number.value);
        data.append("file", file.value);

        await axios.post("http://localhost:3001/submit", data);

        alert("ส่งงานสำเร็จ ✅");

        // reset
        firstName.value = "";
        lastName.value = "";
        studentId.value = "";
        number.value = "";
        file.value = null;

        // เคลียร์ input file จริง
        document.querySelector('input[type="file"]').value = "";

    } catch (err) {
        alert("ส่งไม่สำเร็จ ❌");
    }
};
</script>
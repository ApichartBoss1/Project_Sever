<template>
    <Navbar />

    <div class="container">
        <div class="card">
            <h2 class="title">Dashboard</h2>

            <canvas ref="chartRef" style="margin-top:20px;"></canvas>

            <!-- summary -->
            <div class="summary">
                <div class="box">
                    <p>ยังไม่ตรวจ</p>
                    <h3>{{ pending }}</h3>
                </div>

                <div class="box">
                    <p>ตรวจแล้ว</p>
                    <h3>{{ graded }}</h3>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import Chart from "chart.js/auto";

const chartRef = ref(null);

const pending = ref(0);
const graded = ref(0);

onMounted(async () => {
    try {
        const res = await axios.get("http://localhost:3001/assignments");
        const data = res.data;

        pending.value = data.filter(i => i.status === "pending").length;
        graded.value = data.filter(i => i.status === "graded").length;

        new Chart(chartRef.value, {
            type: "bar",
            data: {
                labels: ["ยังไม่ตรวจ", "ตรวจแล้ว"],
                datasets: [
                    {
                        label: "จำนวนงาน",
                        data: [pending.value, graded.value],
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });

    } catch (err) {
        alert("โหลดกราฟไม่ได้ ❌");
    }
});
</script>
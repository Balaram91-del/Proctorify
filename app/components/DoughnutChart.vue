<script setup>
import { Doughnut } from "vue-chartjs";
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from "chart.js";

ChartJS.register(Title, Tooltip, Legend, ArcElement);

const props = defineProps({
  correctAnswers: {
    type: Number,
    required: true,
  },
  wrongAnswers: {
    type: Number,
    required: true,
  },
  notAttempted: {
    type: Number,
    required: true,
  },
})

const chartData = {
  labels: ["Correct Answers", "Wrong Answers", "Not Attempted"],
  datasets: [
    {
      data: [props.correctAnswers, props.wrongAnswers, props.notAttempted],
      backgroundColor: ["#2CFF05", "#FF073A", "#808080"],
      hoverOffset: 8,
      borderColor: "transparent",
      spacing: 10,
      weight: 8,
      borderRadius: 20,
      cutout: 60,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    animateRotate: true,
    animateScale: true,
    duration: 1200,
    easing: 'easeOutQuart',
  },
  plugins: {
    legend: {
      position: "right",
      labels: {
        color: "#001f3d",
        font: { size: 13, family: 'Raleway' },
        padding:15
      },
    },
  },
};
</script>

<template>
  <div style="height: 250px; width: auto">
    <Doughnut :data="chartData" :options="chartOptions" />
  </div>
</template>

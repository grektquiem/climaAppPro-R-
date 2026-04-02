<template>
  <div class="chart-wrapper">
    <Line :data="chartData" :options="options" />
  </div>
</template>

<script setup>
import { Line } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement, Filler } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement, Filler);

const props = defineProps(['forecastData']);

const chartData = {
  labels: props.forecastData.map(d => new Date(d.dt_txt).toLocaleDateString('es-ES', { weekday: 'short' }).toUpperCase()),
  datasets: [{
    label: 'Temperatura',
    data: props.forecastData.map(d => Math.round(d.main.temp)),
    borderColor: '#38bdf8',
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    fill: true,
    tension: 0.3, // Línea más honesta, menos curva "mentirosa"
    pointRadius: 5,
    pointBackgroundColor: '#fff',
    pointBorderWidth: 2
  }]
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: {
      grid: { color: 'rgba(226, 232, 240, 0.5)' },
      ticks: { 
        callback: (value) => `${value}°C`, // Añade la unidad al eje Y
        font: { weight: '600' },
        color: '#64748b'
      }
    },
    x: { grid: { display: false } }
  }
};
</script>

<style scoped>
.chart-wrapper { height: 300px; }
</style>
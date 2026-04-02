<template>
  <div class="container" v-if="selectedPlace">
    <button @click="$router.push('/')" class="btn-back-fixed">← Volver</button>

    <h1 class="title-detail">{{ selectedPlace.city.name }} - Pronóstico</h1>

    <div class="forecast-glass-container">
      <section class="chart-box">
        <WeatherChart :forecastData="dailyForecast" />
      </section>

      <section class="days-row">
        <div v-for="day in dailyForecast" :key="day.dt" class="mini-card">
          <span class="day-tag">{{ formatDate(day.dt_txt).weekday }}</span>
          <span class="day-val">{{ formatDate(day.dt_txt).day }}</span>
          <div class="day-emoji">{{ getWeatherEmoji(day.weather[0].main) }}</div>
          <span class="day-temp">{{ Math.round(day.main.temp) }}°C</span>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue';
import { useStore } from 'vuex';
import { useRoute } from 'vue-router';
import WeatherChart from '../components/WeatherChart.vue';

const store = useStore();
const route = useRoute();
const selectedPlace = computed(() => store.state.selectedPlace);

const dailyForecast = computed(() => {
  return selectedPlace.value?.list.filter((_, i) => i % 8 === 0).slice(0, 5) || [];
});

onMounted(() => { store.dispatch('fetchForecast', route.params.id); });

const getWeatherEmoji = (status) => {
  const emojis = {
    'Clear': '☀️', 'Clouds': '☁️', 'Rain': '🌧️', 'Snow': '❄️',
    'Drizzle': '🌦️', 'Thunderstorm': '⛈️', 'Mist': '🌫️', 'Haze': '🌫️'
  };
  return emojis[status] || '🌡️';
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return { 
    weekday: d.toLocaleDateString('es-ES', { weekday: 'short' }).toUpperCase(),
    day: d.getDate()
  };
};
</script>

<style scoped>
.btn-back-fixed {
  position: fixed; top: 90px; left: 30px; z-index: 1000;
  background: white; border: 1px solid #e2e8f0; border-radius: 50px;
  padding: 10px 22px; font-weight: 600; cursor: pointer; box-shadow: var(--shadow-soft);
}
.btn-back-fixed:hover { color: var(--primary); border-color: var(--primary); }

.title-detail { font-size: 2.5rem; font-weight: 800; margin-bottom: 2rem; letter-spacing: -0.04em; }

.forecast-glass-container {
  background: var(--card-bg); backdrop-filter: blur(15px);
  padding: 3.5rem; border-radius: 35px; border: 1px solid rgba(255,255,255,0.4); box-shadow: var(--shadow-soft);
}

.days-row { display: flex; justify-content: center; gap: 20px; margin-top: 3.5rem; }
.mini-card {
  background: white; width: 100px; padding: 22px 10px; border-radius: 22px;
  text-align: center; display: flex; flex-direction: column; align-items: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
}
.day-tag { color: var(--primary); font-weight: 800; font-size: 0.7rem; letter-spacing: 0.1em; }
.day-val { font-size: 1.8rem; font-weight: 700; }
.day-emoji { font-size: 2.2rem; margin: 8px 0; filter: drop-shadow(0 4px 4px rgba(0,0,0,0.08)); }
.day-temp { font-weight: 700; }

@media (max-width: 850px) {
  .forecast-glass-container { padding: 2rem; }
  .days-row { flex-wrap: wrap; }
}
</style>
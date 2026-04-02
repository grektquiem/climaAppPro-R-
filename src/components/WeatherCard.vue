<template>
  <div class="weather-card">
    <div class="card-header">
      <h3>{{ cityData.name }}, {{ cityData.sys.country }}</h3>
      <img 
        :src="`https://openweathermap.org/img/wn/${cityData.weather[0].icon}@2x.png`" 
        :alt="cityData.weather[0].description"
      />
    </div>

    <div class="card-body">
      <p class="temp">{{ Math.round(cityData.main.temp) }}°C</p>
      <p class="desc">{{ cityData.weather[0].description }}</p>
    </div>

    <div class="card-footer">
      <button @click="goToDetails">Ver pronóstico detallado</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

// Definimos la "Prop" para recibir los datos desde HomeView
const props = defineProps({
  cityData: {
    type: Object,
    required: true
  }
});

const router = useRouter();

const goToDetails = () => {
  // Navegamos a la vista de detalle pasando el ID de la ciudad
  router.push({ name: 'Details', params: { id: props.cityData.id } });
};
</script>

<style scoped>
.weather-card {
  background: var(--glass-bg);
  backdrop-filter: blur(4px);
  border: 1px solid var(--glass-border);
  border-radius: 24px; /* Bordes mucho más redondeados */
  padding: 2rem;
  box-shadow: var(--shadow);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.weather-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 15px 45px rgba(0,0,0,0.1);
}

button {
  background: var(--primary-gradient);
  border: none;
  padding: 12px 24px;
  border-radius: 14px;
  color: white;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}
</style>
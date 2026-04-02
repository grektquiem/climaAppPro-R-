<template>
  <div class="container home-fade">
    <section class="hero">
      <h1>¿Cómo está el clima hoy?</h1>
      <div class="search-pill">
        <input v-model="cityInput" @keyup.enter="handleSearch" placeholder="Ej: Santiago, CL" />
        <button @click="handleSearch" :disabled="isLoading">
          {{ isLoading ? '...' : 'Agregar' }}
        </button>
      </div>
      <p v-if="error" class="error-msg">{{ error }}</p>
    </section>

    <div v-if="weatherList && weatherList.length > 0" class="weather-grid">
      <div v-for="city in weatherList" :key="city.id" class="weather-card">
        <button class="btn-delete" @click="removeCity(city.id)">×</button>
        
        <div class="card-content">
          <span class="country-code">{{ city.sys.country }}</span>
          <h3>{{ city.name }}</h3>
          
          <div class="weather-emoji-main">
            {{ getWeatherEmoji(city.weather[0].main) }}
          </div>
          
          <p class="temp-display">{{ Math.round(city.main.temp) }}°C</p>
          <p class="desc-text">{{ city.weather[0].description }}</p>
          
          <button class="btn-primary-card" @click="$router.push(`/detalle/${city.id}`)">
            Ver detalle completo
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const cityInput = ref('');
const weatherList = computed(() => store.state.weatherList);
const isLoading = computed(() => store.state.isLoading);
const error = computed(() => store.state.error);

const handleSearch = () => {
  if (cityInput.value.trim()) {
    store.dispatch('fetchWeather', cityInput.value);
    cityInput.value = '';
  }
};

const removeCity = (id) => store.commit('REMOVE_CITY', id);

// Lógica de Emojis unificada
const getWeatherEmoji = (status) => {
  const emojis = {
    'Clear': '☀️', 'Clouds': '☁️', 'Rain': '🌧️', 'Snow': '❄️',
    'Drizzle': '🌦️', 'Thunderstorm': '⛈️', 'Mist': '🌫️', 'Haze': '🌫️'
  };
  return emojis[status] || '🌡️';
};
</script>

<style scoped>
.hero { text-align: center; margin-bottom: 50px; }
h1 { font-size: 2.5rem; font-weight: 800; letter-spacing: -0.04em; margin-bottom: 30px; color: var(--text-dark); }

.search-pill { 
  display: flex; background: white; padding: 6px; border-radius: 100px;
  max-width: 480px; margin: 0 auto; box-shadow: var(--shadow-soft); border: 1px solid #e2e8f0;
}
input { flex: 1; border: none; padding: 10px 20px; outline: none; border-radius: 100px; font-size: 1rem; }
button { background: var(--grad); color: white; border: none; padding: 10px 25px; border-radius: 100px; font-weight: 600; cursor: pointer; }

.weather-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px; }
.weather-card { 
  position: relative; background: var(--card-bg); backdrop-filter: blur(12px); 
  padding: 35px 25px; border-radius: 32px; text-align: center; border: 1px solid rgba(255,255,255,0.5); box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease;
}
.weather-card:hover { transform: translateY(-8px); background: white; }

.weather-emoji-main { font-size: 3.5rem; margin: 15px 0; filter: drop-shadow(0 5px 10px rgba(0,0,0,0.1)); }
.country-code { font-size: 0.7rem; font-weight: 800; color: var(--primary); letter-spacing: 0.1em; }
h3 { font-size: 1.6rem; margin: 5px 0; letter-spacing: -0.02em; }
.temp-display { font-size: 2.8rem; font-weight: 800; margin: 5px 0; letter-spacing: -0.05em; }
.desc-text { color: var(--text-light); text-transform: capitalize; margin-bottom: 25px; font-weight: 500; }

.btn-primary-card { width: 100%; background: var(--grad); color: white; border: none; padding: 14px; border-radius: 16px; font-weight: 700; cursor: pointer; }
.btn-delete { position: absolute; top: 15px; right: 15px; border: none; background: #f1f5f9; color: #94a3b8; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; }
.btn-delete:hover { background: #fee2e2; color: #ef4444; }
</style>
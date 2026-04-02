import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const apiClient = axios.create({ baseURL: BASE_URL });

export default {
  getCurrentWeather(city) {
    return apiClient.get('/weather', { 
      params: { q: city, appid: API_KEY, units: 'metric', lang: 'es' } 
    });
  },
  getForecast(cityId) {
    return apiClient.get('/forecast', { 
      params: { id: cityId, appid: API_KEY, units: 'metric', lang: 'es' } 
    });
  }
};
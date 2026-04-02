import { createStore } from 'vuex';
import weatherApi from '../services/api';

export default createStore({
  state: {
    weatherList: [],
    selectedPlace: null,
    isLoading: false,
    error: null
  },
  mutations: {
    SET_LOADING(state, status) { state.isLoading = status; },
    SET_ERROR(state, msg) { state.error = msg; },
    ADD_WEATHER(state, data) {
      const exists = state.weatherList.some(c => c.id === data.id);
      if (!exists) state.weatherList.unshift(data);
    },
    REMOVE_CITY(state, cityId) {
      state.weatherList = state.weatherList.filter(city => city.id !== cityId);
    },
    SET_SELECTED_PLACE(state, data) { state.selectedPlace = data; }
  },
  actions: {
    async fetchWeather({ commit }, cityName) {
      commit('SET_LOADING', true);
      commit('SET_ERROR', null);
      try {
        const response = await weatherApi.getCurrentWeather(cityName);
        commit('ADD_WEATHER', response.data);
      } catch (err) {
        commit('SET_ERROR', 'No encontramos esa ciudad. Intenta con "Ciudad, País".');
      } finally { commit('SET_LOADING', false); }
    },
    async fetchForecast({ commit }, cityId) {
      commit('SET_LOADING', true);
      try {
        const response = await weatherApi.getForecast(cityId);
        commit('SET_SELECTED_PLACE', response.data);
      } finally { commit('SET_LOADING', false); }
    }
  }
});
// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import DetailView from '../views/DetailView.vue'; // Asegúrate de que este archivo exista

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/detalle/:id', // El :id es el parámetro dinámico
    name: 'Details',
    component: DetailView,
    props: true // Esto permite que el ID llegue como una prop al componente
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
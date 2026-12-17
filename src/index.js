import { createApp } from 'vue';
import { createMemoryHistory, createWebHashHistory, createWebHistory, createRouter } from 'vue-router';
import App from './App.vue';

import Message from './pages/Message.vue';
import ToDo from './pages/ToDo.vue';
import Modals from './pages/Modals.vue';
import Important from './pages/Important.vue';
import StarWars from './pages/StarWars.vue';
import CanvasExample from './pages/CanvasExample.vue';

const routes = [
  { 
    path: '/',
    component: ToDo,
    name: 'ToDo'
  },
  { 
    path: '/modals',
    component: Modals,
    name: 'Modals'
  },
  { 
    path: '/important',
    component: Important,
    name: 'Important'
  },
  { 
    path: '/message',
    component: Message,
    name: 'Message' 
  },
  {
    path: '/starwars',
    component: StarWars,
    name: 'StarWars'
  },
  {
    path: '/canvas',
    component: CanvasExample,
    name: 'Canvas'
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

const app = createApp(App);
app.use(router);
app.mount('#app');

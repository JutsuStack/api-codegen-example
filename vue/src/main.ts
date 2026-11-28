import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { createApiPlugin } from './api';
import { client } from './api/client';

createApp(App).use(createApiPlugin(client)).mount('#app');

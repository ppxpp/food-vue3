import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.js";
import '@/assets/global.css';
import '@/watermark/watermark.js';
import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js';

const app = createApp(App);
app.use(router);
app.mount('#app');

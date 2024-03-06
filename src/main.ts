import { createApp } from 'vue';
import './style.css';
import App from './App.vue';

createApp(App).mount('#app');

const i = 10;
for (let i = 0; i < 10; i++) {
  console.log(i);
}

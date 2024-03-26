import { createApp } from 'vue';
import App from '@/App.vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
// 忽略当前文件ts类型的检测否则有红色提示(打包会失败)
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
// 暗黑模式
import 'element-plus/theme-chalk/dark/css-vars.css';
// 全局组件
import gloablComponent from '@/components/index';
import '@/styles/index.scss';
// svg
import 'virtual:svg-icons-register';
// 引入路由
import router from '@/router';
// 引入 store
import pinia from '@/store';

const app = createApp(App);
app.use(ElementPlus, {
  locale: zhCn,
});
// 全局组件
app.use(gloablComponent);
app.use(router);
app.use(pinia);
// 引入路由鉴权文件
import './permission';
// 引入全局自定义指令
import { hasButton } from '@/directive/has.ts';
hasButton(app);
app.mount('#app');

// console.log(import.meta.env);

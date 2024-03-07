import { createApp } from 'vue';
import App from '@/App.vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
// 忽略当前文件ts类型的检测否则有红色提示(打包会失败)
// @ts-ignore
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';

// 全局组件
import gloablComponent from '@/components/index';

import '@/styles/index.scss';

const app = createApp(App);
app.use(ElementPlus, {
  locale: zhCn,
});

app.use(ElementPlus);
app.use(gloablComponent);
// svg
import 'virtual:svg-icons-register';
app.mount('#app');

console.log(import.meta.env);

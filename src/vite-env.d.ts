/// <reference types="vite/client" />
declare module 'vue-router';
declare module 'element-plus/dist/locale/zh-cn.mjs';
declare module 'pinia';
declare module 'nprogress';
declare module '@/App.vue';
//解决ts文件引入vue文件出现红色警告问题
declare module '*.vue' {
  import { defineComponent } from 'vue';
  const Component: ReturnType<typeof defineComponent>;
  export default Component;
}

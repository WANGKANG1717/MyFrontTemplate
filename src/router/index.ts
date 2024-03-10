// 通过vue-router插件实现路由配置
import { createRouter, createWebHashHistory } from 'vue-router';
import { constantRoute } from './routes';

// 创建路由器
const router = createRouter({
  // 路由模式为hash模式
  history: createWebHashHistory(),
  routes: constantRoute,
  // 路由切换时滚动行为
  scrollBehavior() {
    return { left: 0, top: 0 };
  },
});

export default router;

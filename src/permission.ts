// 路由鉴权
import router from '@/router';
// 进度条
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
// userStore
import pinia from './store';
import useUserStore from './store/modules/user';
const userStore = useUserStore(pinia);
import setting from './setting';

NProgress.configure({ showSpinner: false }); // 进度条配置

// 全局前置守卫
router.beforeEach(async (to: any, from: any, next: any) => {
  /* 
    to: 想要访问的目标路由
    from: 当前导航正要离开的路由
    next: 路由放行函数
    */
  document.title = setting.title + '-' + to.meta.title; // 动态设置页面标题 这里加到后置守卫可能更好一些
  NProgress.start(); // 开启进度条
  const token = userStore.token;
  const username = userStore.username;
  // console.log(to);
  // console.log(token, username);
  if (token) {
    // 用户已登录
    if (to.path === '/login') {
      next({ path: '/' });
    } else {
      // 校验用户信息是否存在
      if (username) {
        next();
      } else {
        // 获取用户信息
        try {
          await userStore.getUserInfo();
          next();
        } catch (error) {
          userStore.logout();
          next({ path: '/login', query: { redirect: to.path } });
        }
      }
      // 校验用户是否有访问权限
      // const hasPermission = userStore.hasPermission(to.meta.roles);
      // if (hasPermission) {
      //   next();
      // } else {
      //   next({ path: '/404' });
      // }
    }
  } else {
    // 用户未登录
    if (to.path === '/login') {
      next();
    } else {
      next({ path: '/login', query: { redirect: to.path } });
    }
  }
});

// 全局后置守卫
router.afterEach((to: any, from: any) => {
  console.log('全局后置钩子');
  NProgress.done(); // 关闭进度条
});

// 第一个问题 任意路由切换实现进度条业务 -- nprogress
// 第二个问题 路由鉴权 -- 路由组件访问权限的设置
//    用户未登录 跳转到登录页面
//    用户已登录 访问任意路由
//    用户已登录 访问无权限路由 跳转到404页面

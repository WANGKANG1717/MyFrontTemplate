import pinia from '@/store';
import useUserStore from '@/store/modules/user.ts';
const userStore = useUserStore(pinia);
export const hasButton = (app: any) => {
  // 封装按钮权限自定义指令
  app.directive('has', {
    mounted(el: any, options: any) {
      if (!userStore.buttons.includes(options.value)) {
        el.parentNode.removeChild(el); // 从父结点中将本身移除掉
      }
    },
  });
};

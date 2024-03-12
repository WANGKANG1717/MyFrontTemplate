import { reqLogin } from '@/api/user/user';
import { loginForm, loginResponseData } from './../../api/user/type';

// 创建用户相关的小仓库
import { defineStore } from 'pinia';
import { UserState } from './types/types';
import { constantRoute } from '@/router/routes';

const useUserStore = defineStore('User', {
  state: (): UserState => {
    return {
      token: localStorage.getItem('token') || '', // 用户登录后的token
      menuRoutes: constantRoute,
    };
  },
  getters: {},
  actions: {
    async userLogin(loginForm: loginForm) {
      const result: loginResponseData = await reqLogin(loginForm);
      if (result.code === 200) {
        this.token = result.data.token as string; // 保存token到state中
        localStorage.setItem('token', result.data.token as string);
        return 'login success';
      } else {
        return Promise.reject(result.data.message);
      }
    },
  },
});

export default useUserStore;

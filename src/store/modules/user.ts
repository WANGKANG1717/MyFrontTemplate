import { reqLogin, reqUserInfo } from '@/api/user/user';
import { loginForm, loginResponseData } from './../../api/user/type';

// 创建用户相关的小仓库
import { defineStore } from 'pinia';
import { UserState } from './types/types';
import { constantRoute } from '@/router/routes';
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN } from '@/utils/token';

const useUserStore = defineStore('User', {
  state: (): UserState => {
    return {
      token: GET_TOKEN() || '', // 用户登录后的token
      menuRoutes: constantRoute, // 菜单路由
      username: '', // 用户名
      avatar: '', // 用户头像
    };
  },
  getters: {},
  actions: {
    // 登录
    async userLogin(loginForm: loginForm) {
      const result: loginResponseData = await reqLogin(loginForm);
      if (result.code === 200) {
        SET_TOKEN(result.data.token as string); // 保存token到本地存储
        return 'login success';
      } else {
        return Promise.reject(result.data.message);
      }
    },
    // 获取用户信息
    async getUserInfo() {
      const result = await reqUserInfo();
      if (result.code === 200) {
        this.username = result.data.checkUser.username;
        this.avatar = result.data.checkUser.avatar;
        return 'ok';
      } else {
        // return Promise.reject(result.data.message);
        return Promise.reject('获取用户信息失败');
      }
    },
    logout() {
      this.token = '';
      this.username = '';
      this.avatar = '';
      REMOVE_TOKEN();
    },
  },
});

export default useUserStore;

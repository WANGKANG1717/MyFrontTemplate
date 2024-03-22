import { reqLogin, reqUserInfo, reqLogout } from '@/api/user/user';
// 创建用户相关的小仓库
import { defineStore } from 'pinia';
import { constantRoute } from '@/router/routes';
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN } from '@/utils/token';
import { Ref, ref } from 'vue';
import {
  LoginFormData,
  LoginResponseData,
  UserInfoResponseData,
} from '@/api/user/type';

/* 
由于使用选项式pinia存在一些小问题，有事重构成组合式pinia
*/
const useUserStore = defineStore('User', () => {
  const token = ref(GET_TOKEN()); // 用户登录后的token
  const username = ref(''); // 用户名
  const avatar = ref(''); // 用户头像
  const menuRoutes = ref(constantRoute); // 菜单路由
  const routes: Ref<string[]> = ref([]); // 动态路由
  const buttons: Ref<string[]> = ref([]); // 按钮权限
  const roles: Ref<string[]> = ref([]); // 角色权限

  const userLogin = async (loginForm: LoginFormData) => {
    // console.log(loginForm);
    const result: LoginResponseData = await reqLogin(loginForm);
    if (result.code === 200) {
      SET_TOKEN(result.data as string); // 保存token到本地存储
      return 'login success';
    } else {
      return Promise.reject(result.data);
    }
  };
  // 获取用户信息
  const getUserInfo = async () => {
    const result: UserInfoResponseData = await reqUserInfo();
    if (result.code === 200) {
      username.value = result.data.name;
      avatar.value = result.data.avatar;
      routes.value = result.data.routes;
      buttons.value = result.data.buttons;
      roles.value = result.data.roles;
      menuRoutes.value = constantRoute;
      return 'ok';
    } else {
      // return Promise.reject(result.data.message);
      return Promise.reject(result.message);
    }
  };
  const logout = async () => {
    const resutlt: any = await reqLogout();
    if (resutlt.code === 200) {
      REMOVE_TOKEN();
      token.value = '';
      username.value = '';
      avatar.value = '';
      menuRoutes.value = [];
      routes.value = [];
      buttons.value = [];
      roles.value = [];
      return 'logout success';
    } else {
      return Promise.reject(resutlt.message);
    }
  };

  return {
    token,
    menuRoutes,
    username,
    avatar,
    routes,
    buttons,
    roles,
    userLogin,
    getUserInfo,
    logout,
  };
});

export default useUserStore;

/* 
import { reqLogin, reqUserInfo, reqLogout, reqGetMenu } from '@/api/user/user';
// 创建用户相关的小仓库
import { defineStore } from 'pinia';
import { UserState } from './types/types';
import { constantRoute } from '@/router/routes';
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN } from '@/utils/token';
import { ref } from 'vue'

const useUserStore = defineStore('User',()=> {
  const token = ref(GET_TOKEN()?? '') // 用户登录后的token
  const menuRoutes = ref(constantRoute) // 菜单路由
  const username = ref('') // 用户名
  const avatar = ref('')// 用户头像
  const routes = ref([]) // 动态路由
  const buttons = ref([]) // 按钮权限
  const roles = ref([]) // 角色权限
  state: (): UserState => {
    return {
      token: GET_TOKEN() ?? '', // 用户登录后的token
      menuRoutes: constantRoute, // 菜单路由
      username: '', // 用户名
      avatar: '', // 用户头像
      routes: [], // 动态路由
      buttons: [], // 按钮权限
      roles: [], // 角色权限
    };
  },
  getters: {},
  actions: {
    // 登录
    async userLogin(loginForm: any) {
      // console.log(loginForm);
      const result: any = await reqLogin(loginForm);
      if (result.code === 200) {
        SET_TOKEN(result.data as string); // 保存token到本地存储
        return 'login success';
      } else {
        return Promise.reject(result.data);
      }
    },
    // 获取用户信息
    async getUserInfo() {
      const result = await reqUserInfo();
      if (result.code === 200) {
        this.username = result.data.name;
        this.avatar = result.data.avatar;
        this.routes = result.data.routes;
        this.buttons = result.data.buttons;
        this.roles = result.data.roles;
        return 'ok';
      } else {
        // return Promise.reject(result.data.message);
        return Promise.reject(result.message);
      }
    },
    async logout() {
      await reqLogout();
      REMOVE_TOKEN();
      this.token = '';
      this.username = '';
      this.avatar = '';
      this.routess = [];
      this.buttons = [];
      this.roles = [];
    },
  },
});

export default useUserStore;

*/

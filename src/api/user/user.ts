//统一管理用户相关的接口
import request from '@/utils/request';
import { LoginFormData, LoginResponseData, UserInfoResponseData } from './type';

const URL_PREFIX = import.meta.env.VITE_PROXY_PREFIX;

// 请求地址
enum Api {
  LOGIN_URL = '/admin/acl/index/login',
  USERINFO_URL = '/admin/acl/index/info',
  LOGOUT_URL = '/admin/acl/index/logout',
  MENU_URL = '/admin/acl/index/menu',
}

// 接口
export const reqLogin = (data: LoginFormData) =>
  request.post<any, LoginResponseData>(URL_PREFIX + Api.LOGIN_URL, data);

// 获取用户信息
export const reqUserInfo = () =>
  request.get<any, UserInfoResponseData>(URL_PREFIX + Api.USERINFO_URL);

// 退出登录
export const reqLogout = () =>
  request.post<any, any>(URL_PREFIX + Api.LOGOUT_URL);

// 获取菜单
export const reqGetMenu = () =>
  request.get<any, any>(URL_PREFIX + Api.MENU_URL);

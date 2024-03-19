// 封装和处理token相关的函数

// 设置token
export const SET_TOKEN = (token: string) => {
  localStorage.setItem('token', token);
};

// 获取token
export const GET_TOKEN = () => {
  return localStorage.getItem('token') ?? '';
};

// 移除token
export const REMOVE_TOKEN = () => {
  localStorage.removeItem('token');
};

// 封装和处理darkMode相关的函数

export const SET_DARK_MODE = (darkMode: boolean) => {
  localStorage.setItem('darkMode', String(darkMode));
};

export const GET_DARK_MODE = (): boolean => {
  const val = localStorage.getItem('darkMode');
  if (val && 'true' === val) {
    return true;
  } else {
    return false;
  }
};

export const REMOVE_DARK_MODE = () => {
  localStorage.removeItem('darkMode');
};

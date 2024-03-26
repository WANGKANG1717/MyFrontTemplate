export const SET_THEME_COLOR = (themeColor: string) => {
  localStorage.setItem('themeColor', themeColor);
};

export const GET_THEME_COLOR = (): string => {
  return localStorage.getItem('themeColor') ?? '';
};

export const REMOVE_THEME_COLOR = () => {
  localStorage.removeItem('themeColor');
};

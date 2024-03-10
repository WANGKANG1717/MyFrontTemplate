const getTime = () => {
  let message = '';
  const hours = new Date().getHours();
  if (hours < 6) {
    message = '凌晨';
  } else if (hours < 9) {
    message = '早上';
  } else if (hours < 12) {
    message = '上午';
  } else if (hours < 14) {
    message = '中午';
  } else if (hours < 17) {
    message = '下午';
  } else if (hours < 19) {
    message = '傍晚';
  } else if (hours < 22) {
    message = '晚上';
  } else {
    message = '深夜';
  }
  return message;
};

export default getTime;

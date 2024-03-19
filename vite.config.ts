import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import { viteMockServe } from 'vite-plugin-mock';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  console.log('command:', command);
  console.log('mode:', mode);
  // 获取各种环境下的环境变量
  const env = loadEnv(mode, process.cwd());
  console.log('env:', env);
  console.log('VITE_PROXY_PREFIX:', new RegExp('^\\' + env.VITE_PROXY_PREFIX));
  console.log('VITE_PROXY_PREFIX:', new RegExp('^' + env.VITE_PROXY_PREFIX));
  console.log('VITE_SERVER_HOST:', env.VITE_SERVER_HOST);
  // console.log('VITE_SERVER_PORT:', env.VITE_SERVER_PORT);
  // console.log('target', env.VITE_SERVER_HOST + ':' + env.VITE_SERVER_PORT);
  return {
    plugins: [
      vue(),
      createSvgIconsPlugin({
        // Specify the icon folder to be cached
        iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
        // Specify symbolId format
        symbolId: 'icon-[dir]-[name]',
      }),
      viteMockServe({
        enable: command === 'serve',
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve('./src'), // 相对路径别名配置，使用@代替src
      },
    },
    // scss全局变量配置
    css: {
      preprocessorOptions: {
        scss: {
          javascriptEnabled: true,
          additionalData: '@import "./src/styles/variable.scss";', // ;不要忘记，不然会报错!
        },
      },
    },
    // 跨域配置
    server: {
      proxy: {
        [env.VITE_PROXY_PREFIX]: {
          target: env.VITE_SERVER_HOST,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          bypass(req, res, options: any) {
            const proxyURL = options.target + options.rewrite(req.url);
            console.log('proxyURL', proxyURL);
            res.setHeader('x-req-proxyURL', proxyURL); // 设置响应头可以看到
          },
        },
      },
    },
  };
});

import Vue from 'vue'
import App from './App.vue'
import router from './router'

import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import axios from 'axios';

Vue.use(ElementUI);

Vue.config.productionTip = false

axios.defaults.baseURL = 'http://localhost:8080';
axios.defaults.withCredentials = true;

// 添加请求拦截器
axios.interceptors.request.use(
  (config) => {
    // 从 localStorage 中获取 token
    const token = localStorage.getItem('jwt_token');
    if (token) {
      // 在请求头中添加 token 字段
      config.headers.token = token;
    }
    return config;
  },
  (error) => {
    // 请求错误处理
    return Promise.reject(error);
  }
);

// 添加响应拦截器
axios.interceptors.response.use(
  (response) => {
    // 正常响应，直接返回
    return response;
  },
  (error) => {
    // 检查是否有响应
    if (error.response) {
      const { data, status } = error.response;

      // 如果状态码为 401 或 msg 为 "NOT_LOGIN"，跳转到登录页面
      if (status === 401 || (data && data.msg === 'NOT_LOGIN')) {
        localStorage.removeItem('jwt token'); // 清除本地存储的 token
        router.push('/login'); // 使用 Vue Router 跳转到登录页面
      } else {
        console.error('请求错误：', data || error.message);
      }
    } else {
      console.error('网络错误或后端未响应：', error.message);
    }

    // 将错误继续抛出，便于后续处理
    return Promise.reject(error);
  }
);

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')

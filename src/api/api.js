import axios from 'axios';

// 创建axios实例
const axiosInstance = axios.create({
    baseURL: 'http://114.132.175.147:8100', // 设置服务端地址
    timeout: 5000 // 设置请求超时时间
});

const api = {
    // 此处定义所有与服务端接口的对接函数

    // 账号注册接口
    async register(username, password, avatarUrl, role, storeName) {
        const formData = new FormData();
        formData.append('name', username);
        formData.append('password', password);
        formData.append('imagePath', avatarUrl);
        formData.append('role', Number(role));
        if (role == '2') {
            formData.append('storeName', storeName);
        }
        const response = await axiosInstance.post('/order-account/register', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    // 账号登录接口
    async login(username, password, role) {
        const formData = new FormData();
        formData.append('name', username);
        formData.append('password', password);
        formData.append('role', Number(role));
        const response = await axiosInstance.post('/order-account/login', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },

    // 账号登录接口
    async getUserInfo(token) {
        const response = await axiosInstance.get('/order-account/info', {
            headers: {
                'Content-Type': 'application/json',
                'token': token,
            }
        });
        return response.data;
    },



};

export default api;
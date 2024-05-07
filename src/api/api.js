import axios from 'axios';
import { useUserStore } from '@/store/userStore';

// 创建axios实例
const axiosInstance = axios.create({
    baseURL: 'http://114.132.175.147:8100', // 设置基本URL
    timeout: 5000 // 设置请求超时时间
});

// 请求拦截器
axiosInstance.interceptors.request.use(
    config => {
        // 在发送请求之前做一些处理，例如添加认证信息、设置请求头等
        const userStore = useUserStore();
        const token = userStore.token;
        if (typeof token === 'string' && token.length > 0) {
            config.headers.token = token;
        }
        return config;
    },
    error => {
        // 处理请求错误
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
);


const api = {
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

    async getUserInfo(token) {
        const response = await axiosInstance.get('/order-account/info', {
            headers: {
                'Content-Type': 'application/json',
                'token': token,
            }
        });
        return response.data;
    },

    /**
     * 
     * @param {*} username 账号名称（登录时使用）
     * @param {*} avatarUrl 账号头像链接
     * @returns 
     */
    async editUserInfo(username, avatarUrl) {
        const formData = new FormData();
        if (username != null && username != '') {
            formData.append('name', username);
        }
        if (avatarUrl != null && avatarUrl != '') {
            formData.append('imagePath', avatarUrl);
        }
        const response = await axiosInstance.put('/order-account/edit', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },

    async uploadFile(file) {
        // 文件服务器地址
        const fileHost = 'http://114.132.175.147:8081';
        const formData = new FormData();
        formData.append('file', file);
        const rsp = await axiosInstance.post('/order-account/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        // console.log('上传结果', rsp.data);
        if (rsp.data.code == 200) {
            return fileHost + rsp.data.data;
        }
        return null;
    },
    // 添加商品分类
    async addGoodsSpec(name, sort) {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('sort', Number(sort));
        const response = await axiosInstance.post('/order-goods-specs/add', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 删除商品分类
    async deleteGoodsSpec(specId) {
        const formData = new FormData();
        const response = await axiosInstance.delete('/order-goods-specs/' + specId, formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 修改商品分类信息
    async editGoodsSpec(id, name, sort) {
        const formData = new FormData();
        formData.append('specsId', Number(id));
        formData.append('name', name);
        formData.append('sort', Number(sort));
        const response = await axiosInstance.put('/order-goods-specs/edit', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 拉取商品分类数据
    async getGoodsSpecs() {
        const response = await axiosInstance.get('/order-goods-specs/list', {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 拉取商铺信息
    async getStoreInfo() {
        const response = await axiosInstance.get('/order-store/info', {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 修改商铺信息
    async editStoreInfo(name, imageUrl) {
        const formData = new FormData();
        if (name != null && name != '') {
            formData.append('name', name);
        }
        if (imageUrl != null && imageUrl != '') {
            formData.append('imagePath', imageUrl);
        }
        const response = await axiosInstance.put('/order-store/edit', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 修改商铺营业状态
    async udpateStoreStatus(isOnline) {
        const formData = new FormData();
        formData.append('status', isOnline ? 1 : 0);
        const response = await axiosInstance.post('/order-store/status', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 增加商品
    async addGoods(specId, name, sort, price, imageUrl, status) {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('sort', Number(sort));
        formData.append('price', price);
        formData.append('imagePath', imageUrl);
        formData.append('sale', Number(status));
        formData.append('specsId', Number(specId));
        const response = await axiosInstance.post('order-goods/add', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 删除商品
    async deleteGoods(goodsId) {
        const formData = new FormData();
        const response = await axiosInstance.delete('/order-goods/' + goodsId, formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 修改商品
    async editGoods(goodsId, name, sort, price, imageUrl, status) {
        const formData = new FormData();
        formData.append('goodsId', Number(goodsId));
        formData.append('name', name);
        formData.append('sort', Number(sort));
        formData.append('price', price);
        formData.append('imagePath', imageUrl);
        formData.append('sale', Number(status));
        const response = await axiosInstance.put('/order-goods/edit', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 拉取商品列表
    async getGoodsList(specId) {
        const response = await axiosInstance.get('/order-goods/list?specsId=' + specId, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 拉取店铺商品数据
    async getStoreList() {
        const response = await axiosInstance.get('/order-store/list', {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 根据店铺id拉取店铺信息
    async getStoreInfoByStoreId(storeId) {
        const response = await axiosInstance.get('/order-store/' + storeId, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 获取指定商铺内的商品数据
    async getGoodsListInStore(storeId) {
        const response = await axiosInstance.get('/order-store/goods?storeId=' + storeId, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 获取指定商铺内的购物车数据
    async getCartContentInStore(storeId) {
        const response = await axiosInstance.get('/order-cart/list?storeId=' + storeId, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 往购物车添加商品
    async addGoodsToShoppingCart(goodsId, count) {
        const formData = new FormData();
        formData.append('goodsId', Number(goodsId));
        formData.append('number', Number(count));
        const response = await axiosInstance.post('/order-cart/add', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 从购物车删除商品
    async deleteGoodsFromShoppingCart(cartId) {
        const formData = new FormData();
        const response = await axiosInstance.delete('/order-cart/' + cartId, formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 清空指定商店的购物车
    async clearShoppingCart(storeId) {
        const formData = new FormData();
        const response = await axiosInstance.delete('/order-cart/all/' + storeId, formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 在商店内创建订单
    async createStoreOrder(storeId) {
        const formData = new FormData();
        formData.append('storeId', Number(storeId));
        const response = await axiosInstance.post('/order-record/create', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 拉取顾客的订单列表
    async getCustomerOrderList() {
        const response = await axiosInstance.get('/order-record/list', {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 支付订单
    async payOrder(orderId) {
        const formData = new FormData();
        formData.append('recordId', Number(orderId));
        const response = await axiosInstance.post('/order-record/pay', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
    // 拉取商铺的订单列表
    async getSellerOrderList() {
        const response = await axiosInstance.get('/order-record/store/list', {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    },
    // 完成订单上菜
    async deliverOrder(recordId) {
        const formData = new FormData();
        formData.append('recordId', Number(recordId));
        const response = await axiosInstance.post('/order-record/done', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },
};

export default api;
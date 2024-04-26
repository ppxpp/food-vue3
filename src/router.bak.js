import { createRouter, createWebHashHistory } from 'vue-router'
import userStore from '@/store/loginMock.js';

import Login from '@/components/account/Login.vue';
import Register from '@/components/account/Register.vue';
import Customer from '@/components/customer/Customer.vue';
import Store from '@/components/customer/Store.vue';
import Goods from '@/components/customer/Goods.vue';
import Order from '@/components/customer/Order.vue';
import Account from '@/components/account/Account.vue';

// TODO: 添加路由配置
const router = createRouter({
   history: createWebHashHistory(),
   routes: [
      { path: '/', component: Customer },
   ],
});

// TODO: 配置导航守卫
router.beforeEach((to, from, next) => {
   next();
})

export default router;
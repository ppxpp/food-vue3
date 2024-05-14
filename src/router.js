import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '@/store/userStore';
import userStore from '@/store/loginMock.js';
import Login from '@/components/account/Login.vue';
import Register from '@/components/account/Register.vue';
import Customer from '@/components/customer/Customer.vue';
import Store from '@/components/customer/Store.vue';
import Goods from '@/components/customer/Goods.vue';
import Order from '@/components/customer/Order.vue';
import Account from '@/components/account/Account.vue';

const router = createRouter({
   history: createWebHashHistory(),
   routes: [
      {
         path: '/',
         component: Customer,
         children: [
            { path: '', component: Store },
            { path: 'store', component: Store },
            { path: 'store/:storeId', component: Goods },
            { path: 'order', component: Order },
            { path: 'account', component: Account },
         ]
      },
      { path: '/login', component: Login },
      { path: '/register', component: Register },
   ]
});

router.beforeEach((to, from, next) => {
   console.log('toPath = ', to.path);
   // 暂时屏蔽导航守
   const userStore = useUserStore();
    const toPath = to.path;
    const hasLogin = userStore.isLogin;
    const isCustomer = userStore.isCustomer;
    const isSeller = !isCustomer;
   if (toPath == '/login' || toPath == '/register') {
      if (hasLogin) {
         next('/');
      } else {
         next();
      }
   } else if (toPath == '/') {
      if (hasLogin) {
         next();
      } else {
         next('/login');
      }
   } else {
      // 顾客页面
      if (hasLogin) {
         next();
      } else {
         next('/login');
      }
   }
})

export default router;
import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '@/store/userStore';

import Login from '@/components/account/Login.vue';
import Register from '@/components/account/Register.vue';
import Customer from '@/components/customer/Customer.vue';
import Store from '@/components/customer/Store.vue';
import Goods from '@/components/customer/Goods.vue';
import Order from '@/components/customer/Order.vue';
import Account from '@/components/account/Account.vue';
import Seller from '@/components/seller/Seller.vue';
import StoreManage from '@/components/seller/StoreManage.vue';
import SpecManage from '@/components/seller/SpecManage.vue';
import GoodsManage from '@/components/seller/GoodsManage.vue';
import OrderMange from '@/components/seller/OrderManage.vue';

/**
 * 如果在这里直接引入useUserStore会报错，这与pinia的注册时机相关
 * 参考：https://pinia.vuejs.org/core-concepts/outside-component-usage.html
 */
// const userStore = useUserStore();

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
      { 
         path: '/seller', 
         component: Seller,
         children: [
            { path: '', component: StoreManage },
            { path: 'store', component: StoreManage },
            { path: 'specs', component: SpecManage },
            { path: 'goods', component: GoodsManage },
            { path: 'order', component: OrderMange },
            { path: 'account', component: Account },
         ]
      },
   ]
});

router.beforeEach((to, from, next) => {
   const userStore = useUserStore();
   const toPath = to.path;
   const hasLogin = userStore.token != null && userStore.token != undefined && userStore.token != ''; 
   const isCustomer = userStore.role != null && userStore.role != undefined && Number(userStore.role) == 1;
   const isSeller = !isCustomer;
   console.log('toPath = ', to.path, ', isCustomer = ', isCustomer);
   if (toPath.startsWith('/seller')) {
      if (hasLogin) {
         if (isSeller) {
            next();
         } else {
            next('/');
         }
      } else {
         next('/login');
      }
   } else if (toPath == '/login' || toPath == '/register') {
      if (hasLogin) {
         next('/');
      } else {
         next();
      }
   } else if (toPath == '/') {
      if (hasLogin) {
         if (isCustomer) {
            next();
         } else {
            next('/seller');
         }
      } else {
         next('/login');
      }
   } else {
      // 顾客页面
      if (hasLogin) {
         if (isCustomer) {
            next();
         } else {
            next('/seller');
         }
      } else {
         next('/login');
      }
   }
})

export default router;
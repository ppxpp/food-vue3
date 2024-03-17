import { createRouter, createWebHashHistory } from 'vue-router'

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
            { path: 'Account', component: Account },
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
   console.log('toPath = ', to.path);
   // 暂时屏蔽导航守卫逻辑
   if (true) {
      next();
      return;
   }
   const toPath = to.path;
   const hasLogin = true; 
   const isCustomer = false;
   const isSeller = !isCustomer;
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
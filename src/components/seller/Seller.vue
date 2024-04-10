<script setup>
import SideNav from '@/components/common/SideNav.vue';
// 定义导航列表数据
const sideNavItems = [
    {
        label: '商铺管理', to: '/seller/store', checkActive: (routePath) => {
            return routePath == '/seller' || routePath.includes('/seller/store');
        },
    },
    { label: '分类管理', to: '/seller/specs', },
    { label: '商品管理', to: '/seller/goods', },
    { label: '订单管理', to: '/seller/order', },
    { label: '账号管理', to: '/seller/account', },
]
</script>
<template>
    <div class="root-1-container">
        <div class="container">
            <div class="d-flex mt-4">
                <SideNav class="flex-shrink-0" :items="sideNavItems"></SideNav>
                <div class="flex-grow-1">
                    <router-view></router-view>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped></style>
<script setup>
import SideNav from '@/components/common/SideNav.vue';
// 定义导航列表数据
const sideNavItems = [
    {
        label: '在线订餐', to: '/store', checkActive: (routePath) => {
            return routePath == '/' || routePath.includes('/store');
        },
    },
    { label: '订单管理', to: '/order', },
    { label: '账号管理', to: '/account', },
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
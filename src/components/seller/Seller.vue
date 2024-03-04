<script setup>

</script>
<template>
    <p>商户页</p>
    <div>
        <ul>
            <li><router-link to="/seller/store">商铺管理</router-link></li>
            <li><router-link to="/seller/specs">分类管理</router-link></li>
            <li><router-link to="/seller/goods">商品管理</router-link></li>
            <li><router-link to="/seller/order">订单管理（商户）</router-link></li>
            <li><router-link to="/seller/account">账号管理</router-link></li>
        </ul>
    </div>
    <div>
        <router-view></router-view>
    </div>
</template>
<style scoped>
</style>
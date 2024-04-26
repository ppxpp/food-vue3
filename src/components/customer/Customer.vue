<script setup>
</script>
<template>
    <div>
        <ul>
            <li><router-link to="/store">在线订餐</router-link></li>
            <li><router-link to="/order">订单管理</router-link></li>
            <li><router-link to="/account">账号管理</router-link></li>
        </ul>
        <router-view></router-view>
    </div>
</template>
<style scoped></style>
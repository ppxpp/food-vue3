<template>
    <div class="header">
        <div>
            <router-link to="/login">登录</router-link>
        </div>
        /
        <div>
            <router-link to="/register">注册</router-link>
        </div>
    </div>
</template>
<style scoped>
.header {
    border: solid 1px red;
    height: 50px;
    display: flex;
    align-items: center;
}
</style>
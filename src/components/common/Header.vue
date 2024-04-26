<script setup>
import userStore from '@/store/loginMock.js';
import { useRouter } from 'vue-router';

const router = useRouter();

function logout() {
    userStore.logout();
    router.go('/');
}

</script>
<template>
    <div class="header">
        <div v-if="!userStore.hasLogin()">
            <router-link to="/login">登录</router-link>
            /
            <router-link to="/register">注册</router-link>
        </div>
        <div v-else>
            <img :src="userStore.avatarUrl()" alt="头像" style="width: 30px; height: 30px;"/>
            {{ userStore.username() }}
            <button @click="logout">退出</button>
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
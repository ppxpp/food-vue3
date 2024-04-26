<script setup>
import userStore from '@/store/loginMock.js';
import { useRouter } from 'vue-router';

const router = useRouter();

// 模拟登录过程
function login() {
    const avatarUrl = 'http://img.duoziwang.com/2021/01/1618559294140348.jpg';
    userStore.login('张三', avatarUrl);
    router.go(0);
}

</script>
<template>
    <div>
        <p>这是登录页</p>
        <div>
            <router-link to="/register">去注册</router-link>
        </div>
        <button @click="login">模拟顾客登录</button>
    </div>
</template>
<style scoped></style>
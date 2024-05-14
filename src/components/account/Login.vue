<script setup>
import userStore from '@/store/loginMock.js';
import { useRouter } from 'vue-router';

const router = useRouter();


function login() {
    const avatarUrl = 'http://img.duoziwang.com/2021/01/1618559294140348.jpg';
    userStore.login('张三', avatarUrl);
    router.go(0);
}

</script>
<template>
    <div class="root-1-container page-bg">
        <div class="container">
            <div class="row justify-content-end" style="margin-top: 50px;">
                <div class="col-7 login-panel">
                    <div>这是登录页这是登录页2</div>
                    <div>
                        <router-link to="/register">去注册</router-link>
                    </div>
                    <button @click="login">模拟顾客登录</button>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
.page-bg {
    background: url(https://pic.616pic.com/bg_w1180/00/13/29/1gMWcjRFKQ.jpg) no-repeat #F4F4F4;
    background-size: cover;
}

.login-panel {
    background-color: white;
    border-radius: 3px;
    padding: 5px;
}
</style>
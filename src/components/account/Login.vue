<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();


function loginCustomer() {
    router.push('/');
}

function loginSeller() {
    router.push('/seller');
}

</script>
<template>
    <div>
        <p>这是登录页</p>
        <div>
            <router-link to="/register">去注册</router-link>
        </div>
        <button @click="loginCustomer">模拟顾客登录</button>
        <button @click="loginSeller">模拟商户登录</button>
    </div>
</template>
<style scoped>
</style>
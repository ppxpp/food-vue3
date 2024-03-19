<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/userStore';

const router = useRouter();
const userStore = useUserStore();
const hasLogin =  computed(() => userStore.isLogin);
const avatarUrl = computed(() => userStore.avatarUrl);
const userName = computed(() => userStore.username);

function logout() {
    userStore.logout();
    router.go(0);
}

</script>
<template>
    <!-- 根容器，撑满屏幕宽度 -->
    <div class="container-fluid header-bg header-shadow">
        <!-- 内容宽度 -->
        <div class="container">
            <!-- 使用align-items-center使容器内元素垂直居中，此时需要指定容器的高度 -->
            <div class="row align-items-center" style="height: 50px;">
                <div class="col-4">
                    <router-link to="/" class="header-menu">首页</router-link>
                </div>
                <!-- 
                    d-flex:让容器的子元素水平布局
                    justify-content-end:让容器的子元素从右开始布局
                 -->
                <div class="col-6 offset-2 d-flex justify-content-end">
                    <div v-if="!hasLogin" class="d-flex" style="color: var(--menu-text-color);">
                        <div>
                            <router-link to="/login" class="header-menu">登录</router-link>
                        </div>
                        /
                        <div>
                            <router-link to="/register" class="header-menu">注册</router-link>
                        </div>
                    </div>
                    <div v-else class="d-flex align-items-center">
                        <router-link to="/account" class="header-menu">
                            <div class="d-flex align-items-center">
                                <img :src="avatarUrl" alt="头像" class="avatar-img rounded-circle"/>
                                <div class="ms-2 text-truncate" style="max-width: 100px;">{{ userName }}</div>
                            </div>
                        </router-link>
                        <button @click.prevent="logout" class="logout-btn">退出</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>

.header-bg {
    background-color: var(--primary-color);
}

.header-shadow {
    z-index: 99; /**保证阴影不被底部的元素覆盖 */
    box-shadow: 0px 8px 6px -6px rgba(255, 255, 255, 1);
}

.header-menu {
    color: var(--menu-text-color);
    text-wrap: nowrap; /** 禁止换行 */
    text-decoration: none;
}

.header-menu:hover {
    color: var(--menu-text-color-hover);
}

.avatar-img {
    width: 35px; 
    height: 35px; 
}
.logout-btn {
    background: none;
    border: 1px solid #0000001f;
    background-color: #0000001f;
    border-radius: 3px;
    color: var(--menu-text-color);
    height: 26px;
    padding-left: 15px;
    padding-right: 15px;
    margin-left: 10px;
    font-size: 15px;
    text-wrap: nowrap;
}

.logout-btn:hover {
    background-color: var(--primary-color);
    color:white;
}
</style>
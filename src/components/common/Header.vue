<script setup>
import { ref } from 'vue';

const hasLogin = ref(false);
const isCustomer = ref(false);
const avatarUrl = "https://pic2.zhimg.com/v2-4931987fac082f24a8ee95e19d1f2df9_r.jpg";

</script>
<template>
    <!-- 根容器，撑满屏幕宽度 -->
    <div class="container-fluid header-bg header-shadow">
        <!-- 内容宽度 -->
        <div class="container">
            <!-- 使用align-items-center使容器内元素垂直居中，此时需要指定容器的高度 -->
            <div class="row align-items-center" style="height: 50px;">
                <div class="col-4 d-flex">
                    <div>
                        <router-link to="/" class="header-menu header-nav-item">首页</router-link>
                    </div>
                </div>
                <!-- 
                    d-flex:让容器的子元素水平布局
                    justify-content-end:让容器的子元素从右开始布局
                 -->
                <div class="col-6 offset-2 d-flex justify-content-end">
                    <div v-if="hasLogin" class="d-flex" style="color: var(--menu-text-color);">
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
                                <div style="margin-left: 10px;">用户名</div>
                            </div>
                        </router-link>
                        <button class="logout-btn">退出</button>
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

.header-nav-item {
    padding-left: 5px;
    padding-right: 5px;
}

.avatar-img {
    width: 35px; 
    height: 35px; 
    font-size: 10px;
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
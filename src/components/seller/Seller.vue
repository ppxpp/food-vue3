<script setup>

</script>
<template>
    <div class="root-1-container">
        <div class="container">
            <div class="row" style="margin-top: 20px;">
                <div class="col-3">
                    <ul>
                        <li><router-link to="/seller/store">商铺管理</router-link></li>
                        <li><router-link to="/seller/specs">分类管理</router-link></li>
                        <li><router-link to="/seller/goods">商品管理</router-link></li>
                        <li><router-link to="/seller/order">订单管理（商户）</router-link></li>
                        <li><router-link to="/seller/account">账号管理</router-link></li>
                    </ul>
                </div>
                <div class="col-9">
                    <router-view></router-view>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
</style>
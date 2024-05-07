<script setup>
defineExpose({
    adjustGoodsToShoppingCart,
});

import { ref, onMounted, computed } from "vue";
import api from "@/api/api";
import { useRoute, useRouter } from 'vue-router';
import ConfirmView from "@/components/common/ConfirmView.vue";

const route = useRoute();
const router = useRouter();
const cartContentDiv = ref(null)
const isCartContentDivExpanded = ref(true);
const storeId = route.params.storeId;
const shoppingCart = ref([])
const clearShoppingCartState = ref({})

onMounted(() => {
    refreshShoppingCart();
})

const totalPrice = computed(() => {
    let price = 0;
    for (const goods of shoppingCart.value) {
        price += goods.countPrice;
    }
    return price;
});

async function refreshShoppingCart() {
    const rsp = await api.getCartContentInStore(storeId)
    if (rsp.code == 200) {
        shoppingCart.value = rsp.data;
    }
}

function toggleContentExpand() {
    const expand = isCartContentDivExpanded.value;
    if (expand) {
        cartContentDiv.value.classList.remove("expand");
    } else {
        cartContentDiv.value.classList.add("expand");
    }
    isCartContentDivExpanded.value = !expand;
}


async function adjustGoodsToShoppingCart(goodsId, diff) {
    // 检查购物车已有的数量
    const cart = shoppingCart.value.filter(cart => cart.id == goodsId);
    let count = 0;
    if (cart != undefined && cart.length > 0) {
        count = cart[0].number;
    }
    count += diff;
    if (count > 0) {
        await api.addGoodsToShoppingCart(goodsId, count);
    } else if (cart != undefined && cart.length > 0) {
        await api.deleteGoodsFromShoppingCart(cart[0].cartId);
    }
    await refreshShoppingCart();
}

function showClearShoppingcartDialog() {
    if (shoppingCart.value.length <= 0) {
        return;
    }
    clearShoppingCartState.value.showConfirm = true;
    clearShoppingCartState.value.onConfirm = async () => {
        clearShoppingCartState.value.showConfirm = false;
        const rsp = await api.clearShoppingCart(storeId);
        await refreshShoppingCart();
    }
    clearShoppingCartState.value.onCancel = () => {
        clearShoppingCartState.value.showConfirm = false;
    }
}

async function createOrder() {
    // 创建订单
    const rsp = await api.createStoreOrder(storeId);
    if (rsp.code != 200) {
        return;
    }
    // 清空商铺购物车
    await api.clearShoppingCart(storeId);
    // 跳转到订单页面
    router.push('/order');
}

</script>
<template>
    <div class="cart-container">
        <div class="rounded-top pt-2 pb-2 bg-danger fs-5">
            <button @click="toggleContentExpand" class="border-0 bg-transparent">
                <i v-if="isCartContentDivExpanded" class="ms-2 bi bi-caret-down text-white"></i>
                <i v-else class="ms-2 bi bi-caret-right text-white"></i>
            </button>
            <span class="ms-2 text-white">购物车</span>
            <button @click="showClearShoppingcartDialog" class="border-0 bg-transparent float-end me-3 ">
                <i class="bi bi-trash" style="color:#ffffffa0"></i>
            </button>
        </div>
        <div ref="cartContentDiv" id="cart-content"
            :class="['cart-content overflow-auto', isCartContentDivExpanded ? 'expand' : '']">
            <div v-for="goods in shoppingCart" :key="goods.cartId" class="d-flex p-1 border border-bottom ">
                <img style="width:50px; height: 50px; border-radius: 2px;" :src="goods.image">
                <div style="margin-left: 8px; margin-right: 8px; flex-grow: 1;">
                    <div style="color:#000000d0; font-size: 17px;">{{ goods.name }}</div>
                    <div style="display: flex; justify-content: space-between; width: 100%; margin-top: 4px;">
                        <div>
                            <span class="goods-price ">￥{{ goods.price }}元</span>
                        </div>
                        <div>
                            <button @click="adjustGoodsToShoppingCart(goods.id, -1)" class="border-0 bg-transparent">
                                <i class="bi bi-dash-circle"></i>
                            </button>
                            <span style="width: 30px;" class="d-inline-block text-center">{{ goods.number }}</span>
                            <button @click="adjustGoodsToShoppingCart(goods.id, 1)" class="border-0 bg-transparent">
                                <i class="bi bi-plus-circle"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="d-flex w-100">
            <div class="total-price flex-grow-1 h-100 ps-3">￥{{ totalPrice }}元</div>
            <button @click="createOrder" class="border-0 ps-3 pe-3 btn-create-order">去结算</button>
        </div>
    </div>
    <ConfirmView @onConfirm="clearShoppingCartState.onConfirm" @onCancel="clearShoppingCartState.onCancel"
        v-if="clearShoppingCartState.showConfirm" title="清空购物车" content="确认清空购物车吗？清除后需要重新添加商品"></ConfirmView>
</template>
<style scoped>
.cart-container {
    position: fixed;
    right: 10px;
    bottom: 0px;
    background-color: #f5f5f5;
    width: 300px;
}

.cart-content {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.25s ease-out;
}

.cart-content.expand {
    max-height: 600px;
    min-height: 100px;
}

.goods-price {
    color: var(--primary-color);
}

.total-price {
    background-color: #000000d0;
    line-height: 45px;
    color: white;
    font-size: 23px;
}

.btn-create-order {
    background-color: #ffcc00f0;
    color: #000000d0;
}
</style>
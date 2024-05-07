<script setup>
import { ref, onMounted } from 'vue';
import api from '@/api/api.js';
import LoadingView from '@/components/common/LoadingView.vue';
import EmptyView from '@/components/common/EmptyView.vue';
import ConfirmView from '@/components/common/ConfirmView.vue';

// 页面状态: loading->加载中，empty->无数据，content->内容显示
const pageStatus = ref('loading');
const orderList = ref([]);
const deliverStatus = ref({
    show: false,
});

onMounted(() => {
    loadOrder();
})

async function loadOrder() {
    pageStatus.value = 'loading';
    const rsp = await api.getSellerOrderList();
    if (rsp.code == 200 && rsp.data.length > 0) {
        orderList.value = rsp.data;
        pageStatus.value = 'content';
    } else {
        pageStatus.value = 'empty';
    }
}

async function showDeliverConfirm(order) {
    deliverStatus.value.show = true;
    deliverStatus.value.onCancel = () => {
        deliverStatus.value.show = false;
    }
    deliverStatus.value.onConfirm = () => {
        deliverOrder(order);
        deliverStatus.value.show = false;
    }
}

async function deliverOrder(order) {
    const rsp = await api.deliverOrder(order.recordId);
    if (rsp.code == 200) {
        loadOrder();
    }
}

</script>
<template>
    <LoadingView v-if="pageStatus == 'loading'"></LoadingView>
    <EmptyView v-if="pageStatus == 'empty'" content="暂无订单"></EmptyView>
    <div v-if="pageStatus == 'content'">
        <div v-for="order in orderList" class="mb-4 border border-top-0">
            <div class="d-flex ps-2 pe-2 pt-1 pb-1 justify-content-between header-container" style="min-width: 300px;">
                <div class="">
                    <span class="label">顾客: </span>
                    <span class="content">{{ order.customerName }}</span>
                </div>
                <div>
                    <span class="label">订单号: </span>
                    <span class="content">{{ order.sn }}</span>
                </div>
            </div>
            <div class="d-flex">
                <div class="flex-grow-1 mt-2 mb-2">
                    <div v-for="(goods, index) in order.recordGoodsList" :key="goods.name" class="ms-2 me-2">
                        <div class="d-flex align-items-center">
                            <img class="rounded" style="width:40px" :src='goods.image'>
                            <div class="ms-2 flex-grow-1 ">{{ goods.name }}</div>
                            <div class="me-4">x{{ goods.number }}</div>
                        </div>
                        <div v-if="index < order.recordGoodsList.length - 1" class="mt-2 mb-2 goods-divider"></div>
                    </div>
                </div>
                <div class="border border-top-0 border-bottom-0 text-center ps-3 pe-3 pt-2">
                    <div>￥{{ order.priceAll }}</div>
                    <div class="border border-start-0 border-end-0 border-bottom-0 "></div>
                    <div class="content">总价</div>
                </div>
                <div class="text-center p-3" style="width: 100px;">
                    <div v-if="order.payStatus == 0" class="primary-link">等待支付</div>
                    <button v-else-if="order.cuiSine == 0" @click="showDeliverConfirm(order)" class="primary-button">去上菜</button>
                    <div v-else>已完成</div>
                </div>
            </div>
        </div>
    </div>
    <ConfirmView v-if="deliverStatus.show" @onConfirm="deliverStatus.onConfirm" @onCancel="deliverStatus.onCancel" title="确认上菜" content="确认所有菜品都已送达顾客了吗？"></ConfirmView>
</template>
<style scoped>
.header-container {
    background-color: #dee2e6;
}
.label {
    font-size: 15px;
    color: #00000090;
}
.content {
    font-size: 15px;
    color: #000000d0;
}
.goods-divider{
    border-top: 1px dashed #dee2e6;
}
</style>
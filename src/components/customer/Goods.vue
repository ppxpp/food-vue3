<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '@/api/api';
import LoadingView from '@/components/common/LoadingView.vue';
import EmptyView from '@/components/common/EmptyView.vue';
import ShoppingCart from '@/components/customer/ShoppingCart.vue';

const route = useRoute();
// 页面状态: loading->加载中，content->数据展示,empty->空数据
const pageStatus = ref('loading');
const storeId = route.params.storeId;

const storeInfo = ref({});
const specList = ref([]);
const shoppingCartComponent = ref(null);


onMounted(() => {
    loadData();
})

async function loadData() {
    pageStatus.value = 'loading';
    // 拉取商铺信息
    const storeRsp = await api.getStoreInfoByStoreId(storeId);
    // console.log('storeRsp = ', storeRsp);
    if (storeRsp.code != 200) {
        // 拉取商铺信息失败
        pageStatus.value = 'empty';
        return;
    }
    storeInfo.value = storeRsp.data;
    // 拉取商铺内商品信息
    const goodsRsp = await api.getGoodsListInStore(storeId);
    console.log('goodsRsp = ', goodsRsp);
    // 清空无商品的分类
    specList.value = goodsRsp.data.filter(spec => spec.goodsList.length > 0);
    // for (let i = 0; i < specList.value.length; i++) {
    //     const goodsList = specList.value[i].goodsList;
    //     goodsList.forEach(goods => {
    //         goodsList.push(goods);
    //     });
    //     goodsList.forEach(goods => {
    //         goodsList.push(goods);
    //     });
    //     goodsList.forEach(goods => {
    //         goodsList.push(goods);
    //     });
    // }
    pageStatus.value = specList.value.length > 0 ? 'content' : 'empty';
}

async function addToShoppingCart(goods) {
    shoppingCartComponent.value.adjustGoodsToShoppingCart(goods.id, 1);
}

</script>
<template>
    <LoadingView v-if="pageStatus == 'loading'"></LoadingView>
    <EmptyView content="此店铺暂无数据" v-if="pageStatus == 'empty'"></EmptyView>
    <div v-if="pageStatus == 'content'">
        <div>
          <router-link to="/store" class="no-underline" style="color:#000000e0">所有店铺</router-link> >> {{ storeInfo.name }}
        </div>
        <div class="mb-5">
            <div v-for="spec in specList" :key="spec.specsId">
                <div class="h4 mt-4">
                    {{ spec.specsName }}
                </div>
                <div class="d-flex flex-wrap">
                    <div v-for="goods in spec.goodsList" :key="goods.id" class="goods-container">
                        <a target="_blank" :href="goods.image">
                            <img class="goods-image" :src="goods.image" alt="商品照片">
                        </a>
                        <div class="ps-2 pe-2  border">
                            <div class="fs-5 text-nowrap overflow-hidden" style="text-overflow: ellipsis;" :title="goods.name">
                                {{ goods.name }}
                            </div>
                            <div class="d-flex ">
                                <div class="price">
                                    ￥{{ goods.price }}
                                </div>
                                <div class="flex-grow-1"></div>
                                <div @click="addToShoppingCart(goods)" class="ic-cart" title="加入购物车">
                                    <i class="bi bi-cart3"></i>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
        <ShoppingCart ref="shoppingCartComponent"></ShoppingCart>
    </div>
</template>
<style scoped>
.goods-container {
    width: 142px;
    margin: 10px;
    border: solid 1px #00000010;
}

.goods-container:hover {
    background-color: #f8f9fa;
}

.goods-image {
    width: 140px;
    height: 140px;
}

.price {
    color: var(--primary-color-fade);
    font-size: 15px;
}

.ic-cart {
    color: var(--primary-color-fade);
    cursor: pointer;
}

.ic-cart:hover {
    color: var(--primary-color);
}
</style>
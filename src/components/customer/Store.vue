<script setup>
import { ref, onMounted, computed } from 'vue';
import api from '@/api/api';
import LoadingView from '@/components/common/LoadingView.vue';
import EmptyView from '@/components/common/EmptyView.vue';
import { useRouter } from 'vue-router';
// 路由实例
const router = useRouter();
// 页面状态,loading->加载中，content->内容，empty->空页面
const pageStatus = ref('loading');
const storeList = ref([]);

// 一页显示的商铺总数
const PAGE_SIZE = 60;
const curtPage = ref(0);
const totalPage = computed(() => {
    const storeCount = storeList.value.length;
    return (storeCount / PAGE_SIZE | 0) + (storeCount % PAGE_SIZE > 0 ? 1 : 0);
})
const pageRange = computed(() => {
    const curt = curtPage.value;
    const range = [curt];
    // 左边最多三页
    for (let i = 1; i <= 3; i++) {
        const page = curt - i;
        if (page >= 0) {
            range.unshift(page);
        }
    }
    // 右边最多三页
    for (let i = 1; i <= 3; i++) {
        const page = curt + i;
        console.log('totalPage.value = ', totalPage.value);
        if (page < totalPage.value) {
            range.push(page);
        }
    }
    return range;
})

onMounted(() => {
    loadStoreList();
})

const inPageStoreList = computed(() => {
    const start = curtPage.value * PAGE_SIZE;
    return storeList.value.slice(start, start + PAGE_SIZE);
})


async function loadStoreList() {
    pageStatus.value = 'loading';
    const rsp = await api.getStoreList();
    if (rsp.data == undefined || rsp.data.length <= 0) {
        pageStatus.value = 'empty';
        return;
    }
    storeList.value = rsp.data;
    // 在线的店铺排在前面
    storeList.value.sort((a, b) => {
        if (a.online == b.online) {
            return 0;
        } else if (a.online == 1 && b.online == 0) {
            return -1;
        } else {
            return 1;
        }
    });
    // console.log(storeList.value);
    pageStatus.value = 'content';
}

// 跳转到商铺详情
function goStore(store) {
    if (store.online == 1) {
        router.push('/store/' + store.id);
    }
}

</script>
<template>
    <LoadingView v-if="pageStatus == 'loading'"></LoadingView>
    <EmptyView content="暂无店铺数据" v-if="pageStatus == 'empty'"></EmptyView>
    <div v-if="pageStatus == 'content'">
        <div class="d-flex flex-wrap ">
            <div @click="goStore(store)" class="m-2 d-flex border store-container" v-for="store in inPageStoreList"
                :key="store.id">
                <img :class="['store-image', store.online ? '' : 'offline']" :src="store.img" alt="店铺照片" />
                <div class="ps-2 me-2" style="width:180px">
                    <div class="fw-bold mt-2 fs-6 text-nowrap">
                        {{ store.name != '' ? store.name : '无名小店' }}
                    </div>
                    <div :class="['mt-2 ps-1 pe-1 store-status', store.online ? '' : 'offline']">
                        {{ store.online ? '营业中' : '休息中' }}
                    </div>
                    <div class="update-time mt-3">
                        更新时间: {{ store.updateTime }}
                    </div>
                </div>
            </div>
        </div>
        <!-- 分页 -->
        <nav v-if="totalPage > 1" class="mt-4">
            <ul class="pagination justify-content-start">
                <li :class="['page-item', curtPage == 0 ? 'disabled' : '']"
                    @click="curtPage = Math.max(curtPage - 1, 0)">
                    <a class="page-link">&laquo; </a>
                </li>
                <li v-for="page in pageRange" :key="page" class="page-item" @click="curtPage = page">
                    <a :class="['page-link', page == curtPage ? 'active' : '']">{{ page + 1 }}</a>
                </li>
                <li :class="['page-item', curtPage == totalPage - 1 ? 'disabled' : '']"
                    @click="curtPage = Math.min(curtPage + 1, totalPage - 1)">
                    <a class="page-link">&raquo;</a>
                </li>
            </ul>
        </nav>
    </div>
</template>
<style scoped>
.store-container {
    height: 100px;
    cursor: pointer;
}

.store-container:hover {
    background-color: #f0f0f0;
}

.store-image {
    width: 98px;
    height: 98px;
}

.store-image.offline {
    filter: grayscale(100%);
}

.store-status {
    border-radius: 5px;
    background-color: #179b17f0;
    display: inline-block;
    font-size: 13px;
    color: white;
}

.store-status.offline {
    background-color: grey;
}

.update-time {
    font-size: 10px;
    color: #000000d0;
}

.page-item {
    cursor: pointer;
}

.page-link {
    color: #000000a0;
}

.page-link.active {
    background-color: var(--primary-color-fade);
    border-color: var(--primary-color-fade);
    color: white;
}
</style>
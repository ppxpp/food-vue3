<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { v4 as uuidv4 } from 'uuid';
import api from '@/api/api';
import LoadingView from '@/components/common/LoadingView.vue';
import EmptyView from '@/components/common/EmptyView.vue';
import ConfirmView from '@/components/common/ConfirmView.vue';
import GoodsEditorView from '@/components/seller/GoodsEditorView.vue';

// 页面状态：loading, content, empty
const pageStatus = ref('loading');
const route = useRoute();
// 当前所选的商品分类
const curtSpec = ref(null);
// 商品分类列表
const specList = ref(null);
// 当前分类下的商品列表
const goodsList = ref(null);
// 删除确认框状态
const deleteConfirmStatus = ref({});
// 商品编辑器状态
const goodsEditorState = ref({
    showEditor: false,
    goods: null,
});

// 监听当前所选商品分类的变化，一旦发生变化，重新加载数据
watch(curtSpec, async (newValue, oldValue) => {
    refreshData();
})

// 页面初始化完成后，加载数据
onMounted(async () => {
    refreshData();
});

// 加载页面数据
async function refreshData() {
    pageStatus.value = 'loading';
    // 获取商品分类列表
    if (specList.value == null || specList.value.length == 0) {
        specList.value = await loadSpecs();
    }
    if (specList.value == null || specList.value.length == 0) {
        pageStatus.value = 'empty';
        return;
    }
    // 选中一个分类作为当前激活的分类
    if (curtSpec.value == null) {
        const urlParams = new URLSearchParams(route.hash.substr(1));
        const specId = urlParams.get('specid');
        if (specId != undefined && specId != null && specId != '') {
            curtSpec.value = specList.value.find(item => item.id == specId);
        }
        if (curtSpec.value == null && specList.value.length > 0) {
            curtSpec.value = specList.value[0];
        }
    }
    // 加载此分类下的商品数据
    if (curtSpec.value != null) {
        goodsList.value = await loadGoods(curtSpec.value.id);
    }
    pageStatus.value = 'content';
}

// 加载分类数据，并按照sort字段排序
async function loadSpecs() {
    const rsp = await api.getGoodsSpecs();
    if (rsp.code != 200 || rsp.data.length == 0) {
        return null;
    }
    const data = rsp.data;
    data.sort((a, b) => { return a.sort - b.sort; })
    return data;
}

// 加载商品数据，并按照sort字段排序
async function loadGoods(specId) {
    const rsp = await api.getGoodsList(specId);
    if (rsp.code != 200) {
        return null;
    }
    return rsp.data;
}

// 拉起编辑商品弹窗
function showGoodsEditor(targetGoods) {
    if (targetGoods != null) {
        // 将服务端返回的字段key与GoodsEditor中定义的key对应起来
        targetGoods.imageUrl = targetGoods.image;
        targetGoods.status = targetGoods.sale;
    }
    goodsEditorState.value = {
        showEditor: true,
        goods: targetGoods,
        onCancel: () => {
            goodsEditorState.value.showEditor = false;
        },
        onConfirm: (goods) => {
            goodsEditorState.value.showEditor = false;
            if (targetGoods == null) {
                addGoods(curtSpec.value, goods);
            } else {
                editGoods(goods);
            }
        },
    };
}

// 添加商品
async function addGoods(spec, goods) {
    // 上传图片
    const croppedData = goods.croppedData;
    if (croppedData == null) {
        console.log('缺少商品图片');
        return;
    }
    const croppedFile = new File([croppedData], 'avatar_' + uuidv4() + '.jpg');
    const imageUrl = await api.uploadFile(croppedFile);
    if (imageUrl == null) {
        console.log('上传图片失败');
        return;
    }
    goods.imageUrl = imageUrl;
    const rsp = await api.addGoods(
        spec.id,
        goods.name,
        goods.sort,
        goods.price,
        goods.imageUrl,
        goods.status
    );
    refreshData();
}

// 修改商品信息
async function editGoods(goods) {
    // 如果有修改图片，则重新上传
    const croppedData = goods.croppedData;
    if (croppedData != null) {
        const croppedFile = new File([croppedData], 'avatar_' + uuidv4() + '.jpg');
        const imageUrl = await api.uploadFile(croppedFile);
        if (imageUrl == null) {
            console.log('上传图片失败');
            return;
        }
        goods.imageUrl = imageUrl;
    }
    const rsp = await api.editGoods(
        goods.id,
        goods.name,
        goods.sort,
        goods.price,
        goods.imageUrl,
        goods.status
    );
    refreshData();
}

// 拉起删除商品的确认弹窗
function showDeleteConfirmView(goods) {
    deleteConfirmStatus.value = {
        title: '删除商品',
        content: '确认删除「' + goods.name + '」吗？',
        showConfirmView: true,
        onConfirm: () => {
            deleteConfirmStatus.value.showConfirmView = false;
            deleteGoods(goods);
        },
        onCancel: () => {
            deleteConfirmStatus.value.showConfirmView = false;
        },
    };
}

// 删除商品
async function deleteGoods(goods) {
    const rsp = await api.deleteGoods(goods.id);
    refreshData();
}

</script>
<template>
    <!-- 数据加载的loading动画 -->
    <LoadingView v-if="pageStatus == 'loading'"></LoadingView>
    <!-- 无分类数据时的空内容展示 -->
    <EmptyView v-if="pageStatus == 'empty'" content="请先添加商品分类"></EmptyView>
    <div v-if="pageStatus == 'content'">
        <div class="d-flex justify-content-between">
            <!-- 商品分类切换按钮 -->
            <div>
                <label>商品分类</label>
                <select class="ms-2" v-model="curtSpec">
                    <option v-for="spec in specList" :key="spec.id" :value="spec">{{ spec.name }}</option>
                </select>
            </div>
            <!-- 商品添加按钮 -->
            <button class="primary-button ps-2 pe-2" @click="showGoodsEditor(null)"
                :disabled="curtSpec == null">添加商品</button>
        </div>
        <!-- 有分类数据，但改分类无商品数据的空内容展示 -->
        <EmptyView v-if="goodsList == null || goodsList.length == 0" content="此分类暂无商品"></EmptyView>
        <div v-if="goodsList != null && goodsList.length > 0">
            <!-- 商品列表数据 -->
            <table class="goods-table table table-sm table-hover table-bordered text-center mt-3">
                <thead>
                    <tr>
                        <th>序号</th>
                        <th>图片</th>
                        <th>名称</th>
                        <th>价格</th>
                        <th>状态</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="goods in goodsList" :key="goods.id">
                        <td>{{ goods.sort }}</td>
                        <td>
                            <a :href="goods.image" target="_blank">
                                <img :src="goods.image" style="width: 80px; height: 80px;">
                            </a>
                        </td>
                        <td>{{ goods.name }}</td>
                        <td>￥{{ goods.price }}</td>
                        <td>{{ goods.sale == 1 ? '已上架' : '未上架' }}</td>
                        <td>
                            <button @click="showDeleteConfirmView(goods)" title="删除商品"
                                class="border-0 bg-transparent ms-1 "><i class="bi bi-trash"></i></button>
                            <button @click="showGoodsEditor(goods)" title="编辑商品" class="border-0 bg-transparent ms-1"><i
                                    class="bi bi-pencil"></i></button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <!-- 删除确认弹窗 -->
        <ConfirmView v-if="deleteConfirmStatus.showConfirmView" :title="deleteConfirmStatus.title"
            :content="deleteConfirmStatus.content" @onConfirm="deleteConfirmStatus.onConfirm"
            @onCancel="deleteConfirmStatus.onCancel"></ConfirmView>
        <!-- 商品编辑弹窗 -->
        <GoodsEditorView :goods="goodsEditorState.goods" @onConfirm="goodsEditorState.onConfirm"
            @onCancel="goodsEditorState.onCancel" v-if="goodsEditorState.showEditor"></GoodsEditorView>
    </div>
</template>
<style scoped></style>
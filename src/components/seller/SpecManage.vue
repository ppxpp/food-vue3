<script setup>
import { ref, onMounted } from 'vue';
import LoadingView from '@/components/common/LoadingView.vue';
import EmptyView from '@/components/common/EmptyView.vue';
import ConfirmView from '@/components/common/ConfirmView.vue';
import SpecEditorView from '@/components/seller/SpecEditorView.vue';
import api from '@/api/api';
import { useRouter } from 'vue-router';
// 路由实例
const router = useRouter();
// 控制页面显示状态。loading, content, empty
const pageStatus = ref('loading');
// 存储所有分类数据
const specsData = ref([]);
// 分类删除确认弹窗上下文状态
const deleteConfirmStatus = ref({
    title: '',
    content: '',
    showConfirmView: false,
});
// 分类编辑弹窗上下文状态
const specEditorStatus = ref({
    show: false,
})
// 组件初始化完成后，加载分类数据
onMounted(() => {
    loadSpecs();
});

// 加载分类数据
async function loadSpecs() {
    pageStatus.value = 'loading';
    const rsp = await api.getGoodsSpecs();
    // console.log('rsp = ', rsp);
    if (rsp.code != 200 || rsp.data.length == 0) {
        pageStatus.value = 'empty';
        return;
    }
    const data = rsp.data;
    data.sort((a, b) => { return a.sort - b.sort; })
    specsData.value = data;
    pageStatus.value = 'content';
    // console.log('specsData = ', specsData.value);
}

// 查看指定分类下的商品数据
function viewGoods(spec) {
    router.push('/seller/goods#specid=' + spec.id);
}

// 展示删除分类的确认弹窗
function showDeleteConfirmView(spec) {
    deleteConfirmStatus.value = {
        title: '删除分类',
        content: '确认删除分类「' + spec.name + '」吗？删除分类后，分类下的商品也会被删除。',
        showConfirmView: true,
        onConfirm: () => {
            deleteConfirmStatus.value.showConfirmView = false;
            deleteSpec(spec);
        },
        onCancel: () => {
            deleteConfirmStatus.value.showConfirmView = false;
        },
    };
}

// 删除商品分类
async function deleteSpec(spec) {
    const rsp = await api.deleteGoodsSpec(spec.id);
    if (rsp.code != 200) {
        console.log('删除失败, ', rsp);
        return;
    }
    specsData.value = specsData.value.filter(item => item.id != spec.id);
}

// 展示分类编辑弹窗
function showSpecEditor(targetSpec) {
    specEditorStatus.value.show = true;
    specEditorStatus.value.spec = targetSpec;
    specEditorStatus.value.onConfirm = (spec) => {
        specEditorStatus.value.show = false;
        console.log('spec = ', spec, ', targetSpec = ', targetSpec);
        if (targetSpec == null || targetSpec == undefined) {
            addGoodsSpec(spec.name, spec.sort);
        } else {
            editGoodsSpec(spec.id, spec.name, spec.sort);
        }
    }
    specEditorStatus.value.onCancel = () => {
        specEditorStatus.value.show = false;
    }
}

// 添加商品分类
async function addGoodsSpec(name, sort) {
    const rsp = await api.addGoodsSpec(name, sort);
    if (rsp.code != 200) {
        console.log('添加分类信息失败, ', rsp);
        return;
    }
    loadSpecs();
}

// 修改商品分类
async function editGoodsSpec(id, name, sort) {
    const rsp = await api.editGoodsSpec(id, name, sort);
    if (rsp.code != 200) {
        console.log('修改分类信息失败, ', rsp);
        return;
    }
    loadSpecs();
}
</script>
<template>
    <div class="">
        <LoadingView v-if="pageStatus === 'loading'"></LoadingView>
        <div v-else>
            <button @click="showSpecEditor(null)" class="primary-button mb-2 ps-2 pe-2 fs-6 pt-1 pb-1">添加商品分类</button>
            <EmptyView v-if="pageStatus === 'empty'"></EmptyView>
            <div v-if="pageStatus === 'content'">
                <table class="table text-center table-sm table-hover table-bordered text-nowrap">
                    <thead>
                        <tr>
                            <th scope="col">分类顺序</th>
                            <th scope="col">分类名称</th>
                            <th scope="col">创建时间</th>
                            <th scope="col">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="spec in specsData" :key="spec.id" class="p-2">
                            <td>{{ spec.sort }}</td>
                            <td>{{ spec.name }}</td>
                            <td>{{ spec.createTime }}</td>
                            <td>
                                <button @click="showDeleteConfirmView(spec)" title="删除分类"
                                    class="border-0 bg-transparent ms-1 "><i class="bi bi-trash"></i></button>
                                <button @click="showSpecEditor(spec)" title="编辑分类"
                                    class="border-0 bg-transparent ms-1"><i class="bi bi-pencil"></i></button>
                                <button @click="viewGoods(spec)" title="查看分类下商品"
                                    class="border-0 bg-transparent ms-1 me-1"><i class="bi bi-eye"></i></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <!-- 删除确认弹窗 -->
        <ConfirmView v-if="deleteConfirmStatus.showConfirmView" :title="deleteConfirmStatus.title"
            :content="deleteConfirmStatus.content" @onConfirm="deleteConfirmStatus.onConfirm"
            @onCancel="deleteConfirmStatus.onCancel"></ConfirmView>
        <!-- 分类编辑器UI -->
        <SpecEditorView v-if="specEditorStatus.show" :spec="specEditorStatus.spec"
            @onConfirm="specEditorStatus.onConfirm" @onCancel="specEditorStatus.onCancel"></SpecEditorView>
    </div>
</template>
<style scoped></style>
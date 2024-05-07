<script setup>

const emit = defineEmits(['onCancel', 'onConfirm']);

import { ref } from 'vue'
import IcWechatPay from '@/assets/svg/wechat_pay.svg'
import IcAliPay from '@/assets/svg/ali_pay.svg'
import IcUnionPay from '@/assets/svg/union_pay.svg'

const payChannel = ref('wechat_pay');

</script>
<template>
    <div class="modal-container">
        <div class="bg-white shadow rounded ms-4 me-4" style="min-width: 400px;">
            <div class="header fs-4 p-3 fw-bold">
                订单支付(仅演示)
            </div>
            <div class="border border-bottom-0"></div>
            <div class="content ps-4 pe-4 pt-2 pb-2">
                <div class="pay-channel-item">
                    <input type="radio" id="wechat_pay" name="channel" value="wechat_pay" v-model="payChannel">
                    <label for="wechat_pay">
                        <img :src="IcWechatPay" class="pay-channel-icon">微信支付
                    </label>
                </div>
                <div class="pay-channel-item">
                    <input type="radio" id="alipay" name="channel" value="alipay" v-model="payChannel">
                    <label for="alipay">
                        <img :src="IcAliPay" class="pay-channel-icon">支付宝支付
                    </label>
                </div>
                <div class="pay-channel-item">
                    <input type="radio" id="union_pay" name="channel" value="union_pay" v-model="payChannel">
                    <label for="union_pay">
                        <img :src="IcUnionPay" class="pay-channel-icon">银联支付
                    </label>
                </div>
            </div>
            <div class="border border-bottom-0"></div>
            <div class="d-flex justify-content-end p-2">
                <button class="primary-button pt-1 pb-1 ps-3 pe-3 me-2" @click="emit('onConfirm')">支付</button>
                <button class="negetive-button pt-1 pb-1 ps-3 pe-3" @click="emit('onCancel')">取消</button>
            </div>
        </div>
    </div>
</template>
<style scoped>
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
}

.modal-content {
    width: 350px;
    background-color: #fff;
    padding: 0px;
    border-radius: 5px;
    border: 1px solid #00000020;
}

.dialog-header {
    padding-top: 15px;
    padding-bottom: 15px;
    padding-left: 18px;
    padding-right: 18px;
    align-items: center;
    color: black;
    font-size: 22px;
    font-weight: bold;
}

.dialog-content {
    padding-top: 15px;
    padding-bottom: 15px;
    padding-left: 18px;
    padding-right: 18px;
    align-items: center;
    color: black;
    font-size: 15px;
    min-height: 80px;
}

.dialog-footer {
    padding-top: 15px;
    padding-bottom: 15px;
    padding-left: 18px;
    padding-right: 18px;
    align-items: center;
    min-height: 50px;
    display: flex;
    justify-content: end;
}

.pay-channel-item {
    padding-top: 5px;
    padding-bottom: 5px;

}

.pay-channel-icon {
    margin-left: 20px;
    margin-right: 10px;
    width: 40px;
}

.dialog-button {
  color: white;
  border: none;
  padding-left: 20px;
  padding-right: 20px;
  padding-top: 7px;
  padding-bottom: 7px;
  border-radius: 5px;
  font-size: 16px;
}

.dialog-button-cancel {
  background-color: #00000080;
  
}

.dialog-button-cancel:hover {
  background-color: #000000a0;
}

.dialog-button-confirm {
  background-color:#f63440e0;
}

.dialog-button-confirm:hover {
  background-color: #f63440;
}

.divider {
  border: 0.2px solid #00000020;
}
</style>
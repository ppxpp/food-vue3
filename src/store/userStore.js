import { defineStore } from "pinia";

export const useUserStore = defineStore('userInfo', {
    state: () => ({
        token: null,
        role: null,
        username: null,
        avatarUrl: null,
    }),
    getters: {
        isLogin(state) {
            return state.token != undefined && state.token != null && state.token != '';
        },
        isCustomer(state) {
            return state.role != undefined && state.role != null && Number(state.role) == 1;
        }
    },
    actions: {
        login(token, role, username, avatarUrl) {
            this.token = token;
            this.role = role;
            this.username = username;
            this.avatarUrl = avatarUrl;
        },
        logout() {
            this.token = null;
            this.role = null;
            this.username = null;
            this.avatarUrl = null;
        },
        updateAvatarUrl(avatarUrl) {
            this.avatarUrl = avatarUrl;
        },
        updateUsername(username) {
            this.username = username;
        },
    },
    persist: {
        storage: window.localStorage, 
    },
});
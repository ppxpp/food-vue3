
function load() {
    var userInfo = null;
    const json = localStorage.getItem('mock_user');
    if (json == null || json == undefined || json == '') {
        userInfo = {
            hasLogin: false,
            username: null,
            avatarUrl: null,
        }
    } else {
        userInfo = JSON.parse(json);
    }
    return userInfo;
}

function save(username, avatarUrl) {
    const userInfo = {
        'hasLogin': true,
        'username': username,
        'avatarUrl': avatarUrl,
    }
    const json = JSON.stringify(userInfo);
    localStorage.setItem('mock_user', json);
}

function clear() {
    localStorage.removeItem('mock_user');
}


const userStore = {
    hasLogin: () => {
        return load().hasLogin;
    },
    username: () => {
        return load().username;
    },
    avatarUrl: () => {
        return load().avatarUrl;
    },
    login: (username, avatarUrl) => {
        save(username, avatarUrl);
    },
    logout: () => {
        clear();
    }
}

export default userStore;
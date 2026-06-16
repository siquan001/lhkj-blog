<template>
    <div class="adminNavContainer">
        <div class="top-navbar">
            <div class="top-nav-left">
                <button class="menu-toggle" @click="toggleSidebar">
                    <font-awesome-icon :icon="['fas', 'bars']" />
                </button>
                <div class="logo">
                    <font-awesome-icon :icon="['fas', 'wordpress']" />
                    <span>凌寒后台</span>
                </div>
            </div>
            <div class="top-nav-right">
                <button class="nav-btn">
                    <font-awesome-icon :icon="['fas', 'plus']" />
                </button>
                <div class="user-menu">
                    <font-awesome-icon :icon="['fas', 'user-circle']" />
                    <span>管理员</span>
                </div>
            </div>
        </div>

        <div class="sidebar" :class="{
            'sidebar-collapsed': !sidebarOpen,
            'mobile': isMobile
        }">
            <div class="sidebar-menu">
                <div class="menu-section">
                    <ul class="menu-list">
                        <li class="menu-item" :class="{ active: currentMenu === 'dashboard' }">
                            <router-link to="/lh-admin/dashboard" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'th-large']" class="menu-icon" />
                                <span class="menu-text">仪表盘</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'posts' }">
                            <router-link to="/lh-admin/posts" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'edit']" class="menu-icon" />
                                <span class="menu-text">文章</span>
                                <span class="menu-badge">3</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'media' }">
                            <router-link to="/lh-admin/media" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'image']" class="menu-icon" />
                                <span class="menu-text">媒体</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'pages' }">
                            <router-link to="/lh-admin/pages" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'file']" class="menu-icon" />
                                <span class="menu-text">页面</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'comments' }">
                            <router-link to="/lh-admin/comments" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'comments']" class="menu-icon" />
                                <span class="menu-text">评论</span>
                                <span class="menu-badge">8</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'appearance' }">
                            <router-link to="/lh-admin/appearance" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'paint-brush']" class="menu-icon" />
                                <span class="menu-text">外观</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'users' }">
                            <router-link to="/lh-admin/users" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'users']" class="menu-icon" />
                                <span class="menu-text">用户</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'tools' }">
                            <router-link to="/lh-admin/tools" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'wrench']" class="menu-icon" />
                                <span class="menu-text">工具</span>
                            </router-link>
                        </li>
                        <li class="menu-item" :class="{ active: currentMenu === 'settings' }">
                            <router-link to="/lh-admin/settings" class="menu-link" @click="handleMenuClick">
                                <font-awesome-icon :icon="['fas', 'cog']" class="menu-icon" />
                                <span class="menu-text">设置</span>
                            </router-link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="sidebar-overlay" v-if="sidebarOpen && isMobile" @click="toggleSidebar"></div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';

const sidebarOpen = ref(false);
const route = useRoute();
const isMobile = ref(window.innerWidth < 768);

const getCurrentMenu = () => {
    const pathParts = route.path.split('/');
    return pathParts[pathParts.length - 1] || 'dashboard';
};

const currentMenu = ref(getCurrentMenu());
watch(
    () => route.path,
    () => {
        currentMenu.value = getCurrentMenu();
    },
    { immediate: true }
);

const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value;
};

const handleMenuClick = () => {
    if (isMobile.value) {
        sidebarOpen.value = false;
    }
};

const checkScreenSize = () => {
    const newIsMobile = window.innerWidth < 768;
    isMobile.value = newIsMobile;
    if (newIsMobile) {
        sidebarOpen.value = false;
    } else {
        sidebarOpen.value = true;
    }
};

onMounted(() => {
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
});

onUnmounted(() => {
    window.removeEventListener('resize', checkScreenSize);
});
</script>

<style scoped>
.adminNavContainer {
    position: relative;
}

.top-navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 50px;
    background-color: #23282d;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    z-index: 1000;
    box-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
}

.top-nav-left {
    display: flex;
    align-items: center;
}

.menu-toggle {
    background: none;
    border: none;
    color: #a0a5aa;
    cursor: pointer;
    padding: 8px;
    margin-right: 10px;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.menu-toggle:hover {
    color: #00b0ff;
}

.logo {
    display: flex;
    align-items: center;
    color: #fff;
    font-weight: 600;
    font-size: 18px;
}

.logo svg {
    margin-right: 8px;
    font-size: 20px;
    color: #00b0ff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.top-nav-right {
    display: flex;
    align-items: center;
}

.nav-btn {
    background: none;
    border: none;
    color: #a0a5aa;
    cursor: pointer;
    padding: 8px;
    margin-right: 15px;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.nav-btn:hover {
    color: #00b0ff;
}

.user-menu {
    display: flex;
    align-items: center;
    color: #a0a5aa;
    cursor: pointer;
}

.user-menu svg {
    margin-right: 8px;
    font-size: 20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.user-menu:hover {
    color: #00b0ff;
}

.sidebar {
    position: fixed;
    top: 50px;
    left: 0;
    bottom: 0;
    width: 200px;
    background-color: #23282d;
    z-index: 999;
    transition: all 0.3s ease;
    overflow-y: auto;
}

.sidebar.mobile.sidebar-collapsed {
    transform: translateX(-100%);
}

.sidebar:not(.mobile).sidebar-collapsed {
    width: 60px;
}

.menu-section {
    padding: 20px 0;
}

.menu-header {
    padding: 10px 20px;
    color: #7195aa;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.menu-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.menu-item {
    width: 100%;
    display: flex;
    align-items: center;
    padding: 12px 0;
    color: #a0a5aa;
    cursor: pointer;
    position: relative;
}

.menu-item:hover {
    background-color: #32373c;
    color: #00b0ff;
}

.menu-item.active {
    background-color: #32373c;
    color: #00b0ff;
    border-left: 4px solid #00b0ff;
}

.sidebar:not(.mobile).sidebar-collapsed .menu-item.active {
    border-left: none;
    border-right: 4px solid #00b0ff;
}

.menu-icon {
    width: 20px;
    height: 20px;
    font-size: 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-right: 12px;
    flex-shrink: 0;
}

.menu-text {
    flex: 1;
    white-space: nowrap;
}

.menu-badge {
    background-color: #ca4a1f;
    color: white;
    border-radius: 10px;
    padding: 2px 8px;
    font-size: 11px;
    /* 徽章不被挤压 */
    flex-shrink: 0;
    margin-left: 4px;
}

.menu-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: inherit;
    width: 100%;
    padding: 0 20px;
    box-sizing: border-box;
}

.sidebar-overlay {
    position: fixed;
    top: 50px;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 998;
    background-color: rgba(0, 0, 0, 0.5);
}

@media (min-width: 768px) {
    .sidebar-overlay {
        display: none !important;
    }

    .sidebar.mobile {
        display: none;
    }

    .sidebar-collapsed .menu-text,
    .sidebar-collapsed .menu-header,
    .sidebar-collapsed .menu-badge {
        display: none;
    }

    .sidebar-collapsed .menu-link {
        justify-content: center;
        padding: 0;
    }

    .sidebar-collapsed .menu-icon {
        margin-right: 0;
    }

    .sidebar-collapsed .menu-item {
        padding: 12px 0;
    }
}

@media (max-width: 767px) {
    .sidebar {
        transform: translateX(-100%);
    }

    .sidebar:not(.sidebar-collapsed) {
        transform: translateX(0);
    }

    .sidebar-collapsed .menu-text,
    .sidebar-collapsed .menu-header,
    .sidebar-collapsed .menu-badge {
        display: block;
    }

    .sidebar-collapsed .menu-link {
        justify-content: flex-start;
        padding: 0 20px;
    }

    .sidebar-collapsed .menu-icon {
        margin-right: 12px;
    }

    .sidebar-collapsed .menu-item {
        padding: 12px 0;
    }
}
</style>
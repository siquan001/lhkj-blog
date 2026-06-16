<!-- src/views/Admin/index.vue -->
<template>
    <div class="AdminContainer">
        <adminNav />
        <div class="admin-content" :class="{ 'content-collapsed': !sidebarOpen }">
            <div class="content-body">
                <RouterView />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import adminNav from './components/adminNav.vue';
import { useRoute } from 'vue-router';

const sidebarOpen = ref(true);
const route = useRoute();

onMounted(() => {
    const checkSidebar = () => {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebarOpen.value = !sidebar.classList.contains('sidebar-collapsed');
        }
    };

    checkSidebar();

    const observer = new MutationObserver(checkSidebar);
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        observer.observe(sidebar, { attributes: true, attributeFilter: ['class'] });
    }
});
</script>

<style scoped>
.AdminContainer {
    position: relative;
    min-height: 100vh;
    background-color: #f1f1f1;
}

.admin-content {
    margin-left: 200px;
    padding: 70px 20px 20px 20px;
    transition: margin-left 0.3s ease;
    /* min-height: calc(100vh - 70px); */
    background-color: #f1f1f1;
}

@media (max-width: 767px) {
    .admin-content {
        margin-left: 0;
        padding-top: 60px;
    }

    .content-collapsed {
        margin-left: 0;
    }
}

@media (min-width: 768px) {
    .content-collapsed {
        margin-left: 60px;
    }
}
</style>
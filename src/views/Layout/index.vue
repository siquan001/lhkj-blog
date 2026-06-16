<template>
    <div class="LayoutContainer">
        <div class="header">
            <Nav />
            <CenterImg />
        </div>
        <div class="bottom">
            <div class="info">
                <div class="leftInfo">
                    <RouterView />
                </div>
                <div class="rightInfo">
                    <rightInfo />
                </div>
            </div>
            <Footer />
        </div>
        <suspension v-if="showSuspension" />
    </div>
</template>

<script setup lang="ts">
import Nav from '@/views/Layout/components/Nav.vue';
import CenterImg from '@/views/Layout/components/CenterImg.vue';
import rightInfo from '@/views/Layout/components/rightInfo.vue';
import Footer from '@/views/Layout/components/Footer.vue';
import suspension from './components/suspension.vue';
import { RouterView } from 'vue-router'
// import {background} from '@/styles/background'
import { ref, onMounted, onBeforeUnmount } from 'vue';

// background();

const showSuspension = ref(false);
const scrollThreshold = 800;

const handleScroll = () => {
    showSuspension.value = window.scrollY > scrollThreshold;
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.LayoutContainer {
    display: flex;
    flex-direction: column;

    .info {
        display: flex;
        margin: 4rem 20%;

        .rightInfo {
            width: 25%;
        }

        .leftInfo {
            flex: 1;
        }
    }
}

@media (max-width: 768px) {
    .LayoutContainer {
        width: 100vw;
        overflow: hidden;
        .info {
            margin: 1.7rem 5%;
            .rightInfo {
                display: none;
            }
        }
    }
}
</style>

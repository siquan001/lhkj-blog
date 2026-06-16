<template>
    <div class="HomeContainer">
        <RouterView />
    </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import { provide } from 'vue';
import http from '@/http/http';
provide('http', http);
</script>

<style scoped>
@media (max-width: 768px) {
    .HomeContainer {
        width: 100%;
    }
}
</style>
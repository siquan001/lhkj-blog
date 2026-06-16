<template>
    <div class="LeftInfoContainer">
        <div class="article" v-for="article in articles" :key="article.id"
            :class="{ 'img-article': article.type === 'img_article', 'muttering': article.type === 'muttering' }"
            @click="goToArticleDetail(article.id)">
            <div class="header-article" v-if="article.type === 'img_article'"
                :style="{ backgroundImage: `url(${article.imageUrl})` }">
                <h2 class="title">{{ article.title }}</h2>
                <div class="meta-info">
                    <span>发布时间：{{ formatTimestamp(article.publishTime) }}</span>
                    <span>作者：{{ article.author }}</span>
                    <span>浏览量：{{ article.views }}</span>
                </div>
            </div>
            <div v-else>
                <div class="header-article">
                    <h2 class="title">{{ article.title }}</h2>
                    <div class="meta-info">
                        <span>发布时间：{{ formatTimestamp(article.publishTime) }}</span>
                        <span>作者：{{ article.author }}</span>
                        <span>浏览量：{{ article.views }}</span>
                    </div>
                </div>
                <div class="divider"></div>
                <p class="content">
                    {{ article.content }}
                </p>
            </div>
            <div v-if="article.type === 'img_article'">
                <div class="divider"></div>
                <p class="content">
                    {{ article.content }}
                </p>
            </div>
        </div>
        <el-pagination v-if="articlesTotal > pageSize" class="pagination" background layout="prev, pager, next"
            :total="articlesTotal" :page-size="pageSize" :current-page="currentPage"
            @current-change="handlePageChange" />
    </div>
</template>

<script setup lang="ts">
import { formatTimestamp } from '@/tool/index';
import { ElMessage } from 'element-plus';
import { ref, onMounted, inject, computed } from 'vue';
import { useRouter } from 'vue-router'; // 添加路由导入

const router = useRouter(); // 获取路由实例
const currentPage = ref(1);
const pageSize = ref(10);
const articlesTotal = ref(0);
const articles = ref<Article[]>([]);
const handlePageChange = (newPage: number) => {
    currentPage.value = newPage;
    fetchArticles();
};
interface Article {
    id: number;
    title: string;
    publishTime: number;
    author: string;
    views: number;
    content: string;
    type?: string;
    imageUrl?: string;
}

const http: any = inject('http');
const paginatedArticles = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value;
    const end = start + pageSize.value;
    return articles.value.slice(start, end);
});

// 添加跳转到文章详情页的方法
const goToArticleDetail = (id: number) => {
    router.push(`/article/${id}`);
};

const fetchArticles = async (page = currentPage.value) => {
    try {
        const res: any = await http?.get('/articles', {
            params: {
                page: currentPage.value,
                pageSize: pageSize.value
            }
        });
        const responseData = res.data || {};
        articlesTotal.value = responseData.total || 0;
        if (Array.isArray(responseData.data)) {
            articles.value = responseData.data;
        } else {
            articles.value = [];
        }

    } catch (error) {
        ElMessage.error('获取数据失败');
        articles.value = [
            {
                id: 1,
                title: 'Vue 3 Composition API 实战指南',
                publishTime: 1696118400000,
                author: '张三',
                views: 128,
                content: 'Vue 3带来了Composition API，这是一种更灵活的组织组件逻辑的方式。通过setup函数，我们可以更好地组织和复用组件逻辑...',
                type: 'img_article',
                imageUrl: 'https://www.toopic.cn/public/uploads/small/1712590384409171259038415.jpg'
            },
            {
                id: 2,
                title: 'TypeScript 高级类型详解',
                publishTime: 1695859200000,
                author: '李四',
                views: 96,
                content: 'TypeScript的高级类型系统为我们提供了强大的类型检查能力。本文将深入探讨条件类型、映射类型、工具类型等高级特性...'
            },
            {
                id: 3,
                title: 'CSS Grid 布局完全指南',
                publishTime: 1695600000000,
                author: '王五',
                views: 215,
                content: 'CSS Grid是现代Web布局的强大工具。它提供了一种二维布局系统，可以同时控制行和列，让复杂的布局变得简单...',
                type: 'img_article',
                imageUrl: 'http://img.netbian.com/file/2025/0807/225815TZkZT.jpg'
            }
        ];
    }
};
onMounted(() => {
    fetchArticles();
});

</script>

<style scoped>
.LeftInfoContainer {
    margin-right: 3rem;

    .article {
        margin-bottom: 2.3rem;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 15px;
        transform: translateY(0);
        transition: all 0.4s ease;

        .title {
            text-align: center;
            font-size: 2rem;
            color: var(--text-color);
            margin-bottom: 10px;
        }

        .meta-info {
            text-align: center;
            font-size: 1.1rem;
            color: var(--meta-color);
            margin-bottom: 10px;
        }

        .meta-info span {
            margin-right: 15px;
        }

        .content {
            font-size: 1.3rem;
            color: var(--text-color);
            line-height: 1.6;
        }

        .divider {
            height: 1px;
            background-color: var(--divider-color);
            margin: 10px 0;
        }

        &:hover {
            transform: translateY(-5px);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }
    }

    .img-article {
        padding: 0;

        .header-article {
            height: 15rem;
            background-size: cover;
            background-position: center;
            color: white;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
            padding: 20px;
            border-radius: 15px 15px 0 0;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .content {
            padding: 20px;
        }
    }

    .pagination {
        display: flex;
        justify-content: center;
        align-items: center;
    }
}

@media (max-width: 768px) {
    .LeftInfoContainer {
        width: 100%;
    }
}
</style>
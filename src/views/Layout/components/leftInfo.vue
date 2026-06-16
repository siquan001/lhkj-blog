<template>
    <div class="LeftInfoContainer">
        <div class="article" v-for="article in articles" :key="article.id"
            :class="{ 'img-article': article.type === 'img_article', 'muttering': article.type === 'muttering' }"
            @click="goToArticleOrMutteringDetail(article.id, article.type)">
            <div class="header-article" v-if="article.type === 'img_article'"
                :style="{ backgroundImage: `url(${article.imageUrl})` }">
                <h2 class="title">{{ article.title }}</h2>
                <div class="meta-info">
                    <span>发布时间：{{ formatTimestamp(article.publishTime) }}</span>
                    <span>作者：{{ article.author }}</span>
                    <span>浏览量：{{ article.views }}</span>
                </div>
            </div>
            <div v-else-if="article.type === 'muttering'">
                <div class="muttering-container">
                    <div class="muttering-header">
                        <div class="title-container">
                            <h2 class="title">{{ article.title }}</h2>
                            <div class="meta-info">
                                <span class="date">发布时间：{{ formatTimestamp(article.publishTime) }}</span>
                                <span class="author">作者：{{ article.author }}</span>
                                <span>浏览量：{{ article.views }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="muttering-content">
                        <p class="message-line">{{ article.content }}</p>
                    </div>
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
import { useRouter } from 'vue-router';

const router = useRouter();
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

const goToArticleOrMutteringDetail = (id: number, type: string | undefined) => {
    if (type === 'muttering') {
        router.push(`/muttering/${id}`);
    } else {
        router.push(`/article/${id}`);
    }
};
const fetchArticles = async (page = currentPage.value) => {
    try {
        const res: any = await http?.get('/allcontent', {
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

    .muttering {
        background-color: transparent;
        border-left: none;
        box-shadow: none;
        padding: 0;

        .muttering-container {
            background-color: rgba(255, 255, 255, 0.85);
            border-radius: 18px;
            padding: 25px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
            position: relative;
            backdrop-filter: blur(5px);
            border: 1px solid rgba(245, 245, 245, 0.5);

            &::before {
                content: "";
                display: block;
                position: absolute;
                left: -20px;
                top: -10px;
                width: 40px;
                height: 30px;
                background-image: url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNTgzNDIzNDcwNTE4IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjMwOTciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCI+PGRlZnM+PHN0eWxlIHR5cGU9InRleHQvY3NzIj48L3N0eWxlPjwvZGVmcz48cGF0aCBkPSJNNzc1Ljk5MTUxIDQzNy43MjYzOWM0OC4xMzEyMDctNzQuODg3NTk0IDExNi4yODY0Ny0xMzguMjQ5NjkxIDE4My4wMzg3OC0xODMuNTU2NTczbC03NS4xMzQyMTEtNzkuNDAxMzk4Yy0xNzIuNDgwMzA2IDY3LjY0MDU0LTMzNi43ODMzNzMgMjQyLjYxMTU3My0zMzYuNzgzMzczIDQ0OC40MzkzODJsMS4zMjcyMjggMGMtMC41Njg5NTggNi4yMzE5MzUtMC44NzQ5MjcgMTIuNTQwNjE3LTAuODc0OTI3IDE4LjkyMDkzMiAwIDExMy41ODU5NjUgOTIuMDc3MDkyIDIwNS42NjMwNTYgMjA1LjY2MzA1NiAyMDUuNjYzMDU2IDExMy41ODE4NzEgMCAyMDUuNjYzMDU2LTkyLjA3NzA5MiAyMDUuNjYzMDU2LTIwNS42NjMwNTZDOTU4Ljg5MjE0MyA1MzYuMjM5MDU0IDg3OC44NjAzODkgNDQ5LjA1NTQxMiA3NzUuOTkxNTEgNDM3LjcyNjM5ek00NzIuOTE2ODY2IDI1NC4xNjk4MTdsLTc1LjEzNDIxMS03OS40MDEzOThjLTE3Mi40ODAzMDYgNjcuNjQwNTQtMzM2Ljc4MzM3MyAyNDIuNjExNTczLTMzNi43ODMzNzMgNDQ4LjQzOTM4MmwxLjMyNzIyOCAwYy0wLjU2ODk1OCA2LjIzMTkzNS0wLjg3NDkyNyAxMi41NDA2MTctMC44NzQ5MjcgMTguOTIwOTMyIDAgMTEzLjU4NTk2NSA5Mi4wNzcwOTIgMjA1LjY2MzA1NiAyMDUuNjYzMDU2IDIwNS42NjMwNTZzMjA1LjY2MzA1Ni05Mi4wNzcwOTIgMjA1LjY2MzA1Ni0yMDUuNjYzMDU2YzAtMTA1Ljg5MDcwMi04MC4wMjg2ODUtMTkzLjA3NTM2Ny0xODIuOTAwNjMzLTIwNC40MDMzNjdDMzM4LjAwODI3IDM2Mi44Mzg3OTUgNDA2LjE2MzUzMyAyOTkuNDc2Njk5IDQ3Mi45MTY4NjYgMjU0LjE2OTgxN3oiIHAtaWQ9IjMwOTgiIGZpbGw9IiNmZmZmZmYiIGRhdGEtc3BtLWFuY2hvci1pZD0iYTMxM3guNzc4MTA2OS4wLmkyIiBjbGFzcz0ic2VsZWN0ZWQiPjwvcGF0aD48L3N2Zz4=);
                background-color: #0c89da;
                background-size: 32%;
                background-repeat: no-repeat;
                background-position: 40% 35%;
                border-radius: 20px;
                transition: 0.3s;
            }
        }

        .muttering-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
            padding: 0;

            .title-container {
                .title {
                    text-align: left;
                    font-size: 2rem;
                    font-weight: 700;
                    color: #333333;
                    margin-bottom: 5px;
                    letter-spacing: 0.5px;
                }

                .meta-info {
                    text-align: left;
                    font-size: 1rem;
                    color: #666;

                    .date {
                        font-weight: 500;
                    }

                    .time {
                        margin-left: 8px;
                        opacity: 0.8;
                    }
                }
            }
        }

        .muttering-content {
            font-size: 1.3rem;
            font-style: normal;
            color: #333;
            line-height: 1.6;
        }

        .divider {
            display: none;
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
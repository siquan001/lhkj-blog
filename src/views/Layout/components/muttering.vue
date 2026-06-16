<template>
    <div class="muttering-list">
        <div class="muttering" v-for="muttering in mutterings" :key="muttering.id">
            <div class="muttering-container" @click="goToMutteringDetail(muttering.id)">
                <div class="muttering-header">
                    <div class="title-container">
                        <h2 class="title">{{ muttering.title }}</h2>
                        <div class="meta-info">
                            <span class="date">发布时间：{{ formatTimestamp(muttering.publishTime) }}</span>
                            <span class="author">作者：{{ muttering.author }}</span>
                            <span>浏览量：{{ muttering.views }}</span>
                        </div>
                    </div>
                </div>

                <div class="muttering-content">
                    <p class="message-line">{{ muttering.content }}</p>
                </div>
            </div>
        </div>

        <el-pagination v-if="total > pageSize" class="pagination" background layout="prev, pager, next" :total="total"
            :page-size="pageSize" :current-page="currentPage" @current-change="handlePageChange" />
    </div>
</template>

<script setup lang="ts">
import { formatTimestamp } from '@/tool/index';
import { ref, onMounted, inject } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const mutterings = ref<Muttering[]>([]);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const http: any = inject('http');

interface Muttering {
    id: number;
    title: string;
    publishTime: number;
    author: string;
    views: number;
    content: string;
    likes?: number;
    comments?: number;
}

const goToMutteringDetail = (id: number) => {
    router.push(`/muttering/${id}`);
};

const fetchData = async (page = currentPage.value) => {
    try {
        const res: any = await http?.get('/muttering', {
            params: {
                page: page,
                pageSize: pageSize.value
            }
        });

        const responseData = res.data || {};
        total.value = responseData.total || 0;
        if (Array.isArray(responseData.data)) {
            mutterings.value = responseData.data;
        } else {
            mutterings.value = [];
        }
    } catch (error) {
        console.error('获取碎碎念列表失败:', error);
        mutterings.value = [
            {
                id: 1,
                title: '今天天气真好',
                publishTime: 1696118400000,
                author: '张三',
                views: 25,
                content: '今天的阳光格外明媚，心情也变得特别好，适合出去走走。',
                likes: 12,
                comments: 5
            },
            {
                id: 2,
                title: '学习心得分享',
                publishTime: 1695859200000,
                author: '李四',
                views: 42,
                content: '今天学习了Vue 3的新特性，Composition API真的很强大，代码组织更加灵活了。',
                likes: 18,
                comments: 3
            }
        ];
    }
};

const handlePageChange = (newPage: number) => {
    currentPage.value = newPage;
    fetchData(newPage);
};

const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

onMounted(() => {
    fetchData();
});
</script>

<style scoped>
.muttering-list {
    margin-right: 3rem;
}

.muttering {
    background-color: transparent;
    border-left: none;
    box-shadow: none;
    padding: 0;

    .muttering-container {
        cursor: pointer;
        background-color: rgba(255, 255, 255, 0.85);
        border-radius: 18px;
        padding: 25px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
        margin-bottom: 2.3rem;
        transform: translateY(0);
        transition: all 0.4s ease;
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

        &:hover {
            transform: translateY(-5px);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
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
    margin-top: 20px;
}
</style>
<template>
    <div class="muttering-detail-container">
        <div class="muttering-header">
            <div class="muttering-title-section">
                <h1 class="muttering-title">{{ muttering.title }}</h1>
                <div class="muttering-meta">
                    <span class="author">
                        <font-awesome-icon :icon="['fas', 'user']" />
                        {{ muttering.author }}
                    </span>
                    <span class="publish-time">
                        <font-awesome-icon :icon="['fas', 'calendar']" />
                        {{ formatTimestamp(muttering.publishTime) }}
                    </span>
                    <span class="views">
                        <font-awesome-icon :icon="['fas', 'eye']" />
                        {{ muttering.views }} 阅读
                    </span>
                    <span class="likes">
                        <font-awesome-icon :icon="['fas', 'heart']" />
                        {{ muttering.likes }} 喜欢
                    </span>
                    <span class="comments-count">
                        <font-awesome-icon :icon="['fas', 'comments']" />
                        {{ muttering.commentsCount }} 评论
                    </span>
                </div>
            </div>
            <div class="muttering-avatar">
                <img :src="muttering.avatar || defaultAvatar" :alt="muttering.author" class="avatar-img">
            </div>
        </div>

        <div class="muttering-content">
            <div class="content-text" v-html="renderContent(muttering.content)"></div>
            <div class="muttering-images" v-if="muttering.images && muttering.images.length">
                <div class="image-grid" :class="`grid-${Math.min(muttering.images.length, 4)}`">
                    <div class="image-item" v-for="(image, index) in muttering.images" :key="index"
                        @click="openImageGallery(index)">
                        <img :src="image" :alt="`图片${index + 1}`">
                    </div>
                </div>
            </div>
        </div>

        <div class="muttering-actions">
            <el-button type="primary" @click="handleLike" :class="{ 'liked': muttering.isLiked }" class="action-btn like-btn">
                <font-awesome-icon :icon="['fas', muttering.isLiked ? 'heart' : 'heart']" class="btn-icon" />
                {{ muttering.isLiked ? '已喜欢' : '喜欢' }} ({{ muttering.likes }})
            </el-button>
            <el-button type="success" @click="handleCollect" :class="{ 'collected': muttering.isCollected }" class="action-btn collect-btn">
                <font-awesome-icon :icon="['fas', muttering.isCollected ? 'bookmark' : 'bookmark']" class="btn-icon" />
                {{ muttering.isCollected ? '已收藏' : '收藏' }}
            </el-button>
            <el-button type="info" @click="handleShare" class="action-btn share-btn">
                <font-awesome-icon :icon="['fas', 'share']" class="btn-icon" />
                分享
            </el-button>
            <el-button type="warning" @click="handleEdit" v-if="isAuthor" class="action-btn edit-btn">
                <font-awesome-icon :icon="['fas', 'edit']" class="btn-icon" />
                编辑
            </el-button>
            <el-button type="danger" @click="handleDelete" v-if="isAuthor" class="action-btn delete-btn">
                <font-awesome-icon :icon="['fas', 'trash']" class="btn-icon" />
                删除
            </el-button>
        </div>

        <div class="reward-section">
            <h3 class="reward-title">
                <font-awesome-icon :icon="['fas', 'heart']" style="color: rgb(243, 89, 57);" />
                赞赏支持
            </h3>
            <p class="reward-desc">如果这条说说对你有启发，可以扫码赞赏支持作者</p>
            <div class="reward-methods">
                <div class="reward-method alipay" @mouseenter="showQrcode = 'alipay'" @mouseleave="showQrcode = ''">
                    <div class="method-icon">
                        <font-awesome-icon :icon="['fab', 'alipay']" />
                    </div>
                    <div class="method-name">支付宝</div>
                    <div class="qrcode-popup" v-if="showQrcode === 'alipay'">
                        <img src="/src/assets/image/zfb.jpg" alt="支付宝二维码">
                        <p>支付宝扫码赞赏</p>
                    </div>
                </div>
                <div class="reward-method wechat" @mouseenter="showQrcode = 'wechat'" @mouseleave="showQrcode = ''">
                    <div class="method-icon">
                        <font-awesome-icon :icon="['fab', 'weixin']" />
                    </div>
                    <div class="method-name">微信</div>
                    <div class="qrcode-popup" v-if="showQrcode === 'wechat'">
                        <img src="/src/assets/image/wx.jpg" alt="微信二维码">
                        <p>微信扫码赞赏</p>
                    </div>
                </div>
            </div>
            <p class="reward-tip">鼠标悬停显示二维码</p>
        </div>

        <div class="muttering-stats">
            <div class="stat-item">
                <div class="stat-value">{{ muttering.views }}</div>
                <div class="stat-label">阅读</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">{{ muttering.likes }}</div>
                <div class="stat-label">喜欢</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">{{ muttering.commentsCount }}</div>
                <div class="stat-label">评论</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">{{ muttering.shares || 0 }}</div>
                <div class="stat-label">分享</div>
            </div>
        </div>

        <div class="comments-section">
            <h3 class="comments-title">
                <font-awesome-icon :icon="['fas', 'comments']" />
                评论 ({{ muttering.commentsCount }})
            </h3>
            <msgboard :muttering-id="muttering.id" />
        </div>

        <div class="related-mutterings" v-if="relatedMutterings.length">
            <h3 class="related-title">
                <font-awesome-icon :icon="['fas', 'comment-dots']" />
                相关说说
            </h3>
            <div class="related-list">
                <div class="related-item" v-for="item in relatedMutterings" :key="item.id">
                    <router-link :to="`/muttering/${item.id}`" class="related-link">
                        <div class="related-avatar">
                            <img :src="item.avatar || defaultAvatar" :alt="item.author">
                        </div>
                        <div class="related-content">
                            <h4>{{ item.title }}</h4>
                            <p class="related-text">{{ truncateText(item.content, 60) }}</p>
                            <div class="related-meta">
                                <span>{{ formatTimestamp(item.publishTime) }}</span>
                                <span>{{ item.views }} 阅读</span>
                                <span>{{ item.likes }} 喜欢</span>
                            </div>
                        </div>
                    </router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import { formatTimestamp } from '@/tool/index';
import msgboard from './msgboard.vue';
import { marked } from 'marked';

interface Muttering {
    id: number;
    title: string;
    author: string;
    avatar?: string;
    publishTime: number;
    views: number;
    likes: number;
    commentsCount: number;
    content: string;
    images?: string[];
    isLiked: boolean;
    isCollected: boolean;
    shares?: number;
}

interface RelatedMuttering {
    id: number;
    title: string;
    author: string;
    avatar?: string;
    publishTime: number;
    views: number;
    likes: number;
    content: string;
}

const route = useRoute();
const mutteringId = computed(() => parseInt(route.params.id as string));

const muttering = ref<Muttering>({
    id: 1,
    title: '今天天气真好',
    author: '张三',
    avatar: 'https://image.baidu.com/search/down?url=https://cdn.youpengw.com/shentu/bizhi/uploads/800874/66b6c043c7520.jpeg',
    publishTime: 1696118400000,
    views: 25,
    likes: 12,
    commentsCount: 5,
    content: `今天的阳光格外明媚，心情也变得特别好，适合出去走走。

**计划安排：**
1. 上午去公园散步
2. 下午阅读技术书籍
3. 晚上和朋友聚餐

> 生活就是要享受每一个美好的瞬间！`,
    images: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
        'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d'
    ],
    isLiked: false,
    isCollected: false,
    shares: 3
});

const defaultAvatar = 'https://randomuser.me/api/portraits/men/32.jpg';
const isAuthor = ref(false);
const showQrcode = ref('');

const relatedMutterings = ref<RelatedMuttering[]>([
    {
        id: 2,
        title: '学习心得分享',
        author: '李四',
        avatar: 'https://image.baidu.com/search/down?url=https://cdn.youpengw.com/shentu/bizhi/uploads/800874/66b6c043c7520.jpeg',
        publishTime: 1695859200000,
        views: 42,
        likes: 18,
        content: '今天学习了Vue 3的新特性，Composition API真的很强大，代码组织更加灵活了。'
    },
    {
        id: 3,
        title: '周末放松时刻',
        author: '王五',
        avatar: 'https://image.baidu.com/search/down?url=https://cdn.youpengw.com/shentu/bizhi/uploads/800874/66b6c043c7520.jpeg',
        publishTime: 1695600000000,
        views: 31,
        likes: 9,
        content: '周末在家看了几部经典电影，放松的同时也收获了不少感悟。'
    },
    {
        id: 4,
        title: '技术思考',
        author: '赵六',
        avatar: 'https://image.baidu.com/search/down?url=https://cdn.youpengw.com/shentu/bizhi/uploads/800874/66b6c043c7520.jpeg',
        publishTime: 1695340800000,
        views: 56,
        likes: 24,
        content: '关于微前端架构的一些思考，如何在大型项目中优雅地实现模块化。'
    }
]);

const renderContent = (content: string) => {
    return marked(content, {
        gfm: true,
        breaks: true
    });
};

const truncateText = (text: string, length: number) => {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
};

const handleLike = () => {
    if (muttering.value.isLiked) {
        muttering.value.likes--;
        muttering.value.isLiked = false;
        ElMessage.success('已取消喜欢');
    } else {
        muttering.value.likes++;
        muttering.value.isLiked = true;
        ElMessage.success('感谢喜欢！');
    }
};

const handleCollect = () => {
    muttering.value.isCollected = !muttering.value.isCollected;
    ElMessage.success(muttering.value.isCollected ? '已收藏说说' : '已取消收藏');
};

const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
        ElMessage.success('链接已复制到剪贴板');
    });
};

const handleEdit = () => {
    ElMessageBox.confirm('确定要编辑这条说说吗？', '编辑说说', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        window.location.href = `/lh-admin/mdEditor?mutteringId=${muttering.value.id}`;
    });
};

const handleDelete = () => {
    ElMessageBox.confirm('确定要删除这条说说吗？此操作不可恢复。', '删除说说', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error'
    }).then(() => {
        ElMessage.success('说说已删除');
        setTimeout(() => {
            window.location.href = '/muttering';
        }, 1500);
    });
};


const openImageGallery = (index: number) => {
    ElMessage.info(`打开图片画廊，当前图片索引：${index}`);
};

onMounted(() => {
    const currentUser = localStorage.getItem('user');
    isAuthor.value = currentUser === muttering.value.author;
});
</script>

<style scoped lang="scss">
.muttering-detail-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;

    .muttering-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 1px solid var(--border-color);

        .muttering-title-section {
            flex: 1;

            .muttering-title {
                font-size: 2rem;
                font-weight: 700;
                margin-bottom: 15px;
                color: var(--text-color);
            }

            .muttering-meta {
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
                font-size: 0.9rem;
                color: var(--meta-color);

                span {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }
            }
        }

        .muttering-avatar {
            margin-left: 30px;

            .avatar-img {
                width: 80px;
                height: 80px;
                border-radius: 50%;
                object-fit: cover;
                border: 3px solid var(--border-color);
            }
        }
    }

    .muttering-content {
        margin-bottom: 30px;

        .content-text {
            font-size: 1.1rem;
            line-height: 1.8;
            color: var(--text-color);
            margin-bottom: 20px;

            :deep(h1),
            :deep(h2),
            :deep(h3) {
                margin-top: 1.5em;
                margin-bottom: 0.5em;
            }

            :deep(p) {
                margin-bottom: 1em;
            }

            :deep(blockquote) {
                border-left: 4px solid var(--el-color-primary);
                padding-left: 1em;
                margin-left: 0;
                color: var(--meta-color);
            }

            :deep(ul),
            :deep(ol) {
                padding-left: 2em;
                margin-bottom: 1em;
            }

            :deep(code) {
                background-color: var(--bg-color-secondary);
                padding: 2px 6px;
                border-radius: 4px;
                font-family: 'Courier New', monospace;
            }
        }

        .muttering-images {
            margin-top: 20px;

            .image-grid {
                display: grid;
                gap: 10px;

                &.grid-1 {
                    grid-template-columns: 1fr;
                }

                &.grid-2 {
                    grid-template-columns: repeat(2, 1fr);
                }

                &.grid-3 {
                    grid-template-columns: repeat(3, 1fr);
                }

                &.grid-4 {
                    grid-template-columns: repeat(4, 1fr);
                }

                .image-item {
                    cursor: pointer;
                    overflow: hidden;
                    border-radius: 8px;
                    aspect-ratio: 1;
                    transition: transform 0.3s;

                    img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        transition: transform 0.3s;
                    }

                    &:hover {
                        transform: scale(1.05);

                        img {
                            transform: scale(1.1);
                        }
                    }
                }
            }
        }
    }

    .muttering-actions {
        display: flex;
        justify-content: center;
        gap: 15px;
        margin: 30px 0;
        padding: 20px;
        background-color: var(--bg-color-secondary);
        border-radius: 12px;
        position: relative;

        .action-btn {
            padding: 12px 24px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;

            .btn-icon {
                transition: transform 0.3s ease;
            }

            &::before {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                transition: width 0.5s, height 0.5s;
            }

            &.liked,
            &.collected {
                background-color: var(--el-color-primary-light-9);
                border-color: var(--el-color-primary-light-7);
            }

            &.like-btn.liked {
                animation: heartBeat 0.6s ease-in-out;
            }

            &.collect-btn.collected {
                animation: bounce 0.6s ease;
            }

            &:active {
                transform: scale(0.95);

                .btn-icon {
                    transform: scale(1.2);
                }
            }

            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

                .btn-icon {
                    transform: scale(1.1);
                }
            }
        }
    }

    @keyframes heartBeat {
        0% { transform: scale(1); }
        25% { transform: scale(1.1); }
        50% { transform: scale(0.9); }
        75% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }

    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
        40% {transform: translateY(-10px);}
        60% {transform: translateY(-5px);}
    }

    .reward-section {
        background-color: var(--bg-color-secondary);
        border-radius: 12px;
        padding: 25px;
        margin: 40px 0;
        text-align: center;

        .reward-title {
            font-size: 1.5rem;
            margin-bottom: 10px;
            color: var(--text-color);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }

        .reward-desc {
            color: var(--meta-color);
            margin-bottom: 20px;
        }

        .reward-methods {
            display: flex;
            justify-content: center;
            gap: 40px;
            margin-bottom: 20px;

            .reward-method {
                position: relative;
                cursor: pointer;
                text-align: center;
                transition: all 0.3s;
                padding: 15px;
                border-radius: 12px;
                background-color: var(--bg-color);
                width: 120px;
                border: 2px solid transparent;

                .method-icon {
                    font-size: 2.5rem;
                    margin-bottom: 10px;
                }

                .method-name {
                    font-weight: 500;
                    color: var(--text-color);
                }

                .qrcode-popup {
                    position: absolute;
                    bottom: 100%;
                    left: 50%;
                    width: 18rem;
                    height: 22rem;
                    transform: translateX(-50%);
                    margin-bottom: 15px;
                    background-color: white;
                    border-radius: 12px;
                    padding: 15px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
                    z-index: 100;
                    border: 1px solid var(--border-color);
                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.3s, visibility 0.3s;

                    img {
                        width: 100%;
                        height: 100%;
                        border-radius: 8px;
                        margin-bottom: 10px;
                    }

                    p {
                        color: var(--meta-color);
                        font-size: 0.9rem;
                        margin: 0;
                    }
                }

                &:hover {
                    border-color: var(--el-color-primary);
                    background-color: var(--el-color-primary-light-9);

                    .qrcode-popup {
                        opacity: 1;
                        visibility: visible;
                    }
                }

                &.alipay .method-icon {
                    color: #1677ff;
                }

                &.wechat .method-icon {
                    color: #07c160;
                }
            }
        }

        .reward-tip {
            color: var(--meta-color);
            font-size: 0.9rem;
            margin-top: 10px;
        }
    }

    .muttering-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        margin: 40px 0;
        padding: 20px;
        background-color: var(--bg-color-secondary);
        border-radius: 12px;

        .stat-item {
            text-align: center;
            padding: 15px;

            .stat-value {
                font-size: 2rem;
                font-weight: bold;
                color: var(--el-color-primary);
                margin-bottom: 5px;
            }

            .stat-label {
                font-size: 0.9rem;
                color: var(--meta-color);
            }
        }
    }

    .comments-section {
        margin-top: 40px;

        .comments-title {
            font-size: 1.5rem;
            margin-bottom: 20px;
            color: var(--text-color);
            display: flex;
            align-items: center;
            gap: 10px;
        }
    }

    .related-mutterings {
        margin-top: 40px;

        .related-title {
            font-size: 1.5rem;
            margin-bottom: 20px;
            color: var(--text-color);
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .related-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;

            .related-item {
                background-color: var(--bg-color-secondary);
                border-radius: 8px;
                padding: 15px;
                transition: all 0.3s;

                &:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                }

                .related-link {
                    display: flex;
                    text-decoration: none;
                    color: var(--text-color);

                    .related-avatar {
                        margin-right: 15px;

                        img {
                            width: 50px;
                            height: 50px;
                            border-radius: 50%;
                            object-fit: cover;
                        }
                    }

                    .related-content {
                        flex: 1;

                        h4 {
                            margin-bottom: 8px;
                            font-size: 1.1rem;
                        }

                        .related-text {
                            font-size: 0.9rem;
                            color: var(--meta-color);
                            margin-bottom: 8px;
                            line-height: 1.4;
                        }

                        .related-meta {
                            display: flex;
                            justify-content: space-between;
                            font-size: 0.8rem;
                            color: var(--meta-color);
                        }
                    }
                }
            }
        }
    }
}

@media (max-width: 768px) {
    .muttering-detail-container {
        padding: 15px;

        .muttering-header {
            flex-direction: column;

            .muttering-avatar {
                margin-left: 0;
                margin-top: 20px;
                align-self: center;
            }
        }

        .muttering-title {
            font-size: 1.8rem;
        }

        .muttering-meta {
            gap: 10px;
            font-size: 0.8rem;
        }

        .muttering-actions {
            flex-wrap: wrap;

            .el-button {
                flex: 1;
                min-width: 120px;
            }
        }

        .reward-options {
            flex-wrap: wrap;
        }

        .reward-qrcodes {
            flex-direction: column;
            gap: 20px;
        }

        .muttering-stats {
            grid-template-columns: repeat(2, 1fr);
        }

        .related-list {
            grid-template-columns: 1fr;
        }
    }
}
</style>
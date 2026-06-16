<template>
    <div class="article-detail-container">
        <div class="article-header">
            <h1 class="article-title">{{ article.title }}</h1>
            <div class="article-meta">
                <span class="author">
                    <font-awesome-icon :icon="['fas', 'user']" />
                    {{ article.author }}
                </span>
                <span class="publish-time">
                    <font-awesome-icon :icon="['fas', 'calendar']" />
                    {{ formatTimestamp(article.publishTime) }}
                </span>
                <span class="views">
                    <font-awesome-icon :icon="['fas', 'eye']" />
                    {{ article.views }} 阅读
                </span>
                <span class="likes">
                    <font-awesome-icon :icon="['fas', 'heart']" />
                    {{ article.likes }} 喜欢
                </span>
                <span class="comments-count">
                    <font-awesome-icon :icon="['fas', 'comments']" />
                    {{ article.commentsCount }} 评论
                </span>
            </div>
            <div class="article-tags">
                <el-tag v-for="tag in article.tags" :key="tag" type="info" size="small" class="tag-item">
                    {{ tag }}
                </el-tag>
            </div>
        </div>

        <div class="article-content markdown-body" v-html="article.contentHtml"></div>
        <div class="article-actions">
            <el-button type="primary" @click="handleLike" :class="{ 'liked': article.isLiked }"
                class="action-btn like-btn">
                <font-awesome-icon :icon="['fas', article.isLiked ? 'heart' : 'heart']" class="btn-icon" />
                {{ article.isLiked ? '已喜欢' : '喜欢' }} ({{ article.likes }})
            </el-button>
            <el-button type="success" @click="handleCollect" :class="{ 'collected': article.isCollected }"
                class="action-btn collect-btn">
                <font-awesome-icon :icon="['fas', article.isCollected ? 'bookmark' : 'bookmark']" class="btn-icon" />
                {{ article.isCollected ? '已收藏' : '收藏' }}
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
                <font-awesome-icon :icon="['fas', 'heart']" />
                赞赏支持
            </h3>
            <p class="reward-desc">如果这篇文章对你有帮助，可以扫码赞赏支持作者</p>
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

        <div class="article-navigation">
            <div class="nav-item prev" v-if="prevArticle">
                <router-link :to="`/article/${prevArticle.id}`">
                    <font-awesome-icon :icon="['fas', 'arrow-left']" />
                    {{ prevArticle.title }}
                </router-link>
            </div>
            <div class="nav-item next" v-if="nextArticle">
                <router-link :to="`/article/${nextArticle.id}`">
                    {{ nextArticle.title }}
                    <font-awesome-icon :icon="['fas', 'arrow-right']" />
                </router-link>
            </div>
        </div>

        <div class="related-articles" v-if="relatedArticles.length">
            <h3 class="related-title">
                <font-awesome-icon :icon="['fas', 'book']" />
                相关文章
            </h3>
            <div class="related-list">
                <div class="related-item" v-for="item in relatedArticles" :key="item.id">
                    <router-link :to="`/article/${item.id}`" class="related-link">
                        <div class="related-content">
                            <h4>{{ item.title }}</h4>
                            <div class="related-meta">
                                <span>{{ formatTimestamp(item.publishTime) }}</span>
                                <span>{{ item.views }} 阅读</span>
                            </div>
                        </div>
                    </router-link>
                </div>
            </div>
        </div>

        <div class="comments-section">
            <h3 class="comments-title">
                <font-awesome-icon :icon="['fas', 'comments']" />
                评论 ({{ article.commentsCount }})
            </h3>
            <msgboard :article-id="article.id" />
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

interface Article {
    id: number;
    title: string;
    author: string;
    publishTime: number;
    views: number;
    likes: number;
    commentsCount: number;
    contentHtml: string;
    tags: string[];
    isLiked: boolean;
    isCollected: boolean;
}

interface RelatedArticle {
    id: number;
    title: string;
    publishTime: number;
    views: number;
}

const route = useRoute();
const articleId = computed(() => parseInt(route.params.id as string));

const article = ref<Article>({
    id: 1,
    title: 'Vue 3 Composition API 实战指南',
    author: '张三',
    publishTime: 1696118400000,
    views: 128,
    likes: 42,
    commentsCount: 12,
    contentHtml: `<h1>Vue 3 Composition API 实战指南</h1>
<p>Vue 3带来了Composition API，这是一种更灵活的组织组件逻辑的方式。通过setup函数，我们可以更好地组织和复用组件逻辑。</p>
<h2>为什么需要Composition API</h2>
<p>在Vue 2中，我们使用Options API来组织组件代码。这种方式在组件简单时很直观，但当组件变得复杂时，相关的逻辑会被分散到不同的选项中，使得代码难以理解和维护。</p>
<h2>Composition API 核心概念</h2>
<p>Composition API的核心是<code>setup</code>函数，它在组件创建之前执行，接收<code>props</code>和<code>context</code>参数。</p>
<pre><code class="language-javascript">import { ref, computed } from 'vue';

export default {
  setup(props, context) {
    const count = ref(0);
    const double = computed(() => count.value * 2);
    
    function increment() {
      count.value++;
    }
    
    return {
      count,
      double,
      increment
    }
  }
}</code></pre>
<h2>响应式系统</h2>
<p>Vue 3的响应式系统完全重写，现在基于Proxy实现，提供了更好的性能。</p>
<h2>总结</h2>
<p>Composition API为Vue组件提供了更好的逻辑组织方式，特别适合复杂组件的开发。</p>`,
    tags: ['Vue', 'JavaScript', '前端'],
    isLiked: false,
    isCollected: false
});

const prevArticle = ref<{ id: number; title: string } | null>({
    id: 0,
    title: 'TypeScript 高级类型详解'
});

const nextArticle = ref<{ id: number; title: string } | null>({
    id: 2,
    title: 'CSS Grid 布局完全指南'
});

const relatedArticles = ref<RelatedArticle[]>([
    { id: 2, title: 'TypeScript 高级类型详解', publishTime: 1695859200000, views: 96 },
    { id: 3, title: 'CSS Grid 布局完全指南', publishTime: 1695600000000, views: 215 },
    { id: 4, title: 'JavaScript 异步编程指南', publishTime: 1695340800000, views: 178 }
]);

const isAuthor = ref(false);
const showQrcode = ref('');

const handleLike = () => {
    if (article.value.isLiked) {
        article.value.likes--;
        article.value.isLiked = false;
        ElMessage.success('已取消喜欢');
    } else {
        article.value.likes++;
        article.value.isLiked = true;
        ElMessage.success('感谢喜欢！');
    }
};

const handleCollect = () => {
    article.value.isCollected = !article.value.isCollected;
    ElMessage.success(article.value.isCollected ? '已收藏文章' : '已取消收藏');
};

const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
        ElMessage.success('链接已复制到剪贴板');
    });
};

const handleEdit = () => {
    ElMessageBox.confirm('确定要编辑这篇文章吗？', '编辑文章', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        window.location.href = `/lh-admin/mdEditor?articleId=${article.value.id}`;
    });
};

const handleDelete = () => {
    ElMessageBox.confirm('确定要删除这篇文章吗？', '删除文章', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        ElMessage.success('文章已删除');
        window.location.href = '/';
    });
};

onMounted(() => {
    const currentUser = localStorage.getItem('user');
    isAuthor.value = currentUser === article.value.author;
});
</script>

<style scoped lang="scss">
.article-detail-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;

    .article-header {
        margin-bottom: 30px;

        .article-title {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 15px;
            color: var(--text-color);
        }

        .article-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 15px;
            font-size: 0.9rem;
            color: var(--meta-color);

            span {
                display: flex;
                align-items: center;
                gap: 5px;
            }
        }

        .article-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;

            .tag-item {
                cursor: pointer;
                transition: all 0.3s;

                &:hover {
                    transform: translateY(-2px);
                }
            }
        }
    }

    .article-content {
        margin-bottom: 30px;
        padding: 20px 0;
        border-top: 1px solid var(--border-color);
        border-bottom: 1px solid var(--border-color);
    }

    .article-actions {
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
        0% {
            transform: scale(1);
        }

        25% {
            transform: scale(1.1);
        }

        50% {
            transform: scale(0.9);
        }

        75% {
            transform: scale(1.05);
        }

        100% {
            transform: scale(1);
        }
    }

    @keyframes bounce {

        0%,
        20%,
        50%,
        80%,
        100% {
            transform: translateY(0);
        }

        40% {
            transform: translateY(-10px);
        }

        60% {
            transform: translateY(-5px);
        }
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

    .article-navigation {
        display: flex;
        justify-content: space-between;
        margin: 40px 0;
        padding: 20px;
        background-color: var(--bg-color-secondary);
        border-radius: 12px;

        .nav-item {
            flex: 1;
            max-width: 45%;

            a {
                display: flex;
                align-items: center;
                gap: 10px;
                color: var(--text-color);
                text-decoration: none;
                font-weight: 500;
                transition: color 0.3s;

                &:hover {
                    color: var(--el-color-primary);
                }
            }

            &.prev {
                text-align: left;
            }

            &.next {
                text-align: right;
            }
        }
    }

    .related-articles {
        margin: 40px 0;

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
                    text-decoration: none;
                    color: var(--text-color);

                    .related-content {
                        h4 {
                            margin-bottom: 8px;
                            font-size: 1.1rem;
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
}

@media (max-width: 768px) {
    .article-detail-container {
        padding: 15px;

        .article-title {
            font-size: 2rem;
        }

        .article-meta {
            gap: 10px;
            font-size: 0.8rem;
        }

        .article-actions {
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

        .article-navigation {
            flex-direction: column;
            gap: 20px;

            .nav-item {
                max-width: 100%;
            }
        }

        .related-list {
            grid-template-columns: 1fr;
        }
    }
}
</style>
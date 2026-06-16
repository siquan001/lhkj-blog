<template>
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-content">
                <div class="footer-section about">
                    <h3 class="footer-title">关于博客</h3>
                    <p class="footer-description">
                        这是一个记录我们团队成长过程的博客，分享编程知识、技术经验和学习心得，希望在这里你可以找到你想要的内容。
                    </p>
                </div>

                <div class="footer-section links">
                    <h3 class="footer-title">快速链接</h3>
                    <ul class="footer-links">
                        <li><router-link to="/" class="footer-link">首页</router-link></li>
                        <li><router-link to="/article" class="footer-link">文章</router-link></li>
                        <li><router-link to="/" class="footer-link">分类</router-link></li>
                        <li><router-link to="/" class="footer-link">标签</router-link></li>
                        <li><router-link to="/about" class="footer-link">关于</router-link></li>
                    </ul>
                </div>

                <div class="footer-section contact">
                    <h3 class="footer-title">联系方式</h3>
                    <ul class="footer-contact-list">
                        <li class="contact-item">
                            <font-awesome-icon icon="fa-solid fa-envelope" class="contact-icon" />
                            <span>3257053519@qq.com</span>
                        </li>
                        <li class="contact-item">
                            <font-awesome-icon icon="fa-brands fa-github" class="contact-icon" />
                            <span>Github</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom">
                <div class="footer-copyright">
                    <p>&copy; {{ currentYear }} 凌寒科技. 保留所有权利.</p>
                </div>
                <div class="footer-record">
                    <p class="record-text">
                            <span>网站运行时间: {{ runtimeText }}</span>
                        <span class="record-divider"> | </span>
                        <span>备案号: <a href="https://icp.gov.moe/?keyword=20250775" target="_blank" class="record-link">萌ICP备20250775号</a></span>
                    </p>
                </div>
                <div class="footer-links-bottom">
                    <router-link to="/privacy-policy" class="footer-bottom-link">隐私政策</router-link>
                    <router-link to="/terms-of-service" class="footer-bottom-link">使用条款</router-link>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

const currentYear = new Date().getFullYear()

const websiteLaunchDate = new Date('2025-08-19')
const runtime = ref('')

const calculateRuntime = () => {
    const now = new Date()
    const diff = now.getTime() - websiteLaunchDate.getTime()

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    return `${days}天${hours}小时${minutes}分钟`
}

const runtimeText = computed(() => {
    return calculateRuntime()
})

onMounted(() => {
    setInterval(() => {
        runtime.value = calculateRuntime()
    }, 60000)
})
</script>

<style scoped lang="scss">
.footer {
    background: linear-gradient(135deg, #2c3e50, #1a1a2e);
    color: #ecf0f1;
    opacity: 0.90;
    padding: 40px 0 20px;
    margin-top: auto;

    .footer-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }

    .footer-content {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        margin-bottom: 30px;

        .footer-section {
            flex: 1;
            min-width: 250px;
            margin-bottom: 20px;
            padding: 0 15px;

            .footer-title {
                font-size: 1.3rem;
                margin-bottom: 15px;
                position: relative;
                padding-bottom: 8px;

                &::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 50px;
                    height: 2px;
                    background: #3498db;
                }
            }

            .footer-description {
                line-height: 1.6;
                color: #bdc3c7;
            }

            .footer-links {
                list-style: none;
                padding: 0;

                .footer-link {
                    display: block;
                    color: #bdc3c7;
                    text-decoration: none;
                    padding: 8px 0;
                    transition: all 0.3s ease;

                    &:hover {
                        color: #3498db;
                        padding-left: 5px;
                    }
                }
            }

            .footer-contact-list {
                list-style: none;
                padding: 0;

                .contact-item {
                    display: flex;
                    align-items: center;
                    margin-bottom: 12px;
                    color: #bdc3c7;

                    .contact-icon {
                        margin-right: 10px;
                        width: 20px;
                        color: #3498db;
                    }
                }
            }
        }
    }

    .footer-bottom {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        padding-top: 20px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);

        .footer-copyright {
            p {
                margin: 0;
                color: #95a5a6;
            }
        }

        .footer-record {
            .record-text {
                color: #95a5a6;

                .record-link {
                    color: #3498db;
                    text-decoration: none;

                    &:hover {
                        color: #5dade2;
                        text-decoration: underline;
                    }
                }
            }
        }

        .footer-links-bottom {
            display: flex;

            .footer-bottom-link {
                color: #95a5a6;
                text-decoration: none;
                margin-left: 20px;
                transition: color 0.3s ease;

                &:hover {
                    color: #3498db;
                }
            }
        }
    }
}

@media (max-width: 768px) {
    .footer {
        .footer-content {
            flex-direction: column;

            .footer-section {
                min-width: 100%;
                margin-bottom: 30px;
            }
        }

        .footer-bottom {
            flex-direction: column;
            text-align: center;

            .footer-links-bottom {
                margin-top: 15px;

                .footer-bottom-link {
                    margin: 0 10px;
                }
            }
        }
    }
}

@media (max-width: 768px) {
    .footer {
        padding: 30px 0 15px;

        .footer-container {
            padding: 0 15px;
        }

        .footer-content {
            .footer-section {
                padding: 0;
            }
        }

        .footer-bottom {
            .footer-copyright {
                p {
                    font-size: 0.9rem;
                }
            }

            .footer-links-bottom {
                flex-wrap: wrap;

                .footer-bottom-link {
                    font-size: 0.9rem;
                    margin: 5px 10px;
                }
            }
        }
    }
}
</style>
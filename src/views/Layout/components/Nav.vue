<template>
    <nav class="app-topnav" :class="{ 'scrolled': isScrolled }">
        <div class="container">
            <div class="bar" @click="showDrawer">
                <font-awesome-icon icon="fa-solid fa-bars" style="font-size: 1.5rem;" class="nav-icon nav-bar" />
            </div>
            <div class="leftContent">
                <h2 class="Title" @click="ToHome">凌寒科技</h2>
            </div>
            <div class="rightContent">
                <ul>
                    <li v-for="item in navItems" :key="item.id">
                        <router-link :to="item.link" v-if="item.topNavName" class="nav-link" active-class=""
                            exact-active-class="nav-link-active">
                            <font-awesome-icon :icon="item.fwIcon" class="nav-icon" />{{ item.topNavName }}
                        </router-link>
                        <a :href="item.link" class="nav-link search-icon-link" @click.prevent="showInput"
                            v-else-if="item.fwIcon === 'fa-solid fa-magnifying-glass'">
                            <font-awesome-icon :icon="item.fwIcon" class="nav-icon search-icon" />
                        </a>
                    </li>
                </ul>
            </div>
            <a href="javascript:;" class="nav-link" @click="showInputSmall">
                <font-awesome-icon icon="fa-solid fa-magnifying-glass" id="outsideSearch"
                    class="nav-icon search-icon" />
            </a>
        </div>
    </nav>
    <el-dialog v-model="searchDialogVisible" title="搜索" width="500px" center>
        <el-input v-model="searchKeyword" placeholder="请输入搜索关键词" clearable @keyup.enter="handleSearch"
            :disabled="searching"></el-input>
        <template #footer>
            <div v-if="searching" class="search-status">
                <el-icon class="is-loading">
                    <Loading />
                </el-icon>
                <span>正在搜索...</span>
            </div>
            <div v-else>
                <el-text class="mx-1" type="info">小贴士：Enter键快捷搜索...</el-text>
            </div>
        </template>
    </el-dialog>
    <drawer id="drawer" ref="drawerRef" />
    <el-dialog v-model="dialogTableVisible" title="综合窗口" width="350">
        <div class="top">
            <el-input v-model="searchKeyword" placeholder="请输入搜索关键词" clearable @keyup.enter="handleSearch"
                :disabled="searching"></el-input>
        </div>
        <template #footer>
            <div style="text-align: center;" v-if="searching" class="search-status">
                <el-icon class="is-loading">
                    <Loading />
                </el-icon>
                <span>正在搜索...</span>
            </div>
            <div style="text-align: center;" v-else>
                <el-text class="mx-1" type="info">小贴士：Enter键快捷搜索...</el-text>
            </div>
        </template>
        <div class="outSideRightContent">
            <ul>
                <li v-for="item in navItems" :key="item.id">
                    <router-link :to="item.link" class="nav-link" v-if="item.topNavName">
                        <font-awesome-icon :icon="item.fwIcon" class="nav-icon" />{{ item.topNavName }}
                    </router-link>
                </li>
            </ul>
        </div>
    </el-dialog>
</template>

<script lang="ts" setup>
import drawer from '@/views/Layout/components/drawer.vue';
import { ref, onMounted, onUnmounted, inject } from 'vue'
import { ElMessage } from 'element-plus'

const ToHome = () => {
    window.location.href = '/'
}
const drawerRef = ref<InstanceType<typeof drawer> | null>(null)
const isScrolled = ref(false)
const searchDialogVisible = ref(false)
const searchKeyword = ref('')
const searching = ref(false)
const navItems = ref<any[]>([])
const dialogTableVisible = ref(false)
const http: any = inject('http')
const fetchNavItems = async () => {
    navItems.value = [
        {
            id: 1,
            fwIcon: 'fa-regular fa-house',
            link: '/',
            topNavName: '首页'
        },
        {
            id: 2,
            fwIcon: 'fa-regular fa-file-lines',
            link: '/article',
            topNavName: '文章'
        },
        {
            id: 3,
            fwIcon: 'fa-regular fa-comment',
            link: '/muttering',
            topNavName: '碎碎念'
        },
        {
            id: 4,
            fwIcon: 'fa-regular fa-circle-question',
            link: '/about',
            topNavName: '关于'
        },
        {
            id: 5,
            fwIcon: 'fa-regular fa-comments',
            link: '/messageboard',
            topNavName: '留言板'
        },
        {
            id: 6,
            fwIcon: 'fa-solid fa-magnifying-glass'
        },
    ]
}

const handleScroll = () => {
    isScrolled.value = window.scrollY > 100
}

const showInput = () => {
    searchDialogVisible.value = true
}

const handleSearch = async () => {
    if (!searchKeyword.value.trim()) {
        ElMessage.warning('请输入搜索关键词')
        return
    }

    searching.value = true

    try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        console.log('搜索关键词:', searchKeyword.value)
        searchKeyword.value = ""
        searchDialogVisible.value = false
        ElMessage.success('搜索成功')
    } catch (error) {
        ElMessage.error('搜索失败')
    } finally {
        searching.value = false
    }
}

const showDrawer = () => {
    if (drawerRef.value) {
        drawerRef.value.openDrawer()
    }
}

const showInputSmall = () => {
    dialogTableVisible.value = true
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    fetchNavItems()
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
* {
    padding: 0;
    margin: 0;
}

.app-topnav {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    background: transparent;
    transition: background-color 0.3s ease;

    .container {
        display: flex;
        justify-content: space-around;
        align-items: center;

        .leftContent {
            .Title {
                cursor: pointer;
                color: #f0f0f0;
                font-size: 2.2rem;
                font-weight: 600;
                -webkit-text-fill-color: transparent;
                background: linear-gradient(94.75deg, rgb(60, 172, 247) 0%, rgb(131, 101, 253) 43.66%, rgb(255, 141, 112) 64.23%, rgb(247, 201, 102) 83.76%, rgb(172, 143, 100) 100%);
                -webkit-background-clip: text;
            }
        }
    }

    ul {
        display: flex;
        height: 53px;
        justify-content: flex-end;
        align-items: center;

        li {
            position: relative;

            &:not(:last-child) {
                .nav-link {
                    &::after {
                        content: '';
                        position: absolute;
                        bottom: -10px;
                        left: 50%;
                        width: 0;
                        height: 2px;
                        background-color: #467cfa;
                        transition: all 0.4s;
                        transform: translateX(-50%);
                    }

                    &:hover {
                        color: #467cfa;

                        .nav-icon {
                            color: #467cfa;
                        }

                        &::after {
                            width: calc(100% - 30px);
                            left: 50%;
                            transform: translateX(-50%);
                        }
                    }
                }
            }

            ~li {
                .nav-link {
                    border-left: 2px solid rgba(42, 7, 7, 0.5);
                }
            }
        }
    }

    #outsideSearch {
        display: none;
    }

    .outSideRightContent {
        li {
            margin: 0.5rem 0;

            &:last-child {
                margin: 0;
            }

            a.nav-link {
                color: #2f2828;
                font-size: 1.1rem;

                .nav-icon {
                    font-size: 1rem;
                    margin-right: 2px;
                }

                transition: all 0.4s ease;

                &:hover {
                    color: #467cfa;

                    .nav-icon {
                        color: #467cfa;
                    }

                    &::after {
                        width: calc(100% - 30px);
                        left: 50%;
                        transform: translateX(-50%);
                    }
                }
            }
        }
    }
}

.scrolled {
    backdrop-filter: blur(4px) saturate(180%);
    //   background: rgba(255, 255, 255, 0.6);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    border-bottom: 1px solid rgba(255, 255, 255, 0.3);
}

.nav-bar {
    display: none;
}

.nav-link {
    padding: 0 15px;
    color: #2f2828;
    line-height: 1;
    display: inline-block;
    position: relative;
    transition: color 0.4s;
    font-size: 1.3rem;
    text-decoration: none;

    .nav-icon {
        font-size: 1.3rem;
        margin-right: 2px;
        transition: all 0.4s ease;
    }

    .search-icon {
        &:hover {
            color: #467cfa;
            transform: scale(1.4);
        }
    }
}

.nav-link-active {
    color: #467cfa;

    .nav-icon {
        color: #467cfa;
    }

    &::after {
        width: calc(100% - 30px);
        left: 50%;
        transform: translateX(-50%);
    }
}

@media (max-width: 768px) {
    .app-topnav {
        width: 100vw;

        .container {
            .nav-bar {
                display: block;
            }

            .rightContent {
                display: none;
            }

            #outsideSearch {
                display: block;
            }
        }
    }
}
</style>
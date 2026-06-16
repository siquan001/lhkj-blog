<template>
  <div class="drawerContainer">
    <el-drawer size="65%" :with-header="false" v-model="drawer" title="凌寒科技" :direction="direction">
      <div class="announcement">
        <h3 class="anno-Ttitle">公告</h3>
        <p class="anno-Content">记录自己技术成长过程的博客</p>
      </div>

      <div class="king-announcement">
        <div class="king-annoHeader">
          <h3>一言</h3>
          <p>孩儿立志出乡关，学不成名誓不还</p>
        </div>
        <div class="king-annoCenter">
          <ul class="king-annoCenList">
            <li class="anno-item">
              <router-link class="anno-item-link" to="/">
                <font-awesome-icon icon="fa-solid fa-house-chimney" class="anno-icon" />首页
              </router-link>
            </li>
            <li class="anno-item">
              <router-link class="anno-item-link" to="/article">
                <font-awesome-icon icon="fa-solid fa-newspaper" class="anno-icon" />文章
              </router-link>
            </li>
            <li class="anno-item">
              <router-link class="anno-item-link" to="/muttering">
                <font-awesome-icon icon="fa-regular fa-comment" class="anno-icon" />碎碎念
              </router-link>
            </li>
            <li class="anno-item">
              <a class="anno-item-link" target="_blank" href="https://space.bilibili.com/3546378598877295">
                <font-awesome-icon icon="fa-brands fa-bilibili" class="anno-icon" />bilibili主页
              </a>
            </li>
            <li class="anno-item">
              <router-link class="anno-item-link" to="/archive">
                <font-awesome-icon icon="fa-regular fa-clock" class="anno-icon" />归档
              </router-link>
            </li>
          </ul>
        </div>
        <div class="king-anno-search">
          <transition name="search-transition" mode="out-in" @after-enter="focusSearchInput">
            <div class="searchIcon" @click="showSearchInput" v-if="!isShowAnnoSearch" key="icon">
              <font-awesome-icon icon="fa-solid fa-magnifying-glass" />搜索
            </div>
            <div class="searchInput" v-else key="input">
              <input ref="searchInput" type="text" placeholder="搜点什么呢..." @blur="hideSearchInput" />
            </div>
          </transition>
        </div>
      </div>
      <div class="userinfo">
        <div class="profile">
          <img :src="userInfo.avatar" alt="用户头像" class="avatar">
          <p class="username">{{ userInfo.username }}</p>
          <p class="meta">一个执迷于coding的家伙</p>
        </div>
        <div class="divider"></div>
        <div class="grid-container">
          <ul class="grid-List">
            <li class="grid-item">
              <div class="DataNumber">{{ userInfo.articles }}</div>
              <div class="DataName">文章</div>
            </li>
            <li class="grid-item">
              <div class="DataNumber">{{ userInfo.categories }}</div>
              <div class="DataName">分类</div>
            </li>
            <li class="grid-item">
              <div class="DataNumber">{{ userInfo.tags }}</div>
              <div class="DataName">标签</div>
            </li>
          </ul>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, defineExpose, nextTick, watch, onMounted, inject } from 'vue'
import { ElMessageBox, type DrawerProps } from 'element-plus'

const isShowAnnoSearch = ref(false);
const searchInput = ref<HTMLInputElement | null>(null);
const drawer = ref(false)
const direction = ref<DrawerProps['direction']>('ltr')
const openDrawer = () => drawer.value = true
const closeDrawer = () => drawer.value = false
defineExpose({ openDrawer, closeDrawer })
const showSearchInput = () => {
  isShowAnnoSearch.value = true;
};

const hideSearchInput = () => {
  isShowAnnoSearch.value = false;
};

const focusSearchInput = () => {
  if (isShowAnnoSearch.value && searchInput.value) {
    searchInput.value.focus();
  }
};

watch(isShowAnnoSearch, (newValue) => {
  if (newValue) {
    nextTick(() => {
      focusSearchInput();
    });
  }
});
interface UserInfo {
  avatar: string;
  username: string;
  articles: number;
  categories: number;
  tags: number;
}

const userInfo = ref<UserInfo>({
  avatar: 'https://s1.aigei.com/src/img/png/63/63dfcff371ac440f986d9103be8983a4.png?e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:jcHOXHKtHqOIOldah3XWuo2z2RM=',
  username: 'xxxxx',
  articles: 88,
  categories: 10,
  tags: 99
});

const http: any = inject('http');

const fetchUserInfo = async () => {
  try {
    const res: any = await http?.get('/myinfo');
    const responseData = res.data || {};
    if (responseData) {
      const data = responseData.data || {};
      const siteStats = (data.siteState || []).reduce((acc: any, item: any) => {
        acc[item.name] = item.total;
        return acc;
      }, {} as Record<string, number>);

      userInfo.value = {
        avatar: data.avatar || userInfo.value.avatar,
        username: data.username || userInfo.value.username,
        articles: siteStats['文章'] || 0,
        categories: siteStats['分类'] || 0,
        tags: siteStats['标签'] || 0
      };
    }
  } catch (error) {
    console.error('获取用户信息失败:', error);
  }
};

onMounted(() => {
  fetchUserInfo();
});
</script>

<style scoped>
.announcement,
.king-announcement,
.userinfo {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-radius: 15px;
  width: 100%;
}

.announcement,
.userinfo {
  padding: 20px;
}

.announcement,
.king-announcement {
  margin-bottom: 20px;
  color: #fff;
}

.announcement {
  background: linear-gradient(to bottom right, #a3c4f3, #b6a2ff, #c7b3ff, #d6b3ff);
}

.announcement h3,
.king-announcement h3 {
  font-size: 1.6rem;
  margin-bottom: 20px;
}

.king-annoHeader {
  text-align: center;
  padding: 20px;
  background: linear-gradient(to bottom right, #a3c4f3, #b6a2ff, #c7b3ff, #d6b3ff);
  border-radius: 15px 15px 0 0;
}

/* .king-announcement{
        opacity: 0.7;
    } */

.king-annoCenter {
  background-color: #fff;
  color: #2f2b4f;
  font-size: 1.1rem;

  .king-annoCenList {
    display: flex;
    flex-direction: column;
    justify-content: left;

    .anno-icon {
      margin-right: 5px;
    }

    .anno-item {
      cursor: pointer;
      transition: all 0.4s ease;
      padding: 10px 0 15px 20px;

      &:hover {
        transform: translateX(10px);
        color: #48dae5;
      }
    }

    .anno-item-link {
      transition: all 0.4s ease;
      color: #2f2b4f;

      &:hover {
        transform: translateX(10px);
        color: #48dae5;
      }
    }
  }
}

.search-transition-enter-active,
.search-transition-leave-active {
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.search-transition-enter-from {
  opacity: 0;
  transform: scale(0.5);
}

.search-transition-enter-to {
  opacity: 1;
  transform: scale(1);
}

.search-transition-enter-from.searchIcon {
  opacity: 0;
  transform: scale(0.5);
}

.search-transition-enter-to.searchIcon {
  opacity: 1;
  transform: scale(1);
}

.king-anno-search {
  text-align: center;
  padding: 15px;

  .searchIcon {
    cursor: pointer;
    color: #2f2b4f;
    font-size: 1.3rem;
  }

  .searchInput {
    display: flex;
    justify-content: center;
    align-items: center;

    input {
      width: 80%;
      height: 3rem;
      border: none;
      outline: none;
      background-color: #ffffff;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
      border-radius: 8px;
      padding: 0 10px;
      font-size: 1.1rem;
    }
  }
}

.announcement p,
.king-announcement p {
  font-size: 1.2rem;
  color: #e8dfdf;
}

.profile {
  text-align: center;
  margin-bottom: 20px;
}

.avatar {
  border: 3px solid #c5b1ff;
  width: 6.6rem;
  height: 6.6rem;
  border-radius: 50%;
  object-fit: cover;
  transform: rotate(0deg) scale(1);
  transition: all 0.6s ease;
  overflow: hidden;
  box-shadow: 0 0 0 rgba(84, 147, 249, 0.4);

  &:hover {
    transform: rotate(720deg) scale(1.2);
    box-shadow:
      0 0 15px rgba(197, 177, 255, 0.7),
      0 0 30px rgba(197, 177, 255, 0.5);
  }
}

.username {
  font-size: 1.6rem;
  color: #48dae5;
  margin: 10px 0;
  font-weight: 600;
}

.meta {
  font-size: 1.1rem;
  color: #b05b65;
}

.grid-container {
  .grid-List {
    display: flex;
    justify-content: space-around;
    align-items: center;

    .grid-item {
      cursor: pointer;
      text-align: center;

      .DataNumber {
        font-size: 1.6rem;
        font-weight: 600;
        color: #32325d;
      }

      .DataName {
        color: #525f82;
        font-size: 1.1rem;
      }
    }
  }
}

.icon {
  font-size: 1.2rem;
  margin-bottom: 5px;
  color: var(--primary-color);
}

.text {
  font-size: 1rem;
  color: var(--meta-color);
}
</style>

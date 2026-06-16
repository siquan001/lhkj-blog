<template>
  <div class="not-found">
    <div class="container">
      <div class="notfound-img">
        <img class="notfound-Img" src="/src/assets/image/noData.png" alt="404,页面跑丢啦！">
      </div>
      <h1>404</h1>
      <p class="error-message">抱歉，您访问的页面不存在</p>
      <div class="suggestions">
        <p>您可以尝试以下操作解决此问题：</p>
        <ol>
          <li>检查您输入的URL是否正确</li>
          <li>返回上一页重试</li>
        </ol>
      </div>
      <div class="actions">
        <router-link to="/" class="home-button">
          <font-awesome-icon :icon="['fas', 'home']" /> 返回首页
        </router-link>
        <button @click="goBack" class="back-button">
          <font-awesome-icon :icon="['fas', 'arrow-left']" /> 返回上页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const goBack = () => {
  if (window.history.length > 1) {
    router.go(-1)
  } else {
    router.push('/')
  }
}
</script>

<style scoped>
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
}

.notfound-img{
  margin: 0 auto;
  width: 18rem;
  height: 18rem;
}

.notfound-Img{
  width: 100%;
  height: 100%;
}

.container {
  text-align: center;
  padding: 3rem;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
}

.warning-icon {
  font-size: 4rem;
  color: #f44336;
  margin-bottom: 1rem;
}

h1 {
  font-size: 5rem;
  margin: 0;
  color: #333;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

.error-message {
  font-size: 1.5rem;
  color: #666;
  margin: 1rem 0 2rem;
}

.suggestions {
  text-align: left;
  background: #f9f9f9;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.suggestions p {
  font-weight: bold;
  margin-top: 0;
  margin-bottom: 0.5rem;
  color: #333;
}

.suggestions ol {
  text-align: left;
  padding-left: 1.5rem;
  margin-bottom: 0;
}

.suggestions li {
  margin-bottom: 0.5rem;
  color: #666;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.home-button, .back-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.home-button {
  background-color: #428bb9;
  color: white;
  text-decoration: none;
}

.home-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.back-button {
  background-color: #949b98;
  color: white;
}

.back-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

@media (max-width: 576px) {
  .container {
    padding: 2rem 1.5rem;
  }
  
  .actions {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .home-button, .back-button {
    width: 100%;
    justify-content: center;
  }
}
</style>
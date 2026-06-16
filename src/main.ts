// import './assets/main.css'
import '@/styles/common.scss'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
// import VMdEditor from '@kangc/v-md-editor';
import '@kangc/v-md-editor/lib/style/base-editor.css';
// import githubTheme from '@kangc/v-md-editor/lib/theme/github.js';
import '@kangc/v-md-editor/lib/theme/style/github.css';
import 'highlight.js/styles/atom-one-dark.css'
import 'highlight.js/lib/common'
import hljs from 'highlight.js';
import hljsVuePlugin from '@highlightjs/vue-plugin'
import * as echarts from 'echarts';
// import "@/mock/index.ts"
library.add(fas, far, fab);

async function bootstrap() {
  if (import.meta.env.VITE_USE_MOCK === 'true') {
    try {
      await import('@/mock/index');
      console.log('Mock enabled');
    } catch (error) {
      console.error('Failed to load Mock:', error);
    }
  }

  // VMdEditor.use(githubTheme, {
  //   Hljs: hljs,
  // });
  const app = createApp(App);
  app.use(hljsVuePlugin)
  // app.use(VMdEditor);
  app.use(ElementPlus)
  app.use(createPinia())
  app.use(router)
  app.component('font-awesome-icon', FontAwesomeIcon)
  app.mount('#app')
}

bootstrap();

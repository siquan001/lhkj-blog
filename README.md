### 文章详情所需数据
```json
{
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
}
```
### 碎碎念详情所需数据
```json
{
    id: 2,
    title: '学习心得分享',
    author: '李四',
    avatar: 'https://image.baidu.com/search/down?url=https://cdn.youpengw.com/shentu/bizhi/uploads/800874/66b6c043c7520.jpeg',
    publishTime: 1695859200000,
    views: 42,
    likes: 18,
    content: '今天学习了Vue 3的新特性，Composition API真的很强大，代码组织更加灵活了。'
}
```

> 文章列表和碎碎念列表的mock数据我发你了，到时候叫ai转成一个json格式的例子就可以了
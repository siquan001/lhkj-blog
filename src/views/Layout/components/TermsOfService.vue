<template>
  <div class="terms-of-service">
    <div class="container">
      <h1>使用条款</h1>
      <p class="update-date">最后更新日期：2026年2月26日</p>

      <section>
        <h2>1. 接受条款</h2>
        <p>通过访问或使用本博客网站（以下简称“服务”），您同意遵守本使用条款（以下简称“条款”）。如果您不同意这些条款，请勿使用本服务。</p>
      </section>

      <section>
        <h2>2. 服务描述</h2>
        <p>本服务是一个个人/工作室博客平台，允许用户阅读文章、发表评论、留言互动等。我们保留随时修改、暂停或终止服务的权利，无需提前通知。</p>
      </section>

      <section>
        <h2>3. 用户账户</h2>
        <p>要使用某些功能，您可能需要注册一个账户。您同意：</p>
        <ul>
          <li>提供准确、完整和最新的个人信息</li>
          <li>维护账户安全，对账户下所有活动负责</li>
          <li>立即通知我们任何未经授权的使用或安全漏洞</li>
          <li>您必须年满13岁才能使用本服务</li>
        </ul>
      </section>

      <section>
        <h2>4. 用户行为准则</h2>
        <p>您同意不从事以下行为：</p>
        <ul>
          <li>发布非法、欺诈、诽谤、骚扰、仇恨或侵权内容</li>
          <li>传播病毒、恶意软件或任何破坏性代码</li>
          <li>试图未经授权访问其他用户的账户或我们的系统</li>
          <li>干扰或破坏服务的正常运行</li>
          <li>冒充他人或实体</li>
          <li>收集其他用户的个人信息</li>
        </ul>
      </section>

      <section>
        <h2>5. 知识产权</h2>
        <p>服务中的所有内容（包括但不限于文本、图像、代码、设计）均受版权、商标和其他知识产权法保护。您仅可出于个人非商业目的使用这些内容。</p>
        <p>您保留您发布的内容的所有权，但授予我们全球性、免版税的许可，以使用、复制、修改、公开展示和分发该内容以提供服务。</p>
      </section>

      <section>
        <h2>6. 第三方链接</h2>
        <p>服务可能包含指向第三方网站的链接。我们不控制这些网站，不对其内容、隐私政策或做法负责。访问这些链接的风险由您自行承担。</p>
      </section>

      <section>
        <h2>7. 免责声明</h2>
        <p>服务按“原样”和“可用”提供，不提供任何明示或暗示的保证。我们不保证服务不间断、及时、安全或无错误。您使用服务的风险由您自行承担。</p>
      </section>

      <section>
        <h2>8. 责任限制</h2>
        <p>在法律允许的最大范围内，我们不对任何间接、附带、特殊、后果性或惩罚性损害负责，包括但不限于利润损失、数据丢失或业务中断，无论原因如何。</p>
      </section>

      <section>
        <h2>9. 赔偿</h2>
        <p>您同意赔偿我们及其关联方、董事、员工和代理，免受因您违反本条款或使用服务而引起的任何索赔、损害、责任和费用（包括律师费）。</p>
      </section>

      <section>
        <h2>10. 终止</h2>
        <p>我们可自行决定，因任何理由或无理由暂停或终止您的账户和访问权限，包括但不限于违反本条款。</p>
      </section>

      <section>
        <h2>11. 管辖法律</h2>
        <p>本条款受中华人民共和国法律管辖，并据其解释。任何争议应提交有管辖权的人民法院诉讼解决。</p>
      </section>

      <section>
        <h2>12. 条款修改</h2>
        <p>我们保留随时修改本条款的权利。修改后的条款将在本页面发布。继续使用服务即表示您接受更新后的条款。</p>
      </section>

      <section>
        <h2>13. 联系方式</h2>
        <p>如果您对本使用条款有任何疑问，请通过以下方式联系我们：</p>
        <p>邮箱：3257053519@qq.com</p>
      </section>

      <div class="acknowledgment">
        <p>通过使用本服务，您确认已阅读、理解并同意受本使用条款约束。</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.terms-of-service {
  padding: 40px 20px;
  max-width: 900px;
  margin: 0 auto;
  line-height: 1.6;
  color: #333;
}

.container {
  background: #fff;
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  color: #2c3e50;
}

.update-date {
  color: #7f8c8d;
  margin-bottom: 40px;
  font-size: 0.95rem;
}

section {
  margin-bottom: 30px;
}

h2 {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #34495e;
  padding-bottom: 8px;
  border-bottom: 2px solid #ecf0f1;
}

p {
  margin-bottom: 12px;
}

ul {
  padding-left: 20px;
  margin-bottom: 15px;
}

li {
  margin-bottom: 6px;
}

.acknowledgment {
  margin-top: 40px;
  padding: 20px;
  background-color: #f8f9fa;
  border-left: 4px solid #3498db;
  font-style: italic;
}

@media (max-width: 768px) {
  .terms-of-service {
    padding: 20px 15px;
  }
  .container {
    padding: 25px;
  }
  h1 {
    font-size: 2rem;
  }
}
</style>
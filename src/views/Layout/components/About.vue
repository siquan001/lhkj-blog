<template>
  <div class="about-container">
    <section class="page-header">
      <h1 class="title">{{ teamInfo.title }}</h1>
    </section>
    <section class="intro-section">
      <div class="section-title">
        <font-awesome-icon icon="fa-solid fa-compass" />{{ teamInfo.intro.title }}
      </div>
      <div class="intro-content">
        <p v-for="(item, index) in teamInfo.intro.content" :key="index">{{ item }}</p>
      </div>
    </section>
    <section class="team-section">
      <div class="section-title">
        <font-awesome-icon icon="fa-solid fa-people-group" />核心成员
      </div>
      <div class="team-grid">
        <div class="team-card" v-for="member in teamInfo.teamMembers" :key="member.id">
          <div class="avatar-container">
            <img :src="member.avatar" :alt="member.name" class="avatar">
          </div>
          <div class="username">{{ member.name }}</div>
          <div class="user-url">
            <a class="userUrl-a" :href="member.url === '暂无' ? '#' : 'https://' + member.url" :target="member.url === '暂无' ? '_self' : '_blank'">{{ member.url }}</a>
          </div>

          <div class="skill-section">
            <div class="section-label">技能专长</div>
            <div class="skills">
              <span v-for="(skill, index) in member.skills" :key="index">{{ skill }}</span>
            </div>
          </div>

          <div class="intro-text">
            {{ member.intro }}
          </div>
        </div>
      </div>
    </section>
    <section class="quote-section">
      <div class="quote-content">
        <font-awesome-icon icon="fa-solid fa-quote-left" class="quote-icon" />
        <p class="quote-text">{{ teamInfo.quote.text }}</p>
        <div class="quote-author">—{{ teamInfo.quote.author }}</div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, inject } from 'vue'

interface TeamMember {
  id: string | number
  name: string
  url: string
  avatar: string
  skills: string[]
  intro: string
}

interface TeamInfo {
  title: string
  intro: {
    title: string
    content: string[]
  }
  future: {
    title: string
    content: string[]
  }
  teamMembers: TeamMember[]
  quote: {
    text: string
    author: string
  }
}

const teamInfo = ref<TeamInfo>({
  title: '关于我们',
  intro: {
    title: '团队故事',
    content: []
  },
  future: {
    title: '未来展望',
    content: []
  },
  teamMembers: [],
  quote: {
    text: '',
    author: ''
  }
})

const http: any = inject('http')

const fetchTeamInfo = async () => {
  try {
    const res: any = await http?.get('/about')
    console.log('获取团队信息成功:', res)
    const responseData = res.data || {}
    if (responseData) {
      const data = responseData.data || {}
      teamInfo.value = data.teamInfo || teamInfo.value
    }
  } catch (error) {
    console.error('获取团队信息失败:', error)
  }
}

onMounted(() => {
  fetchTeamInfo()
})
</script>

<style lang="scss" scoped>
.about-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: #2d3748;

  .page-header {
    text-align: center;
    margin-bottom: 3rem;
    padding: 2rem 0;
    position: relative;

    .title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 0.5rem;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }
  }

  .section-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #4a5568;
    margin-bottom: 1.5rem;
    padding-left: 2.2rem;
    position: relative;

    svg {
      position: absolute;
      left: 0;
      top: 0.25rem;
      color: #667eea;
      font-size: 1.5rem;
    }
  }

  .intro-section {
    margin-bottom: 3.5rem;
    opacity: 0.9;

    .intro-content {
      font-size: 1.2rem;
      border-radius: 12px;
      padding: 1.8rem;
      line-height: 1.4;

      p {
        margin-bottom: 1.2rem;

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  .team-section {
    margin-bottom: 3.5rem;

    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;

      .team-card {
        opacity: 0.9;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
        padding: 1.8rem;
        height: 100%;

        .avatar-container {
          display: flex;
          justify-content: center;
          margin-bottom: 1.2rem;

          .avatar {
            width: 110px;
            height: 110px;
            border-radius: 50%;
            border: 4px solid #ebf4ff;
            object-fit: cover;
            transition: transform 0.4s ease;

            &:hover {
              transform: rotate(720deg);
            }
          }
        }

        .username {
          font-size: 1.5rem;
          font-weight: 600;
          text-align: center;
          color: #4a5568;
          margin-bottom: 0.3rem;
        }

        .user-url {
          cursor: pointer;
          font-size: 1.1rem;
          text-align: center;
          margin-bottom: 1.5rem;
          .userUrl-a {
            font-weight: 500;
            color: #667eea;
            text-decoration: none;
          }
        }

        .skill-section {
          margin-bottom: 1.5rem;
          padding-bottom: 1.2rem;
          border-bottom: 1px solid #edf2f7;

          .section-label {
            font-size: 1.1rem;
            font-weight: 500;
            color: #718096;
            margin-bottom: 0.8rem;
            text-align: center;
          }

          .skills {
            cursor: pointer;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.7rem;

            span {
              display: inline-block;
              background-color: #ebf4ff;
              color: #4a5568;
              font-size: 0.85rem;
              padding: 0.3rem 0.8rem;
              border-radius: 20px;
              font-weight: 500;
              transition: all 0.2s;

              &:hover {
                background-color: #c3dafe;
                transform: scale(1.05);
              }
            }
          }
        }

        .intro-text {
          color: #4a5568;
          font-size: 1.15rem;
          line-height: 1.6;
          text-align: center;
          font-weight: 400;
        }
      }
    }
  }

  .quote-section {
    padding: 3rem 2rem;
    margin-top: 2rem;
    background: linear-gradient(to bottom right, #a3c4f3, #b6a2ff, #c7b3ff, #d6b3ff);
    border-radius: 16px;

    .quote-content {
      max-width: 700px;
      margin: 0 auto;
      position: relative;

      .quote-icon {
        color: rgba(255, 255, 255, 0.25);
        font-size: 3.5rem;
        position: absolute;
        top: -1.2rem;
        left: -1.5rem;
      }

      .quote-text {
        color: white;
        font-size: 1.5rem;
        font-weight: 400;
        line-height: 1.6;
        margin-bottom: 1.5rem;
        font-style: italic;
        position: relative;
        z-index: 2;
      }

      .quote-author {
        text-align: right;
        color: rgba(255, 255, 255, 0.85);
        font-weight: 600;
        font-size: 1.1rem;
      }
    }
  }

  @media (max-width: 768px) {
    .page-header {
      .title {
        font-size: 2rem;
      }

      .subtitle {
        font-size: 1rem;
      }
    }

    .section-title {
      font-size: 1.5rem;
      padding-left: 1.8rem;

      svg {
        font-size: 1.3rem;
        top: 0.1rem;
      }
    }

    .quote-section {
      padding: 2rem 1.5rem;

      .quote-content {
        .quote-text {
          font-size: 1.2rem;
        }
      }
    }
  }
}
</style>
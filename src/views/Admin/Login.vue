<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1 class="login-title">凌寒科技</h1>
        <p class="login-subtitle">欢迎回来，请登录您的账户</p>
      </div>

      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="username" class="input-label">
            <font-awesome-icon icon="fa-solid fa-user" class="input-icon" />
            用户名
          </label>
          <input type="text" id="username" class="form-input" v-model="loginForm.username" placeholder="请输入用户名"
            required />
        </div>

        <div class="form-group">
          <label for="password" class="input-label">
            <font-awesome-icon icon="fa-solid fa-lock" class="input-icon" />
            密码
          </label>
          <div class="password-input-container">
            <input :type="passwordVisible ? 'text' : 'password'" id="password" class="form-input"
              v-model="loginForm.password" placeholder="请输入密码" required />
            <button type="button" class="toggle-password" @click="togglePasswordVisibility">
              <font-awesome-icon :icon="passwordVisible ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'" />
            </button>
          </div>
        </div>

        <button type="submit" class="login-button" :class="{ 'loading': isLoading }" :disabled="isLoading">
          <span v-if="!isLoading">登录</span>
          <font-awesome-icon v-else icon="fa-solid fa-spinner" spin />
        </button>

      </form>

      <div class="login-footer">
        <div class="footer-links">
          <a href="#" @click.prevent="goToForgotPassword"><font-awesome-icon icon="fa-solid fa-key" /> 忘记密码?点我找回</a>
        </div>
        <p class="copyright">© {{ year }} 凌寒管理系统</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import http, { baseURL } from '@/http/http'

interface LoginForm {
  username: string;
  password: string;
  timestamp?: number;
}

interface LoginResponse {
  code: number;
  msg: string;
  data: {
    token: string;
    [key: string]: any;
  };
}

const passwordVisible = ref(false)
const year = ref(new Date().getFullYear());

const router = useRouter()
const loginForm = reactive<LoginForm>({
  username: '',
  password: '',
  timestamp: Date.now()
})
const isLoading = ref(false)

const togglePasswordVisibility = () => {
  passwordVisible.value = !passwordVisible.value
}

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    ElMessage({
      message: '用户名和密码不能为空',
      type: 'error'
    })
    return
  }

  loginForm.timestamp = Date.now();

  isLoading.value = true

  try {
    console.log('发送登录请求:', loginForm)
    const response: LoginResponse = await http.post('/api/login', loginForm)
    console.log('登录成功:', response)

    if (response.code === 1) {
      localStorage.setItem('authToken', response.data.token)
      localStorage.setItem('userInfo', JSON.stringify({ username: loginForm.username }))
      router.push('/lh-admin/mdEditor')
    } else {
      ElMessage({
        message: response.msg || '登录失败',
        type: 'error'
      })
    }
  } catch (error: any) {
    ElMessage({
      message: error.message || '登录失败，请稍后重试',
      type: 'error'
    })
    console.error('登录失败:', error)
  } finally {
    isLoading.value = false
  }
}

const goToForgotPassword = () => {
  router.push('/lh-admin/forgot-password')
}
</script>

<style lang="scss" scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 1.5rem;

  .login-card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
    overflow: hidden;

    .login-header {
      padding: 2.5rem 2rem 1.5rem;
      text-align: center;
      background-color: #4285f4;
      color: white;
      border-radius: 12px 12px 0 0;

      .login-title {
        font-size: 1.8rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
      }

      .login-subtitle {
        font-size: 0.95rem;
        opacity: 0.9;
      }
    }

    .login-form {
      padding: 2rem;

      .form-group {
        margin-bottom: 1.5rem;

        .input-label {
          display: flex;
          align-items: center;
          font-size: 0.9rem;
          color: #5a6778;
          font-weight: 500;
          margin-bottom: 0.5rem;

          .input-icon {
            margin-right: 0.7rem;
            color: #4285f4;
          }
        }

        // 添加密码输入框容器样式
        .password-input-container {
          position: relative;

          .form-input {
            width: 100%;
            padding: 0.85rem 1rem;
            padding-right: 3rem;
            font-size: 1rem;
            border: 1px solid #e1e4e8;
            border-radius: 8px;
            transition: all 0.2s;
            background-color: #f8fafc;

            &:focus {
              outline: none;
              border-color: #4285f4;
              box-shadow: 0 0 0 3px rgba(66, 133, 244, 0.1);
              background-color: white;
            }

            &::placeholder {
              color: #a0aec0;
            }
          }

          .toggle-password {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            cursor: pointer;
            color: #718096;
            padding: 4px;

            &:hover {
              color: #4285f4;
            }
          }
        }

        .form-input {
          width: 100%;
          padding: 0.85rem 1rem;
          font-size: 1rem;
          border: 1px solid #e1e4e8;
          border-radius: 8px;
          transition: all 0.2s;
          background-color: #f8fafc;

          &:focus {
            outline: none;
            border-color: #4285f4;
            box-shadow: 0 0 0 3px rgba(66, 133, 244, 0.1);
            background-color: white;
          }

          &::placeholder {
            color: #a0aec0;
          }
        }
      }

      .login-button {
        width: 100%;
        padding: 0.9rem;
        background-color: #4285f4;
        color: white;
        font-weight: 600;
        font-size: 1rem;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s;
        margin-top: 0.5rem;
        position: relative;
        overflow: hidden;

        &:hover {
          background-color: #3367d6;
        }

        &:disabled {
          background-color: #b0c8f9;
          cursor: not-allowed;
        }

        &.loading {
          padding-left: 3rem;
        }
      }

      .error-message {
        display: flex;
        align-items: center;
        color: #e53e3e;
        background-color: #fff5f5;
        padding: 0.8rem;
        border-radius: 8px;
        font-size: 0.9rem;
        margin-top: 1.2rem;
        border: 1px solid #fed7d7;

        svg {
          margin-right: 0.5rem;
        }
      }
    }

    .login-footer {
      padding: 1rem 2rem;
      text-align: center;
      background-color: #f8fafc;
      border-top: 1px solid #edf2f7;
      border-radius: 0 0 12px 12px;

      .footer-links {
        display: flex;
        justify-content: center;
        gap: 1.5rem;
        margin-bottom: 1rem;

        a {
          color: #4a5568;
          text-decoration: none;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          transition: color 0.2s;

          svg {
            margin-right: 0.4rem;
            font-size: 0.8rem;
          }

          &:hover {
            color: #4285f4;
          }
        }
      }

      .copyright {
        color: #718096;
        font-size: 0.8rem;
      }
    }
  }
}

@media (max-width: 480px) {
  .login-container {
    padding: 1rem;

    .login-card {
      .login-header {
        padding: 2rem 1.5rem 1rem;
      }

      .login-form {
        padding: 1.5rem;
      }

      .login-footer {
        padding: 1rem;

        .footer-links {
          flex-direction: column;
          gap: 0.8rem;
        }
      }
    }
  }
}
</style>
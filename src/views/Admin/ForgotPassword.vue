<template>
    <div class="forgot-password-container">
        <div class="forgot-password-card">
            <div class="forgot-password-header">
                <h1 class="forgot-password-title">凌寒科技</h1>
                <p class="forgot-password-subtitle">找回您的账户密码</p>
            </div>

            <form class="forgot-password-form" @submit.prevent="handleSubmit">
                <div class="form-group">
                    <label for="email" class="input-label">
                        <font-awesome-icon icon="fa-solid fa-envelope" class="input-icon" />
                        邮箱地址
                    </label>
                    <input type="email" id="email" class="form-input" v-model="form.email" placeholder="请输入注册邮箱"
                        required />
                </div>

                <div class="form-group" v-if="step === 1">
                    <label for="captcha" class="input-label">
                        <font-awesome-icon icon="fa-solid fa-shield-alt" class="input-icon" />
                        验证码
                    </label>
                    <div class="captcha-input-container">
                        <input type="text" id="captcha" class="form-input" v-model="form.captcha" placeholder="请输入验证码"
                            required />
                        <button type="button" class="captcha-button" :disabled="captchaCooldown > 0"
                            @click="sendCaptcha">
                            {{ captchaButtonText }}
                        </button>
                    </div>
                </div>

                <div class="form-group" v-if="step === 2">
                    <label for="newPassword" class="input-label">
                        <font-awesome-icon icon="fa-solid fa-lock" class="input-icon" />
                        新密码
                    </label>
                    <div class="password-input-container">
                        <input :type="passwordVisible ? 'text' : 'password'" id="newPassword" class="form-input"
                            v-model="form.newPassword" placeholder="请输入新密码" required />
                        <button type="button" class="toggle-password" @click="togglePasswordVisibility">
                            <font-awesome-icon :icon="passwordVisible ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'" />
                        </button>
                    </div>
                </div>

                <div class="form-group" v-if="step === 2">
                    <label for="confirmPassword" class="input-label">
                        <font-awesome-icon icon="fa-solid fa-lock" class="input-icon" />
                        确认密码
                    </label>
                    <div class="password-input-container">
                        <input :type="confirmPasswordVisible ? 'text' : 'password'" id="confirmPassword"
                            class="form-input" v-model="form.confirmPassword" placeholder="请再次输入新密码" required />
                        <button type="button" class="toggle-password" @click="toggleConfirmPasswordVisibility">
                            <font-awesome-icon
                                :icon="confirmPasswordVisible ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'" />
                        </button>
                    </div>
                </div>

                <button type="submit" class="submit-button" :class="{ 'loading': isLoading }" :disabled="isLoading">
                    <span v-if="!isLoading">{{ step === 1 ? '下一步' : '重置密码' }}</span>
                    <font-awesome-icon v-else icon="fa-solid fa-spinner" spin />
                </button>

                <div class="step-indicator">
                    <div class="step" :class="{ 'active': step === 1 }">1. 验证邮箱</div>
                    <div class="step-line"></div>
                    <div class="step" :class="{ 'active': step === 2 }">2. 重置密码</div>
                </div>
            </form>

            <div class="forgot-password-footer">
                <div class="footer-links">
                    <a href="#" @click.prevent="goBackToLogin">
                        <font-awesome-icon icon="fa-solid fa-arrow-left" /> 返回登录
                    </a>
                </div>
                <p class="copyright">© {{ year }} 凌寒管理系统</p>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

interface ForgotPasswordForm {
    email: string;
    captcha: string;
    newPassword: string;
    confirmPassword: string;
}

const router = useRouter()
const form = reactive<ForgotPasswordForm>({
    email: '',
    captcha: '',
    newPassword: '',
    confirmPassword: ''
})
const step = ref(1)
const passwordVisible = ref(false)
const confirmPasswordVisible = ref(false)
const isLoading = ref(false)
const captchaCooldown = ref(0)
const year = ref(new Date().getFullYear())

let cooldownTimer: number | null = null

const captchaButtonText = computed(() => {
    if (captchaCooldown.value > 0) {
        return `${captchaCooldown.value}秒后重发`
    }
    return '发送验证码'
})

const togglePasswordVisibility = () => {
    passwordVisible.value = !passwordVisible.value
}

const toggleConfirmPasswordVisibility = () => {
    confirmPasswordVisible.value = !confirmPasswordVisible.value
}

const sendCaptcha = () => {
    if (!form.email) {
        ElMessage({
            message: '请输入邮箱地址',
            type: 'warning'
        })
        return
    }
    ElMessage({
        message: '验证码已发送至您的邮箱',
        type: 'success'
    })
    captchaCooldown.value = 60
    cooldownTimer = window.setInterval(() => {
        captchaCooldown.value -= 1
        if (captchaCooldown.value <= 0) {
            if (cooldownTimer) {
                clearInterval(cooldownTimer)
                cooldownTimer = null
            }
        }
    }, 1000)
}

const handleSubmit = async () => {
    if (step.value === 1) {
        if (!form.email || !form.captcha) {
            ElMessage({
                message: '请输入邮箱和验证码',
                type: 'error'
            })
            return
        }
        isLoading.value = true
        setTimeout(() => {
            isLoading.value = false
            step.value = 2
            ElMessage({
                message: '验证成功，请设置新密码',
                type: 'success'
            })
        }, 1000)
    } else {
        if (!form.newPassword || !form.confirmPassword) {
            ElMessage({
                message: '请输入新密码和确认密码',
                type: 'error'
            })
            return
        }
        if (form.newPassword !== form.confirmPassword) {
            ElMessage({
                message: '两次输入的密码不一致',
                type: 'error'
            })
            return
        }
        isLoading.value = true
        setTimeout(() => {
            isLoading.value = false
            ElMessage({
                message: '密码重置成功，请使用新密码登录',
                type: 'success'
            })
            router.push('/admin/login')
        }, 1500)
    }
}

const goBackToLogin = () => {
    router.push('/lh-admin/login')
}

const switchToRegister = () => {
    ElMessage({
        message: '注册功能暂未开放',
        type: 'info'
    })
}

onUnmounted(() => {
    if (cooldownTimer) {
        clearInterval(cooldownTimer)
    }
})
</script>

<style lang="scss" scoped>
.forgot-password-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 1.5rem;

    .forgot-password-card {
        background: white;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 450px;
        overflow: hidden;

        .forgot-password-header {
            padding: 2.5rem 2rem 1.5rem;
            text-align: center;
            background-color: #4285f4;
            color: white;
            border-radius: 12px 12px 0 0;

            .forgot-password-title {
                font-size: 1.8rem;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }

            .forgot-password-subtitle {
                font-size: 0.95rem;
                opacity: 0.9;
            }
        }

        .forgot-password-form {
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

                .captcha-input-container {
                    position: relative;

                    .form-input {
                        width: 100%;
                        padding: 0.85rem 1rem;
                        padding-right: 7rem;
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

                    .captcha-button {
                        position: absolute;
                        right: 4px;
                        top: 50%;
                        transform: translateY(-50%);
                        background-color: #4285f4;
                        color: white;
                        border: none;
                        border-radius: 6px;
                        padding: 0.5rem 0.8rem;
                        font-size: 0.85rem;
                        cursor: pointer;
                        transition: background-color 0.2s;

                        &:hover:not(:disabled) {
                            background-color: #3367d6;
                        }

                        &:disabled {
                            background-color: #b0c8f9;
                            cursor: not-allowed;
                        }
                    }
                }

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

            .submit-button {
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
                margin-top: 1rem;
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

            .step-indicator {
                display: flex;
                align-items: center;
                justify-content: center;
                margin-top: 2rem;
                gap: 1rem;

                .step {
                    padding: 0.5rem 1rem;
                    border-radius: 20px;
                    background-color: #e2e8f0;
                    color: #718096;
                    font-size: 0.9rem;
                    transition: all 0.3s;

                    &.active {
                        background-color: #4285f4;
                        color: white;
                    }
                }

                .step-line {
                    width: 40px;
                    height: 2px;
                    background-color: #e2e8f0;
                }
            }
        }

        .forgot-password-footer {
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
    .forgot-password-container {
        padding: 1rem;

        .forgot-password-card {
            .forgot-password-header {
                padding: 2rem 1.5rem 1rem;
            }

            .forgot-password-form {
                padding: 1.5rem;

                .step-indicator {
                    flex-direction: column;
                    gap: 0.5rem;

                    .step-line {
                        width: 2px;
                        height: 20px;
                    }
                }
            }

            .forgot-password-footer {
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
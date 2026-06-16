<template>
    <div ref="toolbarContainer" class="floating-toolbar" :class="settings.toolbarPosition" :style="toolbarStyle">
        <el-tooltip :hide-after="50" content="回到顶部" placement="left">
            <button class="toolbar-button" @click="scrollToTop" aria-label="滚动到顶部">
                <font-awesome-icon icon="fa-solid fa-chevron-up" />
            </button>
        </el-tooltip>
        <el-tooltip :hide-after="50" content="设置" placement="left">
            <button class="toolbar-button" @click="toggleSettingsPanel" aria-label="打开设置">
                <font-awesome-icon icon="fa-solid fa-gear" />
            </button>
        </el-tooltip>
        <div v-show="settingsVisible" class="settings-panel" :class="settings.toolbarPosition">
            <div class="settings-header">
                <h3>设置</h3>
                <button class="close-btn" @click="closeSettings">
                    <font-awesome-icon icon="fa-solid fa-xmark" />
                </button>
            </div>
            <div class="settings-body">
                <div class="setting-item">
                    <label>
                        <input type="checkbox" v-model="settings.showScrollTopHint">
                        显示滚动到顶部提示
                    </label>
                </div>
                <div class="setting-item">
                    <label>工具栏位置</label>
                    <select v-model="settings.toolbarPosition">
                        <option value="bottom-right">右下角</option>
                        <option value="bottom-left">左下角</option>
                        <option value="top-right">右上角</option>
                        <option value="top-left">左上角</option>
                    </select>
                </div>
                <div class="setting-item">
                    <label>工具栏尺寸</label>
                    <div class="size-slider">
                        <button class="size-btn small" :class="{ active: settings.toolbarSize === 'small' }"
                            @click="settings.toolbarSize = 'small'">
                            S
                        </button>
                        <button class="size-btn medium" :class="{ active: settings.toolbarSize === 'medium' }"
                            @click="settings.toolbarSize = 'medium'">
                            M
                        </button>
                        <button class="size-btn large" :class="{ active: settings.toolbarSize === 'large' }"
                            @click="settings.toolbarSize = 'large'">
                            L
                        </button>
                    </div>
                </div>
            </div>
            <div class="settings-footer">
                <button class="save-btn" @click="saveSettings">保存设置</button>
                <button class="reset-btn" @click="resetSettings">恢复默认</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'

const toolbarContainer = ref<HTMLElement | null>(null)
const settingsVisible = ref(false)

const defaultSettings = {
    showScrollTopHint: true,
    toolbarPosition: 'bottom-right',
    toolbarSize: 'medium' as 'small' | 'medium' | 'large'
}

const settings = reactive({ ...defaultSettings })

const toolbarStyle = computed(() => {
    const sizeMap = {
        small: { size: 40, icon: 14 },
        medium: { size: 48, icon: 18 },
        large: { size: 56, icon: 22 }
    }

    const validSize = ['small', 'medium', 'large'].includes(settings.toolbarSize) 
        ? settings.toolbarSize 
        : 'medium'
    
    const size = sizeMap[validSize as keyof typeof sizeMap]
    return {
        '--button-size': `${size.size}px`,
        '--icon-size': `${size.icon}px`
    }
})

onMounted(() => {
    loadSettings()
})

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })

    if (settings.showScrollTopHint) {
        ElMessage.info('已滚动到页面顶部')
    }
}

const toggleSettingsPanel = () => {
    settingsVisible.value = !settingsVisible.value
}

const closeSettings = () => {
    settingsVisible.value = false
}

const saveSettings = () => {
    localStorage.setItem('toolbarSettings', JSON.stringify(settings))
    ElMessage.success('设置已保存')
}

const resetSettings = () => {
    Object.assign(settings, defaultSettings)
    saveSettings()
}

const loadSettings = () => {
    const savedSettings = localStorage.getItem('toolbarSettings')
    if (savedSettings) {
        try {
            const parsedSettings = JSON.parse(savedSettings)
            if (['small', 'medium', 'large'].includes(parsedSettings.toolbarSize)) {
                settings.toolbarSize = parsedSettings.toolbarSize
            }
            if (typeof parsedSettings.showScrollTopHint === 'boolean') {
                settings.showScrollTopHint = parsedSettings.showScrollTopHint
            }
            if (['bottom-right', 'bottom-left', 'top-right', 'top-left'].includes(parsedSettings.toolbarPosition)) {
                settings.toolbarPosition = parsedSettings.toolbarPosition
            }
        } catch (e) {
            console.error('加载设置失败', e)
        }
    }
}
</script>

<style lang="scss" scoped>
@use "sass:color";

$primary-color: #8a2be2;
$light-gray: #f5f7fa;
$text-dark: #2d3748;
$border-light: #e2e8f0;
$white: #fff;
$shadow-light: rgba(0, 0, 0, 0.1);

.floating-toolbar {
    position: fixed;
    display: flex;
    flex-direction: column;
    gap: 14px;
    z-index: 1000;
    transition: all 0.3s ease;

    &.bottom-right {
        bottom: 25px;
        right: 25px;
    }

    &.bottom-left {
        bottom: 25px;
        left: 25px;
    }

    &.top-right {
        top: 25px;
        right: 25px;
    }

    &.top-left {
        top: 25px;
        left: 25px;
    }

    .toolbar-button {
        width: var(--button-size);
        height: var(--button-size);
        background: white;
        color: $primary-color;
        border: 1px solid $border-light;
        border-radius: 8px;
        display: flex;
        justify-content: center;
        align-items: center;
        box-shadow: 0 4px 12px $shadow-light;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: var(--icon-size);

        &:hover {
            background: $primary-color;
            border: 1px solid $primary-color;
            color: color.adjust($white, $lightness: -10%);
        }
    }

    .settings-panel {
        position: absolute;
        background: white;
        border-radius: 14px;
        box-shadow: 0 8px 30px $shadow-light;
        padding: 0;
        overflow: hidden;
        z-index: 1050;
        width: 280px;

        &.bottom-right {
            bottom: calc(100% + 15px);
            right: 0;
        }

        &.bottom-left {
            bottom: calc(100% + 15px);
            left: 0;
        }

        &.top-right {
            top: calc(100% + 15px);
            right: 0;
        }

        &.top-left {
            top: calc(100% + 15px);
            left: 0;
        }

        .settings-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            background: white;
            color: $text-dark;
            border-bottom: 1px solid $border-light;

            h3 {
                margin: 0;
                font-size: 18px;
                font-weight: 600;
            }

            .close-btn {
                background: none;
                border: none;
                color: $text-dark;
                cursor: pointer;
                font-size: 18px;
                transition: color 0.2s;

                &:hover {
                    color: $primary-color;
                }
            }
        }

        .settings-body {
            max-height: 400px;
            overflow-y: auto;
            padding: 16px;

            .setting-item {
                padding: 14px 0;
                border-bottom: 1px solid $border-light;

                label {
                    display: flex;
                    align-items: center;
                    font-size: 14px;
                    color: $text-dark;
                    font-weight: 500;
                    cursor: pointer;

                    input[type="checkbox"] {
                        appearance: none;
                        width: 18px;
                        height: 18px;
                        border: 2px solid $border-light;
                        border-radius: 4px;
                        margin-right: 12px;
                        position: relative;
                        cursor: pointer;

                        &:checked {
                            border-color: $primary-color;

                            &::after {
                                content: '✓';
                                position: absolute;
                                top: 50%;
                                left: 50%;
                                transform: translate(-50%, -50%);
                                color: $primary-color;
                                font-size: 12px;
                            }
                        }
                    }
                }

                select {
                    width: 100%;
                    padding: 8px 12px;
                    border: 1px solid $border-light;
                    border-radius: 8px;
                    margin-top: 8px;
                    background: $light-gray;
                    color: $text-dark;
                    font-size: 14px;
                    cursor: pointer;

                    &:focus {
                        outline: none;
                        border-color: $primary-color;
                    }
                }

                .size-slider {
                    display: flex;
                    gap: 10px;
                    margin-top: 10px;

                    .size-btn {
                        flex: 1;
                        padding: 8px;
                        border: none;
                        border-radius: 8px;
                        background: $light-gray;
                        color: $text-dark;
                        cursor: pointer;
                        font-weight: 600;
                        transition: all 0.2s ease;

                        &:hover {
                            background: color.adjust($light-gray, $lightness: -5%);
                        }

                        &.active {
                            background: $primary-color;
                            color: white;
                        }
                    }
                }
            }
        }

        .settings-footer {
            padding: 16px;
            display: flex;
            justify-content: space-between;
            gap: 10px;

            button {
                flex: 1;
                padding: 10px;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                transition: background 0.2s;
            }

            .save-btn {
                background: $primary-color;
                color: white;

                &:hover {
                    background: color.adjust($primary-color, $lightness: -10%);
                }
            }

            .reset-btn {
                background: #e2e8f0;
                color: $text-dark;

                &:hover {
                    background: color.adjust(#e2e8f0, $lightness: -5%);
                }
            }
        }
    }
}

@media (max-width: 768px) {
    .floating-toolbar {
        gap: 12px;

        &.bottom-right,
        &.top-right {
            right: 15px;
        }

        &.bottom-left,
        &.top-left {
            left: 15px;
        }

        &.bottom-right,
        &.bottom-left {
            bottom: 15px;
        }

        &.top-right,
        &.top-left {
            top: 15px;
        }

        .settings-panel {
            width: 260px;
        }
    }
}
</style>
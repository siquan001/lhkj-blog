<template>
    <!-- 没错我就是无敌div大王 -->
    <div class="Boxxx">
        <div class="CenImgContainer">
            <div class="carousel-container">
                <div class="carousel-slide" v-for="(slide, index) in slides" :key="slide.id"
                    :class="{ active: index === currentIndex }">
                    <div class="slide-background" :style="{ backgroundImage: `url(${slide.image})` }">
                        <div class="slide-content-wrapper">
                            <div class="slide-content">
                                <h2 class="slide-title">{{ slide.title }}</h2>
                                <p class="slide-description">
                                    <span class="typewriter-text">{{ displayedText }}</span>
                                    <span class="cursor">|</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="scroll-down-arrow" @click="scrollDown">
            <font-awesome-icon icon="fa-solid fa-chevron-down" class="ToBottonIcon" />
            <font-awesome-icon icon="fa-solid fa-chevron-down" class="ToBottonIcon" />
            <font-awesome-icon icon="fa-solid fa-chevron-down" class="ToBottonIcon" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed, inject } from 'vue'

interface Slide {
    id: number,
    image: string
    title: string
    content: string
}

const slides = ref<Slide[]>([])
const currentIndex = ref<number>(0)
const slideInterval = ref<number | null>(null)
const displayedText = ref<string>('')
const textIndex = ref<number>(0)
const typingInterval = ref<number | null>(null)
const textColor = ref<string>('#ffffff')

const http: any = inject('http')

const fetchBanners = async () => {
    try {
        const res: any = await http?.get('/api/index/banners')
        if (res) {
            slides.value = res.data.data.bannerlist
        }
    } catch (error) {
        console.error('获取轮播图数据失败:', error)
    }
}

const scrollDown = () => {
    console.log('clicked');
    const currentTop: number = window.scrollY || document.documentElement.scrollTop;
    const windowHeight: number = window.innerHeight;
    const targetTop: number = currentTop + windowHeight;
    window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
    });
}

const colors = [
    '#ff6b6b', '#4ecdc4', '#45b7d1', '#ffbe0b', '#fb5607',
    '#ff006e', '#8338ec', '#3a86ff', '#38b000', '#9ef01a'
]

const currentContent = computed(() => {
    return slides.value[currentIndex.value]?.content || ''
})

const typeText = (): void => {
    stopTyping()

    displayedText.value = ''
    textIndex.value = 0

    typingInterval.value = window.setInterval(() => {
        if (textIndex.value < currentContent.value.length) {
            displayedText.value += currentContent.value.charAt(textIndex.value)
            textIndex.value++
            textColor.value = colors[Math.floor(Math.random() * colors.length)]
        } else {
            stopTyping()
        }
    }, 100)
}

const stopTyping = (): void => {
    if (typingInterval.value) {
        clearInterval(typingInterval.value)
        typingInterval.value = null
    }
}

const nextSlide = (): void => {
    currentIndex.value = (currentIndex.value + 1) % slides.value.length
}

const startAutoSlide = (): void => {
    stopAutoSlide()
    slideInterval.value = window.setInterval(() => {
        nextSlide()
    }, 4500)
}

const stopAutoSlide = (): void => {
    if (slideInterval.value) {
        clearInterval(slideInterval.value)
        slideInterval.value = null
    }
}

watch(currentIndex, () => {
    setTimeout(() => {
        typeText()
    }, 500)
})

onMounted(() => {
    fetchBanners().then(() => {
        if (slides.value.length > 0) {
            startAutoSlide()
            setTimeout(() => {
                typeText()
            }, 500)
        }
    })
})

onUnmounted(() => {
    stopAutoSlide()
    stopTyping()
})
</script>

<style scoped lang="scss">
.ToBottonIcon {
    font-size: 1.5rem;
}

.CenImgContainer {
    width: 100%;
    height: 100vh;
    overflow: hidden;
    position: relative;
}

.carousel-container {
    width: 100%;
    height: 100%;
    position: relative;
}

.carousel-slide {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 1s ease-in-out;

    &.active {
        opacity: 1;
    }
}

.slide-background {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    position: relative;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        background:
            linear-gradient(180deg, rgba(4, 12, 28, 0.24) 0%, rgba(5, 15, 35, 0.52) 100%),
            radial-gradient(circle at 20% 14%, rgba(99, 102, 241, 0.26), transparent 42%),
            radial-gradient(circle at 78% 84%, rgba(14, 165, 233, 0.18), transparent 40%);
    }

    .slide-content-wrapper {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeInOut 4.5s infinite;
        position: relative;
        z-index: 1;

        @keyframes fadeInOut {

            0%,
            100% {
                opacity: 0.8;
                transform: scale(1);
            }

            50% {
                opacity: 1;
                transform: scale(1.02);
            }
        }
    }
}

.slide-content {
    text-align: center;
    color: white;
    z-index: 2;
    width: min(88vw, 860px);
    padding: 2rem 2.2rem;
    border-radius: var(--radius-lg);
    backdrop-filter: blur(6px);

    .slide-title {
        font-size: clamp(2rem, 4vw, 3.2rem);
        font-weight: 700;
        margin-bottom: 1.35rem;
        text-shadow: 2px 4px 18px rgba(0, 0, 0, 0.45);
        color: white;
        user-select: text;
        letter-spacing: 0.04em;
    }

    .slide-description {
        font-size: clamp(1rem, 2.4vw, 1.36rem);
        font-weight: 500;
        text-shadow: 1px 2px 10px rgba(0, 0, 0, 0.45);
        user-select: text;

        .typewriter-text {
            display: inline-block;
            background: linear-gradient(90deg, #e0f2fe, #bfdbfe, #7dd3fc, #fef9c3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-size: 300% 300%;
            animation: rainbow 4s ease-in-out infinite;
            user-select: text;
        }

        .cursor {
            display: inline-block;
            animation: blink 1s infinite;
            margin-left: 5px;
            background: linear-gradient(90deg, #e0f2fe, #bfdbfe, #7dd3fc, #fef9c3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-size: 300% 300%;
            animation: rainbow 3s ease-in-out infinite;
            user-select: text;
        }
    }
}

.scroll-down-arrow {
    position: absolute;
    bottom: 42px;
    left: 50%;
    transform: translateX(-50%);
    cursor: pointer;
    z-index: 2;
    transition: all 0.3s ease;

    &:hover {
        transform: translateX(-50%) scale(1.06);
    }
}

.ToBottonIcon {
    font-size: 1.85rem;
    text-shadow: 0 2px 12px rgba(7, 12, 24, 0.7);
    position: absolute;
    transform: translate(-50%, -80px);
    opacity: 0;
    color: #dbeafe;

    &:nth-child(1) {
        animation: up-down-move 3s linear infinite;
    }

    &:nth-child(2) {
        animation: up-down-move 3s 1s linear infinite;
    }

    &:nth-child(3) {
        animation: up-down-move 3s 2s linear infinite;
    }
}

@keyframes rainbow {
    0% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }

    100% {
        background-position: 0% 50%;
    }
}

@keyframes up-down-move {
    0% {
        opacity: 0;
        transform: translate(-50%, -138px);
    }

    50% {
        opacity: 1;
        transform: translate(-50%, -120px);
    }

    100% {
        opacity: 0;
        transform: translate(-50%, -102px);
    }
}

@keyframes blink {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0;
    }
}

@media (max-width: 768px) {
    .slide-content {
        padding: 1.2rem 1.1rem;
    }

    .scroll-down-arrow {
        bottom: 32px;
    }
}
</style>

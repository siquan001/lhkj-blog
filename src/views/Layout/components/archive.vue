<template>
    <div class="title">归档</div>
    <div class="archive-container">
        <div class="timeline">
            <div v-for="(item, index) in timelineItems" :key="index" class="timeline-item"
                :class="{ 'year-item': item.type === 'year', 'month-item': item.type === 'month', 'day-item': item.type === 'day' }">
                <div class="timeline-node">
                    <div class="node-circle"
                        :style="item.type === 'year' ? largeNode : item.type === 'month' ? mediumNode : smallNode">
                    </div>
                </div>

                <div class="timeline-content">
                    <div v-if="item.type === 'year'" class="year-content">
                        <div class="year-text">{{ item.text }}</div>
                    </div>

                    <div v-if="item.type === 'month'" class="month-content">
                        <div class="month-text">{{ item.text }}</div>
                    </div>

                    <div v-if="item.type === 'day'" class="day-content">
                        <div class="date">{{ item.date }}</div>
                        <div class="title">{{ item.title }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { ref, onMounted, inject } from 'vue';

interface TimelineItem {
    type: 'year' | 'month' | 'day';
    text?: string;
    date?: string;
    title?: string;
}

const timelineItems = ref<TimelineItem[]>([]);

const largeNode = {
    width: '24px',
    height: '24px',
    borderWidth: '4px',
    borderColor: '#8a2be2'
};
const mediumNode = {
    width: '18px',
    height: '18px',
    borderWidth: '3px',
    borderColor: '#a86cf4'
};
const smallNode = {
    width: '12px',
    height: '12px',
    borderWidth: '2px',
    borderColor: '#c7a7ff'
};

const http: any = inject('http');

const fetchArchiveData = async () => {
    try {
        const res: any = await http?.get('/api/archive');
        if (res.data.code === 200) {
            timelineItems.value = res.data.data;
        }
    } catch (error) {
        ElMessage.error('获取归档数据失败');
    }
};

onMounted(() => {
    fetchArchiveData();
});
</script>

<style scoped lang="scss">
.title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #333333;
    margin-bottom: 1.5rem;
    text-align: center;
}

.archive-container {
    padding: 2rem;
    background-color: #ffffff;
    display: flex;
    justify-content: center;
    align-items: center;

    .timeline {
        position: relative;
        max-width: 700px;
        width: 100%;

        &::before {
            content: '';
            position: absolute;
            top: 0;
            bottom: 0;
            left: 28px;
            width: 2px;
            background: linear-gradient(to bottom, #e0d0ff, #d0c0f0);
            z-index: 1;
        }
    }

    .timeline-item {
        position: relative;
        padding: 22px 0;
        z-index: 2;

        .timeline-node {
            position: absolute;
            left: 29px;
            text-align: center;
            margin: 0 auto;
            padding: auto;
            display: flex;
            justify-content: center;
            align-items: center;
            transform: translateY(-50%);
            top: 50%;

            .node-circle {
                position: absolute;
                border: 3px solid #5e72e4;
                border-radius: 50%;
                background-color: white;
                z-index: 2;
            }
        }

        .timeline-content {
            margin-left: 60px;
            padding: 20px;
            border-radius: 10px;
        }
    }

    .year-content {
        .year-text {
            font-size: 2.2rem;
            font-weight: 700;
            color: #af7ac5;
            letter-spacing: 0.5px;
        }
    }

    .month-content {
        .month-text {
            font-size: 1.6rem;
            font-weight: 600;
            color: #af7ac5;
        }
    }

    .day-content {
        display: flex;
        align-items: center;

        .date {
            font-size: 1.2rem;
            font-weight: 600;
            color: #af7ac5;
            letter-spacing: 0.5px;
        }

        .title {
            font-size: 1.3rem;
            color: #333;
            margin-bottom: 0;
            line-height: 1.5;
            cursor: pointer;
            font-weight: 500;
            position: relative;
            padding-left: 20px;
            transition: all 0.3s ease;
            &:hover {
                color: #c2a8ff;
            }
        }
    }

    @media (max-width: 768px) {
        padding: 1.5rem;

        .timeline::before {
            left: 16px;
        }

        .timeline-item {
            padding: 18px 0;

            .timeline-node {
                left: 16px;
            }

            .timeline-content {
                margin-left: 45px;
                padding: 15px;
            }
        }

        .year-content .year-text {
            font-size: 2rem;
        }

        .month-content .month-text {
            font-size: 1.4rem;
        }

        .day-content {
            flex-direction: column;
            align-items: flex-start;

            .date {
                margin-bottom: 8px;
                padding-right: 0;
                border-bottom: 1px solid #f0f0f0;
                padding-bottom: 8px;
                width: 100%;
                font-size: 1.1rem;
            }
        }
    }
}
</style>
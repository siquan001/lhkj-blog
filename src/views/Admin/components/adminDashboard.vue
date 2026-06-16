<template>
    <div class="dashboard-container">
        <el-row :gutter="20" class="stats-grid">
            <el-col :xs="24" :sm="12" :md="6" :lg="6" v-for="(stat, index) in stats" :key="index">
                <el-card class="stat-card" shadow="hover">
                    <div class="stat-card-header">
                        <div class="stat-card-title">{{ stat.title }}</div>
                    </div>
                    <div class="stat-card-value">{{ stat.value }}</div>
                    <div class="stat-card-desc">
                        <span :class="stat.trend > 0 ? 'text-success' : 'text-danger'">
                            <i :class="stat.trend > 0 ? 'el-icon-top' : 'el-icon-bottom'"></i>
                            {{ Math.abs(stat.trend) }}%
                        </span>
                        较上月
                    </div>
                </el-card>
            </el-col>
        </el-row>

        <el-row :gutter="20" class="charts-container">
            <el-col :xs="24" :sm="24" :md="16" :lg="16">
                <el-card class="chart-card">
                    <div class="chart-header">
                        <div class="chart-title">访问量趋势</div>
                        <div class="chart-actions">
                            <el-select v-model="trafficRange" @change="updateTrafficChart">
                                <el-option label="最近7天" value="7"></el-option>
                                <el-option label="最近30天" value="30"></el-option>
                                <el-option label="最近90天" value="90"></el-option>
                            </el-select>
                        </div>
                    </div>
                    <div class="chart-container">
                        <div id="trafficChart" style="height: 300px; width: 100%"></div>
                    </div>
                </el-card>
            </el-col>

            <el-col :xs="24" :sm="24" :md="8" :lg="8">
                <el-card class="chart-card">
                    <div class="chart-header">
                        <div class="chart-title">文章分类分布</div>
                        <div class="chart-actions">
                            <el-select v-model="categoryType" @change="updateCategoryChart">
                                <el-option label="按文章数" value="count"></el-option>
                                <el-option label="按浏览量" value="views"></el-option>
                            </el-select>
                        </div>
                    </div>
                    <div class="chart-container">
                        <div id="categoryChart" style="height: 300px; width: 100%"></div>
                    </div>
                </el-card>
            </el-col>
        </el-row>

        <el-card class="recent-container">
            <div class="chart-header">
                <div class="chart-title">最近活动</div>
                <div class="chart-actions">
                    <el-select v-model="activityFilter" @change="handleActivityFilterChange">
                        <el-option label="全部" value="all"></el-option>
                        <el-option label="仅文章" value="article"></el-option>
                        <el-option label="仅评论" value="comment"></el-option>
                        <el-option label="仅碎碎念" value="thought"></el-option>
                        <el-option label="仅留言" value="message"></el-option>
                    </el-select>
                </div>
            </div>
            <ul class="activity-list">
                <li v-for="(activity, index) in paginatedActivities" :key="index" class="activity-item">
                    <div class="activity-avatar">
                        <img :src="activity.avatar" :alt="activity.user" />
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">{{ activity.title }}</div>
                        <div class="activity-desc">{{ activity.description }}</div>
                        <div class="activity-time">{{ activity.time }}</div>
                    </div>
                </li>
            </ul>
            <div class="pagination-container">
                <el-pagination
                    v-model:current-page="currentPage"
                    v-model:page-size="pageSize"
                    :total="filteredActivities.length"
                    layout="prev, pager, next"
                    background
                    @current-change="handlePageChange"
                />
            </div>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted, nextTick } from 'vue';
import { ElMessage } from 'element-plus';
import * as echarts from 'echarts';

const stats = ref([
    {
        title: '总文章数',
        value: 284,
        trend: 12
    },
    {
        title: '总评论数',
        value: 1258,
        trend: 8
    },
    {
        title: '今日访问量',
        value: 1024,
        trend: 5
    },
    {
        title: '用户数',
        value: 3874,
        trend: 15
    }
]);
const trafficRange = ref('7');
const categoryType = ref('count');
const activityFilter = ref('all');
const currentPage = ref(1);
const pageSize = ref(10);

const activities = ref([
    {
        type: 'article',
        user: '张三',
        title: '新文章发布',
        description: '《2023年前端开发趋势分析》已发布',
        time: '2小时前',
        avatar: getRandomAvatar('张三')
    },
    {
        type: 'comment',
        user: '李四',
        title: '新评论发布',
        description: '用户"前端小白"评论了《JavaScript最佳实践》',
        time: '5小时前',
        avatar: getRandomAvatar('李四')
    },
    {
        type: 'thought',
        user: '王五',
        title: '新碎碎念发布',
        description: '今天天气真好，适合写代码',
        time: '昨天',
        avatar: getRandomAvatar('王五')
    },
    {
        type: 'message',
        user: '赵六',
        title: '新留言发布',
        description: '感谢你的博客，学到了很多知识',
        time: '2天前',
        avatar: getRandomAvatar('赵六')
    },
    ...Array.from({ length: 15 }, (_, i) => ({
        type: ['article', 'comment', 'thought', 'message'][Math.floor(Math.random() * 4)],
        user: `用户${i + 1}`,
        title: ['新文章发布', '新评论发布', '新碎碎念发布', '新留言发布'][Math.floor(Math.random() * 4)],
        description: `这是第${i + 1}条活动记录的描述信息`,
        time: `${i + 1}小时前`,
        avatar: getRandomAvatar(`用户${i + 1}`)
    }))
]);

function getRandomAvatar(seed: string) {
    const hash = Array.from(seed).reduce((acc, char) => {
        return acc + char.charCodeAt(0);
    }, 0);
    return `https://v2.xxapi.cn/api/head?return=302&id=${hash}`;
}

const filteredActivities = computed(() => {
    if (activityFilter.value === 'all') return activities.value;
    return activities.value.filter(a => a.type === activityFilter.value);
});

const paginatedActivities = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value;
    const end = start + pageSize.value;
    return filteredActivities.value.slice(start, end);
});

const handleActivityFilterChange = () => {
    currentPage.value = 1; // 重置到第一页
};

const handlePageChange = (page: number) => {
    currentPage.value = page;
};

const trafficInstance = ref<echarts.ECharts | null>(null);
const categoryInstance = ref<echarts.ECharts | null>(null);

const initCharts = () => {
    nextTick(() => {
        try {
            const trafficChartDom = document.getElementById('trafficChart');
            if (trafficChartDom) {
                trafficInstance.value = echarts.init(trafficChartDom);
                updateTrafficChart();
            }
            const categoryChartDom = document.getElementById('categoryChart');
            if (categoryChartDom) {
                categoryInstance.value = echarts.init(categoryChartDom);
                updateCategoryChart();
            }
        } catch (error) {
            ElMessage.error('图表初始化失败');
            console.error('图表初始化错误:', error);
        }
    });
};

const handleResize = () => {
    if (trafficInstance.value) {
        trafficInstance.value.resize();
    }
    if (categoryInstance.value) {
        categoryInstance.value.resize();
    }
};

const updateTrafficChart = () => {
    const days = parseInt(trafficRange.value);
    const labels = [];
    const pageViews = [];
    const uniqueVisitors = [];

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(`${date.getMonth() + 1}月${date.getDate()}日`);

        const baseView = 800 + Math.random() * 400;
        const baseVisitor = 500 + Math.random() * 300;

        pageViews.push(Math.round(baseView + (i === days - 1 ? 200 : 0)));
        uniqueVisitors.push(Math.round(baseVisitor + (i === days - 1 ? 150 : 0)));
    }

    if (trafficInstance.value) {
        trafficInstance.value.setOption({
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'cross',
                    label: {
                        backgroundColor: '#6a7985'
                    }
                },
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                textStyle: {
                    color: '#fff'
                },
                borderWidth: 0,
                padding: [10, 15],
                formatter: function (params: any) {
                    let result = params[0].axisValueLabel + '<br/>';
                    params.forEach((item: any) => {
                        result += `<div style="display:flex;align-items:center;margin-top:5px">
                                    <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background-color:${item.color};margin-right:8px"></span>
                                    ${item.seriesName}: ${item.value}
                                  </div>`;
                    });
                    return result;
                }
            },
            legend: {
                data: ['页面浏览量', '独立访客'],
                right: 10,
                top: 10
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                top: '15%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: labels
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    name: '页面浏览量',
                    type: 'line',
                    smooth: true,
                    data: pageViews,
                    lineStyle: {
                        width: 3
                    },
                    itemStyle: {
                        color: '#4361ee'
                    },
                    areaStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [
                                { offset: 0, color: 'rgba(67, 97, 238, 0.3)' },
                                { offset: 1, color: 'rgba(67, 97, 238, 0.05)' }
                            ]
                        }
                    },
                    emphasis: {
                        focus: 'series'
                    }
                },
                {
                    name: '独立访客',
                    type: 'line',
                    smooth: true,
                    data: uniqueVisitors,
                    lineStyle: {
                        width: 3
                    },
                    itemStyle: {
                        color: '#ff6b6b'
                    },
                    areaStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [
                                { offset: 0, color: 'rgba(255, 107, 107, 0.3)' },
                                { offset: 1, color: 'rgba(255, 107, 107, 0.05)' }
                            ]
                        }
                    },
                    emphasis: {
                        focus: 'series'
                    }
                }
            ]
        });
    }
};

const updateCategoryChart = () => {
    const categories = [
        { name: '前端开发', count: 85, views: 12500 },
        { name: '后端技术', count: 62, views: 9800 },
        { name: '数据库', count: 38, views: 7200 },
        { name: 'DevOps', count: 45, views: 8600 },
        { name: '产品设计', count: 29, views: 5400 }
    ];

    const data = categories.map(cat => ({
        value: categoryType.value === 'count' ? cat.count : cat.views,
        name: cat.name,
        itemStyle: { color: getCategoryColor(cat.name) }
    }));

    if (categoryInstance.value) {
        categoryInstance.value.setOption({
            tooltip: {
                trigger: 'item',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: '#e4e7ed',
                borderWidth: 1,
                padding: [15, 20],
                textStyle: {
                    color: '#606266',
                    fontSize: 14
                },
                extraCssText: 'box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.1); border-radius: 8px;',
                formatter: function (params: any) {
                    const { name, value, percent } = params;
                    return `<div style="font-weight: 600; margin-bottom: 12px; color: #303133; border-bottom: 1px solid #e4e7ed; padding-bottom: 8px;">
                        ${params.seriesName}
                      </div>
                      <div style="display: flex; align-items: center; justify-content: space-between; margin: 8px 0;">
                        <div style="display: flex; align-items: center;">
                          <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background-color: ${params.color}; margin-right: 8px;"></span>
                          <span style="color: #606266;">${name}:</span>
                        </div>
                        <span style="font-weight: 600; color: #303133;">${value} (${percent}%)</span>
                      </div>`;
                }
            },
            legend: {
                orient: 'vertical',
                right: 10,
                top: 'center',
                data: categories.map(c => c.name)
            },
            series: [
                {
                    name: categoryType.value === 'count' ? '文章数量' : '文章浏览量',
                    type: 'pie',
                    radius: ['40%', '70%'],
                    avoidLabelOverlap: false,
                    itemStyle: {
                        borderRadius: 10,
                        borderColor: '#fff',
                        borderWidth: 2
                    },
                    label: {
                        show: false,
                        position: 'center'
                    },
                    emphasis: {
                        label: {
                            show: true,
                            fontSize: '18',
                            fontWeight: 'bold'
                        }
                    },
                    labelLine: {
                        show: false
                    },
                    data: data
                }
            ]
        });
    }
};

const getCategoryColor = (name: string): string => {
    const colors: Record<string, string> = {
        '前端开发': '#4361ee',
        '后端技术': '#4cc9f0',
        '数据库': '#f72585',
        'DevOps': '#7209b7',
        '产品设计': '#3a0ca3'
    };
    return colors[name] || '#999';
};

onMounted(() => {
    initCharts();
    window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
    if (trafficInstance.value) {
        trafficInstance.value.dispose();
    }
    if (categoryInstance.value) {
        categoryInstance.value.dispose();
    }
    window.removeEventListener('resize', handleResize);
});
</script>

<style scoped lang="scss">
.dashboard-container {
    padding: 20px;
    box-sizing: border-box;
}

.stats-grid {
    margin-bottom: 30px;

    .stat-card {
        margin-bottom: 20px;
        text-align: center;
        transition: transform 0.3s, box-shadow 0.3s;
        border-radius: 12px;
        border: none;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

        .stat-card-header {
            margin-bottom: 15px;
        }

        .stat-card-title {
            color: #6c757d;
            font-size: 1.5rem;
            font-weight: 500;
        }

        .stat-card-value {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 5px;
            color: #343a40;
        }

        .stat-card-desc {
            color: #6c757d;
            font-size: 0.9rem;

            .text-success {
                font-size: 1.3rem;
                color: #28a745;
            }

            .text-danger {
                font-size: 1.3rem;
                color: #dc3545;
            }
        }
    }
}

.charts-container {
    margin-bottom: 30px;

    .chart-card {
        margin-bottom: 20px;
        border-radius: 12px;
        border: none;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

        .chart-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 1px solid #e9ecef;

            .chart-title {
                font-size: 18px;
                font-weight: 600;
                color: #343a40;
            }
                    .chart-actions {
            margin-top: 10px;
            width: 150px;

            .el-select {
                width: 100%;
            }
        }
        }
    }
}

.recent-container {
    border-radius: 12px;
    border: none;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

    .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 1px solid #e9ecef;

        .chart-title {
            font-size: 18px;
            font-weight: 600;
            color: #343a40;
        }

        .chart-actions {
            margin-top: 10px;
            width: 150px;

            .el-select {
                width: 100%;
            }
        }
    }

    .activity-list {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .activity-item {
        display: flex;
        padding: 15px 0;
        border-bottom: 1px solid #e9ecef;

        &:last-child {
            border-bottom: none;
        }
    }

    .activity-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 15px;
        color: white;
        flex-shrink: 0;
        overflow: hidden;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    .activity-content {
        flex: 1;
    }

    .activity-title {
        font-weight: 500;
        margin-bottom: 5px;
        color: #343a40;
    }

    .activity-desc {
        color: #6c757d;
        font-size: 14px;
        margin-bottom: 5px;
    }

    .activity-time {
        color: #adb5bd;
        font-size: 12px;
    }

    .pagination-container {
        display: flex;
        justify-content: center;
        margin-top: 20px;
        padding: 20px 0;
    }
}

@media (max-width: 1200px) {
    .stats-grid {
        .el-col-lg-6 {
            width: 50%;
        }
    }
}

@media (max-width: 992px) {
    .charts-container {

        .el-col-md-16,
        .el-col-md-8 {
            width: 100%;
        }
    }

    .stats-grid {
        .el-col-md-6 {
            width: 50%;
        }
    }
}

@media (max-width: 768px) {
    .dashboard-container {
        padding: 15px;
    }

    .stats-grid {
        .el-col-sm-12 {
            width: 100%;
        }
    }

    .chart-header {
        flex-direction: column;
        align-items: flex-start !important;

        .chart-actions {
            margin-top: 10px;
            width: 100%;

            .el-select {
                width: 100%;
            }
        }
    }

    .activity-item {
        flex-direction: column;

        .activity-avatar {
            margin-bottom: 10px;
            margin-right: 0;
        }
    }
}

@media (max-width: 576px) {
    .dashboard-container {
        padding: 10px;
    }

    .stat-card {
        .stat-card-value {
            font-size: 24px;
        }
    }

    #trafficChart,
    #categoryChart {
        height: 250px !important;
    }
}
</style>
<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import VChart from 'vue-echarts'
import 'echarts'
import { getExperimentById } from '../data/experiments.js'

const route = useRoute()
const router = useRouter()

const experiment = computed(() => getExperimentById(route.params.id))

console.log('图表数据:', JSON.parse(JSON.stringify(experiment.value)))

const chartOption = computed(() => {
  if (!experiment.value) return null
  const data = experiment.value.freqData
  const competitor = experiment.value.competitorData
  // 每条详情随机一个异常标记位置（X轴）
  const outlierX = Math.round(Math.pow(10, 1 + Math.random() * 3.3) * 100) / 100
  return {
    // 悬浮提示：hover 时显示频率和两条线的 dB 值
    tooltip: {
      trigger: 'axis',
      formatter: (params) => {
        const freq = params[0].value[0]
        const lines = params
          .slice()
          .reverse()
          .map((p) => `${p.marker} ${p.seriesName}：${p.value[1]} dB`)
          .join('<br/>')
        return `${freq} Hz<br/>${lines}`
      },
    },
    // 图例：右上角显示两条线的名称和颜色标识
    legend: {
      data: ['自研产品', '竞品'],
      top: 0,
      right: 10,
      textStyle: { fontSize: 12 },
      itemWidth: 16,
      itemHeight: 10,
    },
    // 绘图区域边距
    grid: {
      left: 60,
      right: 30,
      top: 36,
      bottom: 40,
    },
    // X轴：频率，对数模式
    xAxis: {
      type: 'log',
      name: '频率 (Hz)',
      nameLocation: 'center',
      nameGap: 30,
      nameTextStyle: { fontSize: 13, color: '#888' },
      min: 1,
      max: 20000,
      axisLabel: {
        fontSize: 11,
        formatter: (v) => {
          if (v === 0) return '0'
          return v >= 1000 ? v / 1000 + 'k' : String(v)
        },
      },
      axisTick: { alignWithLabel: false },
      splitLine: { show: false },
    },
    // Y轴：声压级，线性模式
    yAxis: {
      type: 'value',
      name: '声压级 (dB)',
      nameTextStyle: { fontSize: 13, color: '#888' },
      min: 1,
      max: 194,
      axisLabel: { fontSize: 11 },
      // 水平辅助线（虚线网格）
      splitLine: {
        show: true,
        lineStyle: { color: '#f0f0f0', type: 'dashed' },
      },
    },
    series: [
      {
        name: '自研产品',
        type: 'line',
        data: data.map((d) => [d.freq, d.db]),
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 2, color: '#1a73e8' },
        // 蓝色半透明渐变填充区域
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(26, 115, 232, 0.25)' },
              { offset: 1, color: 'rgba(26, 115, 232, 0.02)' },
            ],
          },
        },
        // 红色虚线：X轴异常标记竖线
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { color: '#e74c3c', width: 2, type: 'dashed' },
          label: {
            color: '#e74c3c',
            fontSize: 11,
            position: 'start',
          },
          data: [
            { xAxis: outlierX, label: { formatter: `异常 ${outlierX}Hz`, position: 'start' } },
          ],
          animation: false,
        },
      },
      {
        name: '竞品',
        type: 'line',
        data: competitor.map((d) => [d.freq, d.db]),
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 2, color: '#e8691a' },
        // 绿色虚线：Y轴异常标记横线
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { color: '#27ae60', width: 2, type: 'dashed' },
          label: {
            color: '#27ae60',
            fontSize: 11,
            position: 'insideEndTop',
          },
          data: [
            { yAxis: 30, label: { formatter: '异常 30dB' } },
            { yAxis: 60, label: { formatter: '异常 60dB' } },
            { yAxis: 90, label: { formatter: '异常 90dB' } },
          ],
          animation: false,
        },
        // 橙色半透明渐变填充区域
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(232, 105, 26, 0.2)' },
              { offset: 1, color: 'rgba(232, 105, 26, 0.02)' },
            ],
          },
        },
      },
    ],
  }
})

function goBack() {
  router.push('/experiment-data')
}
</script>

<template>
  <div class="page" v-if="experiment">
    <div class="page-top">
      <button class="back-btn" @click="goBack">&larr; 返回</button>
      <h2 class="page-title">频响曲线 — {{ experiment.product }}</h2>
    </div>
    <div class="meta">
      <span>产品编号：{{ experiment.productNo }}</span>
      <span>创建人：{{ experiment.creator }}</span>
      <span>创建时间：{{ experiment.createdAt }}</span>
    </div>
    <div class="chart-wrapper">
      <VChart :option="chartOption" autoresize />
    </div>
  </div>
  <div class="page page-center" v-else>
    <p class="empty-text">未找到该实验数据</p>
    <button class="back-btn" @click="goBack">&larr; 返回列表</button>
  </div>
</template>

<style scoped>
.page {
  padding: 24px 32px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.page-center {
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.page-top {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 8px;
  flex-shrink: 0;
}

.back-btn {
  background: none;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 13px;
  cursor: pointer;
  color: var(--text);
  transition: all 0.2s;
}

.back-btn:hover {
  background: var(--primary-light);
  border-color: var(--primary);
  color: var(--primary);
}

.page-title {
  font-size: 22px;
  font-weight: 600;
  color: var(--text);
}

.meta {
  display: flex;
  gap: 24px;
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 24px;
  flex-shrink: 0;
}

.chart-wrapper {
  flex: 1;
  min-height: 0;
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
}

.empty-text {
  color: var(--text-secondary);
  font-size: 15px;
}
</style>

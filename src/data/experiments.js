const speakers = [
  'TW-301', 'TW-302', 'MW-601', 'MW-602', 'MW-603',
  'Woofer-801', 'Woofer-802', 'FullRange-401', 'FullRange-402',
  'Tweeter-201', 'Tweeter-202', 'Coaxial-501', 'Coaxial-502',
]

const creators = ['张工', '李工', '王工', '赵工', '陈工']

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomDate(start, end) {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return d.toLocaleDateString('zh-CN') + ' ' + d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

// 生成合理的频率-分贝曲线数据
// 喇叭频率响应大致呈中间高两头低的形态
function generateFreqData(offset = 0) {
  const points = []
  // 1Hz ~ 20kHz, 对数分布取 60 个点
  for (let i = 0; i < 3600; i++) {
    const t = i / 59
    const freq = Math.round(1 * Math.pow(20000, t) * 100) / 100 // 1 ~ 20000 对数，保留两位小数
    // 模拟频响曲线：低频滚降 + 中频平坦 + 高频滚降 + 随机波动
    const lowRolloff = 1 - Math.exp(-t * 12)
    const highRolloff = 1 / (1 + Math.exp((t - 0.88) * 35))
    const peak = Math.sin(t * Math.PI * 4) * 2.5
    const noise = (Math.random() - 0.5) * 1.8
    const base = 20 + lowRolloff * 80 + highRolloff * 50 + peak + noise + offset
    points.push({ freq, db: Math.round(base * 10) / 10 })
  }
  return points
}

export const experimentList = Array.from({ length: 300 }, (_, i) => {
  const product = randomItem(speakers)
  return {
    id: i + 1,
    product,
    productNo: `SPK-${String(i + 1).padStart(4, '0')}`,
    creator: randomItem(creators),
    createdAt: randomDate(new Date('2025-01-01'), new Date('2026-05-08')),
    freqData: generateFreqData(),
    competitorData: generateFreqData(-3),
  }
})

export function getExperimentById(id) {
  return experimentList.find((item) => item.id === Number(id))
}

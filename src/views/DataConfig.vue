<script setup>
</script>

<template>
  <div class="page">
    <h2 class="page-title">数据配置</h2>
    <div class="page-content">
      <p class="empty-text">暂无配置项</p>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 24px 32px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.page-title {
  font-size: 22px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 24px;
}

.page-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-text {
  color: var(--text-secondary);
  font-size: 15px;
}
</style>

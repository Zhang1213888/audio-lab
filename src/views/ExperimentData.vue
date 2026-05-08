<script setup>
import { experimentList } from '../data/experiments.js'
</script>

<template>
  <div class="page">
    <h2 class="page-title">实验数据</h2>
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>产品</th>
            <th>产品编号</th>
            <th>创建人</th>
            <th>创建时间</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in experimentList" :key="item.id">
            <td>
              <router-link :to="`/experiment-data/${item.id}`" class="product-link">
                {{ item.product }}
              </router-link>
            </td>
            <td>{{ item.productNo }}</td>
            <td>{{ item.creator }}</td>
            <td>{{ item.createdAt }}</td>
          </tr>
        </tbody>
      </table>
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
  margin-bottom: 20px;
  flex-shrink: 0;
}

.table-wrapper {
  flex: 1;
  overflow-y: auto;
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table thead {
  position: sticky;
  top: 0;
  z-index: 1;
}

.data-table th {
  background: #fafafa;
  font-weight: 600;
  font-size: 13px;
  color: var(--text-secondary);
  text-align: left;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.data-table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
  color: var(--text);
}

.data-table tbody tr:hover {
  background: var(--primary-light);
}

.data-table tbody tr:last-child td {
  border-bottom: none;
}

.product-link {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
}

.product-link:hover {
  text-decoration: underline;
}
</style>

import { createRouter, createWebHistory } from 'vue-router'
import ExperimentData from '../views/ExperimentData.vue'
import ExperimentDetail from '../views/ExperimentDetail.vue'
import DataConfig from '../views/DataConfig.vue'

const routes = [
  {
    path: '/',
    redirect: '/experiment-data',
  },
  {
    path: '/experiment-data',
    name: 'ExperimentData',
    component: ExperimentData,
  },
  {
    path: '/experiment-data/:id',
    name: 'ExperimentDetail',
    component: ExperimentDetail,
  },
  {
    path: '/data-config',
    name: 'DataConfig',
    component: DataConfig,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router

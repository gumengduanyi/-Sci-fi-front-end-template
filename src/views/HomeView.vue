<script setup lang="ts">
import BaseButton from '../components/base/BaseButton.vue'
import { useRequest } from '../hooks/useRequest'
import { fetchExampleList } from '../services/exampleApi'

const { loading, data, run } = useRequest(fetchExampleList)
</script>

<template>
  <section class="home">
    <div class="home__header">
      <div>
        <h1>欢迎使用 Universal Vue 前端框架</h1>
        <p>开箱即用的通用项目骨架，适合中后台、管理系统等场景。</p>
      </div>
    </div>

    <div class="home__grid">
      <div class="home__card">
        <h2>快速上手</h2>
        <p>基于 Vue 3 + Vite + TypeScript，内置路由、状态和请求封装。</p>
        <BaseButton type="primary" @click="run()" :disabled="loading">
          {{ loading ? '加载中...' : '请求示例接口' }}
        </BaseButton>
        <pre v-if="data" class="home__result">{{ data }}</pre>
      </div>

      <div class="home__card home__card--secondary">
        <h2>推荐用法</h2>
        <ul>
          <li>在 views 中新增业务页面，并在 router 中配置路由。</li>
          <li>在 services 中集中管理接口调用。</li>
          <li>用 hooks 和 stores 复用通用逻辑。</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.home__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 8px;
  margin-bottom: 6px;
  position: relative;
}

.home__header::before,
.home__header::after {
  content: '';
  position: absolute;
  bottom: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(250, 204, 21, 0.9), transparent);
  opacity: 0.8;
}

.home__header::before {
  left: 0;
  width: 40%;
}

.home__header::after {
  right: 0;
  width: 22%;
  background: linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.9), transparent);
}

.home__grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1.4fr);
  gap: 20px;
}
.home__header h1 {
  position: relative;
  text-shadow:
    0 0 10px rgba(250, 204, 21, 0.6),
    0 0 18px rgba(34, 211, 238, 0.45);
  animation: hud-glitch 2.8s infinite;
}

.home__card {
  background-color: var(--card-bg);
  border-radius: 16px;
  padding: 20px 22px;
  border: 1px solid rgba(148, 163, 184, 0.4);
  box-shadow:
    0 0 25px rgba(15, 23, 42, 0.95),
    0 0 45px rgba(34, 211, 238, 0.16);
  backdrop-filter: blur(22px);
  position: relative;
  overflow: hidden;
}

.home__card h2 {
  margin-top: 0;
  margin-bottom: 8px;
  font-size: 18px;
}

.home__card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid rgba(34, 211, 238, 0.16);
  pointer-events: none;
  mask:
    linear-gradient(135deg, transparent 0, transparent 35%, #000 50%, transparent 65%, transparent 100%);
  opacity: 0.7;
}

.home__card::after {
  content: '';
  position: absolute;
  top: -40%;
  left: -10%;
  width: 40%;
  height: 180%;
  background: linear-gradient(120deg, transparent, rgba(34, 211, 238, 0.65), transparent);
  opacity: 0.0;
  transform: skewX(-20deg);
}

.home__card:hover::after {
  opacity: 1;
  animation: card-sweep 1.6s ease-out;
}

.home__card--secondary {
  background:
    radial-gradient(circle at 0 0, rgba(34, 211, 238, 0.3), transparent 55%),
    radial-gradient(circle at 100% 0, rgba(168, 85, 247, 0.35), transparent 60%),
    linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.98));
}

.home__card ul {
  padding-left: 18px;
  margin: 8px 0 0;
  color: var(--text-secondary);
}

.home__card li + li {
  margin-top: 4px;
}

.home__result {
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background-color: #0b1120;
  color: #e5e7eb;
  font-size: 12px;
  max-height: 200px;
  overflow: auto;
  box-shadow: 0 0 18px rgba(34, 211, 238, 0.4);
  border: 1px solid rgba(34, 211, 238, 0.6);
}

@media (max-width: 768px) {
  .home__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@keyframes card-sweep {
  0% {
    transform: translateX(-40%) skewX(-20deg);
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
  100% {
    transform: translateX(140%) skewX(-20deg);
    opacity: 0;
  }
}
</style>

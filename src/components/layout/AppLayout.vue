<script setup lang="ts">
import { useRoute, RouterLink, RouterView } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="layout">
    <header class="layout__header">
      <div class="logo">
        <span class="logo__dot" />
        <span class="logo__text">Universal Vue</span>
      </div>
      <nav class="nav">
        <RouterLink to="/" :class="{ active: route.path === '/' }">
          <span class="nav__label">首页</span>
          <span class="nav__sub">HOME</span>
        </RouterLink>
        <RouterLink to="/dashboard" :class="{ active: route.path.startsWith('/dashboard') }">
          <span class="nav__label">控制台</span>
          <span class="nav__sub">DASHBOARD</span>
        </RouterLink>
        <RouterLink to="/system" :class="{ active: route.path.startsWith('/system') }">
          <span class="nav__label">系统</span>
          <span class="nav__sub">SYSTEM</span>
        </RouterLink>
        <RouterLink to="/logs" :class="{ active: route.path.startsWith('/logs') }">
          <span class="nav__label">日志</span>
          <span class="nav__sub">LOGS</span>
        </RouterLink>
        <RouterLink to="/about" :class="{ active: route.path === '/about' }">
          <span class="nav__label">关于</span>
          <span class="nav__sub">ABOUT</span>
        </RouterLink>
      </nav>
    </header>
    <main class="layout__content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout__header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.4);
  background:
    radial-gradient(circle at 0 0, rgba(250, 204, 21, 0.16), transparent 60%),
    radial-gradient(circle at 100% 0, rgba(236, 72, 153, 0.2), transparent 60%),
    linear-gradient(90deg, rgba(7, 16, 32, 0.96), rgba(7, 16, 32, 0.9));
  backdrop-filter: blur(18px);
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  font-weight: 600;
  display: flex;
  align-items: center;
  font-size: 18px;
}

.logo__dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: conic-gradient(from 120deg, var(--primary-color), var(--accent-color-2), var(--accent-color));
  margin-right: 8px;
  box-shadow:
    0 0 6px rgba(34, 211, 238, 0.9),
    0 0 20px rgba(168, 85, 247, 0.7);
  animation: glow-pulse 2.4s ease-in-out infinite alternate;
}

.logo__text {
  letter-spacing: 0.02em;
}

.nav a {
  margin-left: 16px;
  font-size: 14px;
  color: var(--text-secondary);
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid transparent;
  transition: all 0.15s ease-out;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.1;
  position: relative;
  overflow: hidden;
}

.nav a:hover {
  background-color: rgba(15, 23, 42, 0.8);
  color: var(--primary-color);
  border-color: rgba(56, 189, 248, 0.6);
  box-shadow: 0 0 10px rgba(34, 211, 238, 0.6);
}

.nav .active {
  color: #e5e7eb;
  background: radial-gradient(circle at 0 0, rgba(34, 211, 238, 0.5), rgba(15, 23, 42, 0.95));
  border-color: rgba(34, 211, 238, 0.8);
  box-shadow:
    0 0 12px rgba(34, 211, 238, 0.85),
    0 0 26px rgba(59, 130, 246, 0.6);
}

.nav a::after {
  content: '';
  position: absolute;
  left: -40%;
  bottom: 3px;
  width: 60%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.9), transparent);
  opacity: 0;
  transform: skewX(-20deg);
  transition: opacity 0.2s ease-out, left 0.2s ease-out;
}

.nav .active::after {
  opacity: 1;
  left: 10%;
  animation: nav-scan 2s linear infinite;
}

.nav__label {
  font-size: 13px;
}

.nav__sub {
  font-size: 10px;
  opacity: 0.7;
  letter-spacing: 0.08em;
}

@keyframes nav-scan {
  0% {
    transform: translateX(-20%) skewX(-20deg);
  }
  50% {
    transform: translateX(40%) skewX(-20deg);
  }
  100% {
    transform: translateX(-20%) skewX(-20deg);
  }
}

.layout__content {
  flex: 1;
  padding: 24px;
  max-width: 1120px;
  margin: 0 auto;
}
</style>

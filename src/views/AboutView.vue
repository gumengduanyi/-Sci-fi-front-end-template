<template>
  <section class="home">
    <div class="home__header">
      <div>
        <h1>关于</h1>
        <p>这里可以放项目信息、团队介绍、技术栈说明等内容。</p>
      </div>
    </div>

    <div class="home__grid home__grid--single">
      <div class="home__card home__card--secondary">
        <h2>当前技术栈</h2>
        <ul>
          <li>框架：Vue 3 + Vite + TypeScript</li>
          <li>路由：Vue Router</li>
          <li>状态管理：Pinia</li>
          <li>请求：Axios + 统一拦截器</li>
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

.home__header h1 {
  position: relative;
  text-shadow:
    0 0 10px rgba(250, 204, 21, 0.6),
    0 0 18px rgba(34, 211, 238, 0.45);
  animation: hud-glitch 2.8s infinite;
}

.home__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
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

.home__card::after {
  content: '';
  position: absolute;
  top: -40%;
  left: -10%;
  width: 40%;
  height: 180%;
  background: linear-gradient(120deg, transparent, rgba(34, 211, 238, 0.65), transparent);
  opacity: 0;
  transform: skewX(-20deg);
}

.home__card:hover::after {
  opacity: 1;
  animation: card-sweep 1.6s ease-out;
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

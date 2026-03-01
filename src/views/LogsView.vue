<template>
  <section class="home">
    <div class="home__header">
      <div>
        <h1>日志中心</h1>
        <p>统一查看系统运行日志、告警和审计记录。</p>
      </div>
    </div>

    <div class="home__grid home__grid--single">
      <div class="home__card">
        <h2>日志流示意</h2>
        <p>后续可以接入后端日志服务（例如 ELK、监控平台）实时拉取。</p>
        <pre class="home__log">
2026-02-28T12:01:23Z  INFO   系统启动完成
2026-02-28T12:03:10Z  WARN   用户登录失败次数过多
2026-02-28T12:05:47Z  ERROR  服务节点 eu-west-1 延迟升高
        </pre>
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

.home__log {
  margin-top: 10px;
  padding: 10px 12px;
  background-color: #020617;
  border-radius: 10px;
  font-size: 12px;
  color: #e5e7eb;
  border: 1px solid rgba(56, 189, 248, 0.6);
  box-shadow: 0 0 20px rgba(56, 189, 248, 0.45);
  overflow: auto;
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

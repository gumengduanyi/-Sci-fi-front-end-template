<script setup lang="ts">
defineProps<{
  type?: 'primary' | 'default'
}>()
</script>

<template>
  <button class="base-button" :class="[`base-button--${type || 'default'}`]">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.5);
  background: radial-gradient(circle at 0 0, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.98));
  cursor: pointer;
  font-size: 14px;
  line-height: 1.4;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.15s ease-out;
  color: #e5e7eb;
  box-shadow: 0 0 0 rgba(15, 23, 42, 0.04);
}

.base-button:hover {
  border-color: rgba(56, 189, 248, 0.7);
  box-shadow:
    0 0 12px rgba(34, 211, 238, 0.7),
    0 0 30px rgba(59, 130, 246, 0.5);
  transform: translateY(-0.5px);
}

.base-button--primary {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-color-hover));
  border-color: rgba(34, 211, 238, 0.8);
  color: #0b1120;
}

.base-button--default {
  background: radial-gradient(circle at 0 0, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.98));
}
</style>

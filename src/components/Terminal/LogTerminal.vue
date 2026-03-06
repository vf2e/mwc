<template>
  <div class="h-40 border-t flex flex-col font-mono text-xs transition-colors z-20 shrink-0 relative"
    :class="isDark ? 'bg-[#0f1219] border-white/5' : 'bg-[#1e293b] border-slate-200 text-slate-300'">
    <div class="px-4 py-1.5 border-b flex justify-between items-center bg-black/10"
      :class="isDark ? 'border-white/5' : 'border-white/5'">
      <div class="flex items-center gap-2">
        <svg class="w-6 h-8 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3" /></svg>
        <span class="font-bold uppercase opacity-60 tracking-wider text-[12px]">控制台输出</span>
      </div>
      <button @click="store.logs = []" class="hover:text-white transition-colors opacity-40 hover:opacity-100" title="Clear">
        <svg class="w-4 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
      </button>
    </div>
    <div class="flex-1 overflow-y-auto p-3 custom-scrollbar flex flex-col gap-1" ref="consoleContainer">
      <div v-for="(log, idx) in store.logs" :key="idx" class="flex gap-3 leading-relaxed opacity-90 hover:opacity-100 transition-opacity">
        <span class="opacity-30 select-none min-w-[50px]">{{ log.time }}</span>
        <span :class="getLogColor(log.color)"><span class="opacity-50 mr-2">➜</span>{{ log.msg }}</span>
      </div>
      <div v-if="store.logs.length === 0" class="opacity-20 italic px-2 mt-2 select-none">等待中...</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '../../stores/appStore';
import { ref, watch, nextTick, onMounted } from 'vue';

defineProps<{ isDark: boolean }>();
const store = useAppStore();
const consoleContainer = ref<HTMLDivElement>();

const getLogColor = (rawColor: string) => {
  if (rawColor.includes('red')) return 'text-red-400';
  if (rawColor.includes('yellow')) return 'text-amber-400';
  if (rawColor.includes('green')) return 'text-emerald-400';
  return 'text-blue-300';
};

let previousLogsLength = 0;

const scrollToBottom = () => {
  if (!consoleContainer.value) return;
  
  const container = consoleContainer.value;
  // 判断是否已经接近底部
  const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;
  
  // 只有在新添加日志时才自动滚动
  if (isNearBottom) {
    // 使用 requestAnimationFrame 避免闪烁
    requestAnimationFrame(() => {
      container.scrollTop = container.scrollHeight;
    });
  }
};

// 只在 logs 增加时滚动
watch(
  () => store.logs.length,
  (newLength) => {
    if (newLength > previousLogsLength) {
      nextTick(scrollToBottom);
    }
    previousLogsLength = newLength;
  }
);

onMounted(() => {
  previousLogsLength = store.logs.length;
  nextTick(scrollToBottom);
});
</script>
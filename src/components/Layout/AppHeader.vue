<template>
  <n-config-provider :theme="isDark ? darkTheme : null" :theme-overrides="currentThemeOverrides">
    <n-message-provider>
      <div
        class="min-h-screen transition-colors duration-700 ease-out flex justify-center items-center font-sans select-none p-4 overflow-hidden relative"
        :class="isDark ? 'bg-[#0b1121] text-slate-200' : 'bg-[#f0f4f9] text-slate-600'">
        <div
          class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[120px] pointer-events-none">
        </div>
        <div
          class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px] pointer-events-none">
        </div>
      </div>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useAppStore } from '../../stores/appStore';
import {
  NConfigProvider, NMessageProvider, GlobalThemeOverrides, darkTheme
} from 'naive-ui';

const store = useAppStore();
const isDark = ref(false);

onMounted(() => {
  store.fetchModelList();
});

const currentThemeOverrides = computed<GlobalThemeOverrides>(() => {
  const common = {
    fontFamily: '"Inter", "JetBrains Mono", "Microsoft YaHei", sans-serif',
    borderRadius: '12px',
    primaryColor: '#6366f1',
    primaryColorHover: '#818cf8',
    primaryColorPressed: '#4f46e5'
  };

  // 基础样式逻辑
  const inputStyles = {
    borderRadius: '12px',
    border: isDark.value ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(226, 232, 240, 1)',
    color: isDark.value ? 'rgba(20, 20, 25, 0.6)' : '#ffffff',
    textColor: isDark.value ? '#e2e8f0' : '#334155',
    colorFocus: isDark.value ? 'rgba(20, 20, 25, 0.8)' : '#ffffff',
    boxShadowFocus: isDark.value ? '0 0 0 2px rgba(99, 102, 241, 0.3)' : '0 0 0 2px rgba(99, 102, 241, 0.2)'
  };

  if (isDark.value) {
    return {
      common,
      Input: inputStyles,
      Select: { ...inputStyles, peers: { InternalSelection: inputStyles } },
      InputNumber: { ...inputStyles, peers: { Input: inputStyles } }
    };
  } else {
    return {
      common,
      Input: inputStyles,
      Select: { ...inputStyles, peers: { InternalSelection: inputStyles } },
      InputNumber: { ...inputStyles, peers: { Input: inputStyles } }
    };
  }
});
</script>

<style>
.font-sans {
  font-family: 'Inter', sans-serif;
}

.font-mono {
  font-family: 'JetBrains Mono', monospace;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 5px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.2);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.4);
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(5px);
}

.box-shadow-glow {
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.5);
}
</style>
<template>
  <n-config-provider :theme="isDark ? darkTheme : null" :theme-overrides="currentThemeOverrides">
    <n-message-provider>
      <div class="min-h-screen transition-colors duration-1000 ease-out flex justify-center items-center font-sans select-none p-4 overflow-hidden relative"
        :class="isDark ? 'bg-[#0b1121] text-slate-200' : 'bg-[#f4f7fb] text-slate-600'">
        
        <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div class="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full filter blur-[120px] animate-pulse-slow transition-colors duration-1000"
               :class="isDark ? 'bg-indigo-600/15' : 'bg-indigo-400/20'"></div>
          <div class="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full filter blur-[120px] animate-pulse-slow delay-1000 transition-colors duration-1000"
               :class="isDark ? 'bg-cyan-600/10' : 'bg-cyan-400/15'"></div>
        </div>

        <div class="absolute inset-0 z-0 pointer-events-none bg-tech-grid transition-opacity duration-1000"
             :class="isDark ? 'opacity-[0.06]' : 'opacity-[0.04]'"></div>

        <div class="w-full max-w-[1000px] h-[920px] flex rounded-2xl overflow-hidden shadow-2xl ring-1 transition-all duration-500 relative z-10"
          :class="isDark ? 'bg-[#151b28]/80 backdrop-blur-xl shadow-[0_0_60px_-15px_rgba(0,0,0,0.7)] ring-white/10' : 'bg-white/80 backdrop-blur-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] ring-white/60'">

          <SideBar v-model="currentTab" :is-dark="isDark" @toggle-theme="toggleTheme" />

          <div class="flex-1 flex flex-col h-full overflow-hidden relative">
            <div class="h-16 px-8 flex items-center justify-between border-b backdrop-blur-md z-10 transition-colors shrink-0"
              :class="isDark ? 'border-white/5 bg-[#151b28]/50' : 'border-slate-100 bg-white/40'">
              <h2 class="text-base font-bold tracking-tight flex items-center gap-2">
                <span class="opacity-40">控制台 /</span>
                <span>{{ currentTab === 'cloud' ? '软件配置' : '权限管理' }}</span>
              </h2>
              <div class="flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-bold tracking-wide uppercase transition-colors"
                :class="isDark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-emerald-50 border-emerald-100 text-emerald-700'">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" :class="isDark ? 'box-shadow-glow' : ''"></span> 系统已连接至 {{ apiUrl }}
              </div>
            </div>

            <div class="flex-1 p-8 relative flex flex-col min-h-0 overflow-y-auto custom-scrollbar z-10">
              <transition name="fade" mode="out-in">
                <CloudSyncView v-if="currentTab === 'cloud'" :is-dark="isDark" />
                <AuthManagerView v-else-if="currentTab === 'auth'" :is-dark="isDark" />
              </transition>
            </div>

            <LogTerminal :is-dark="isDark" class="z-10" />
          </div>
        </div>
      </div>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAppStore } from './stores/appStore';
import { NConfigProvider, NMessageProvider, darkTheme } from 'naive-ui';
import { useAppTheme } from './composables/useAppTheme';

import SideBar from './components/Layout/SideBar.vue';
import CloudSyncView from './components/Views/CloudSyncView.vue';
import AuthManagerView from './components/Views/AuthManagerView.vue';
import LogTerminal from './components/Terminal/LogTerminal.vue';

const store = useAppStore();
const isDark = ref(false);
const currentTab = ref('cloud');
const apiUrl = localStorage.getItem('apiUrl');

const { currentThemeOverrides } = useAppTheme(isDark);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  if (isDark.value) document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
};

onMounted(() => {
  store.fetchModelList();
});
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap');

.font-sans { font-family: 'Inter', sans-serif; }
.font-mono { font-family: 'JetBrains Mono', monospace; }

.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.2); border-radius: 10px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.4); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(4px); }

.box-shadow-glow { box-shadow: 0 0 10px rgba(16, 185, 129, 0.6); }

.bg-tech-grid {
  background-size: 40px 40px;
  background-image: 
    linear-gradient(to right, currentColor 1px, transparent 1px),
    linear-gradient(to bottom, currentColor 1px, transparent 1px);
  -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
  animation: grid-pan 30s linear infinite;
}

@keyframes grid-pan {
  0% { background-position: 0 0; }
  100% { background-position: 40px 40px; }
}

@keyframes pulse-slow {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
}

.animate-pulse-slow {
  animation: pulse-slow 8s ease-in-out infinite;
}

.delay-1000 {
  animation-delay: 4s;
}
</style>
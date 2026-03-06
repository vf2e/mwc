<template>
  <div class="flex flex-col gap-6 max-w-2xl mx-auto w-full overflow-hidden">
    <div class="p-6 rounded-2xl border transition-all"
      :class="isDark ? 'bg-[#1e2330] border-white/5' : 'bg-white border-slate-100 shadow-lg shadow-slate-200/40'">
      <h3 class="text-xs font-bold uppercase opacity-50 mb-4 flex items-center gap-2 tracking-wider">
        <span class="w-2 h-2 rounded-full bg-emerald-500 box-shadow-glow"></span> 软件状态
      </h3>
      <!-- <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="p-4 rounded-xl border flex flex-col gap-1 transition-colors hover:border-indigo-500/30"
          :class="isDark ? 'bg-black/20 border-white/5' : 'bg-slate-50 border-slate-100'">
          <span class="text-[12px] font-bold opacity-40 uppercase">设备码</span>
          <span class="font-mono font-bold text-lg truncate tracking-tight">{{ store.currentId || '---' }}</span>
        </div>
        <div class="p-4 rounded-xl border flex flex-col gap-1 transition-colors hover:border-emerald-500/30"
          :class="isDark ? 'bg-black/20 border-white/5' : 'bg-slate-50 border-slate-100'">
          <span class="text-[12px] font-bold opacity-40 uppercase">剩余</span>
          <span class="font-mono font-bold text-lg text-emerald-500">{{ store.availDays }} 天</span>
        </div>
      </div> -->

      <div class="grid grid-cols-4 gap-3 mb-6">
        <!-- 设备信息 -->
        <div
          class="group p-4 rounded-xl border relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          :class="isDark
            ? 'bg-gradient-to-br from-gray-900/30 to-black/20 border-white/10 hover:border-indigo-400/25'
            : 'bg-gradient-to-br from-slate-50 to-white border-slate-200 hover:border-indigo-300'">
          <!-- 背景装饰 -->
          <div
            class="absolute inset-0 bg-gradient-to-br from-indigo-500/3 to-purple-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          </div>
          <div class="relative z-10">
            <div class="flex items-center justify-between mb-2">
              <span
                class="text-[11px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">设备码</span>
              <svg class="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <span
              class="font-mono font-bold text-base truncate tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-300 dark:to-gray-100 block">
              {{ store.currentId || '---' }}
            </span>
          </div>
        </div>

        <!-- 连接状态 -->
        <div
          class="group p-4 rounded-xl border relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          :class="isDark
            ? 'bg-gradient-to-br from-gray-900/30 to-black/20 border-white/10 hover:border-emerald-400/25'
            : 'bg-gradient-to-br from-slate-50 to-white border-slate-200 hover:border-emerald-300'">
          <div class="relative z-10">
            <div class="flex items-center justify-between mb-2">
              <span
                class="text-[11px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">连接状态</span>
              <div class="relative">
                <span class="w-2 h-2 rounded-full bg-emerald-500 block animate-pulse"></span>
                <span class="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75"></span>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd" />
              </svg>
              <span class="font-bold text-base text-gray-800 dark:text-gray-200">在线</span>
            </div>
          </div>
        </div>

        <!-- 信号强度 -->
        <div
          class="group p-4 rounded-xl border relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          :class="isDark
            ? 'bg-gradient-to-br from-gray-900/30 to-black/20 border-white/10 hover:border-blue-400/25'
            : 'bg-gradient-to-br from-slate-50 to-white border-slate-200 hover:border-blue-300'">
          <div class="relative z-10">
            <div class="flex items-center justify-between mb-2">
              <span
                class="text-[11px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">信号强度</span>
              <svg class="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0" />
              </svg>
            </div>
            <div class="flex items-center gap-1.5">
              <div class="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div class="h-full w-4/5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <span class="font-bold text-sm text-gray-800 dark:text-gray-200">85%</span>
            </div>
          </div>
        </div>

        <!-- 最后活跃 -->
        <div
          class="group p-4 rounded-xl border relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          :class="isDark
            ? 'bg-gradient-to-br from-gray-900/30 to-black/20 border-white/10 hover:border-amber-400/25'
            : 'bg-gradient-to-br from-slate-50 to-white border-slate-200 hover:border-amber-300'">
          <div class="relative z-10">
            <div class="flex items-center justify-between mb-2">
              <span
                class="text-[11px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">最后活跃</span>
              <div class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
            </div>
            <div class="font-bold text-base text-gray-800 dark:text-gray-200">
              {{ new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
            </div>
          </div>
        </div>
      </div>

      <div class="flex gap-3">
        <n-input v-model:value="inputDeviceId" placeholder="输入设备码 以录入系统..." size="large" class="flex-1" />
        <n-button type="primary" secondary size="large" class="!px-6 !font-bold" @click="handleRecord">录入</n-button>
      </div>
    </div>

    <div class="flex-1 p-6 rounded-2xl border transition-all"
      :class="isDark ? 'bg-[#1e2330] border-white/5' : 'bg-white border-slate-100 shadow-lg shadow-slate-200/40'">
      <h3 class="text-xs font-bold uppercase opacity-50 mb-6 flex items-center gap-2 tracking-wider">
        <span class="w-2 h-2 rounded-full bg-orange-500"></span> 生成续费码
      </h3>

      <div class="space-y-6">
        <div class="grid grid-cols-5 gap-4">
          <div class="col-span-3 space-y-1.5">
            <label class="text-[12px] font-bold opacity-50 uppercase pl-1">设备码</label>
            <n-input v-model:value="store.renewDeviceId" placeholder="目标设备码" />
          </div>
          <div class="col-span-2 space-y-1.5">
            <label class="text-[12px] font-bold opacity-50 uppercase pl-1">可用天数</label>
            <div
              class="flex h-[42px] rounded-xl border overflow-hidden transition-colors focus-within:ring-2 focus-within:ring-indigo-500/20"
              :class="isDark ? 'bg-[#11141a] border-white/10' : 'bg-white border-slate-200'">
              <n-input-number v-model:value="store.validDays" :show-button="false" placeholder="0" :bordered="false"
                :min="0" :max="30000" class="flex-1 !bg-transparent text-center" />
              <button @click="store.validDays = 30000"
                class="px-3 text-xs font-bold border-l transition-colors hover:text-white active:scale-95 shrink-0"
                :class="isDark ? 'border-white/5 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500' : 'border-slate-100 text-emerald-600 bg-emerald-50 hover:bg-emerald-500'"
                title="设置为永久有效 (MAX)">永久</button>
            </div>
          </div>
        </div>

        <div class="relative rounded-xl border overflow-hidden group"
          :class="isDark ? 'bg-[#11141a] border-white/10' : 'bg-slate-900 border-slate-800 shadow-inner'">
          <div class="flex items-center justify-between px-3 py-2 border-b border-white/5 bg-white/5">
            <div class="flex gap-1.5">
              <div class="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div class="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
              <div class="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <span class="text-[12px] text-gray-500 font-mono">输出缓冲区</span>
          </div>
          <div class="p-1">
            <n-input type="textarea" :value="store.renewCode" placeholder="// 生成续费码..." readonly
              class="!bg-transparent !border-none !font-mono !p-2 no-resize" :style="{
                color: isDark ? '#86efac' : '#d9d9d9',
                '--n-text-color': isDark ? '#86efac' : '#d9d9d9',
                '--n-text-color-disabled': isDark ? '#86efac' : '#d9d9d9'
              }" :autosize="{ minRows: 3, maxRows: 3 }" />
          </div>
          <transition name="fade">
            <div v-if="store.renewCode" class="absolute bottom-3 right-3">
              <n-button size="tiny" color="#334155" @click="handleCopy"
                class="!text-xs !px-3 !h-7 !font-bold hover:!bg-slate-600 transition-colors text-white">复制续费码</n-button>
            </div>
          </transition>
        </div>

        <n-button block type="primary" size="large" class="!h-11 !font-bold shadow-md" :loading="isGenerating"
          @click="handleGenerateCode">
          {{ isGenerating ? '生成中...' : '生成续费码' }}
        </n-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAppStore } from '../../stores/appStore';
import { NInput, NInputNumber, NButton } from 'naive-ui';
import { useMessage } from 'naive-ui';

const message = useMessage();

defineProps<{ isDark: boolean }>();
const store = useAppStore();
const inputDeviceId = ref('');
const isGenerating = ref(false);

const handleRecord = async () => {
  if (!inputDeviceId.value.trim()) {
    message.warning('请输入设备码');
    return;
  }

  const success = await store.enterCode(inputDeviceId.value);
  if (success) {
    store.addLog(`设备信息已录入: ${inputDeviceId.value}`, 'success');
  }
};

const handleGenerateCode = async () => {
  isGenerating.value = true;
  try {
    await store.generateCode();
  } finally {
    isGenerating.value = false;
  }
};

const handleCopy = async () => {
  if (!store.renewCode) return;
  try {
    await navigator.clipboard.writeText(store.renewCode);
    store.addLog('续费码已复制到剪贴板', 'success');
    message.success('复制成功');
  } catch (e) {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = store.renewCode;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);

      store.addLog('续费码已复制到剪贴板', 'success');
      message.success('复制成功');
    } catch (fallbackError) {
      console.error('复制失败:', fallbackError);
      message.error('复制失败');
    }
  }
};
</script>
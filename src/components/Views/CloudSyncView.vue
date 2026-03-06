<template>
  <div class="flex flex-col h-full max-w-2xl mx-auto w-full gap-6">
    <div class="relative group p-8 rounded-3xl border transition-all duration-500 overflow-hidden"
      :class="isDark ? 'bg-gradient-to-b from-[#1e2330] to-[#1a1f2b] border-white/5' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/40'">

      <div
        class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none opacity-50">
      </div>

      <div class="relative z-10">
        <div class="flex justify-between items-start mb-8">
          <div>
            <h3 class="text-xl font-bold mb-1">设备类型配置已同步</h3>
            <p class="text-sm opacity-60">本地设备配置已安全推送至目标设备节点</p>
          </div>
          <div
            class="w-12 h-12 rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-6 transition-transform duration-500"
            :class="isDark ? 'bg-indigo-500/20 text-indigo-400 shadow-lg shadow-indigo-900/20' : 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/30'">
            <component :is="IconCloud" class="w-6 h-6" />
          </div>
        </div>

        <div class="space-y-6">
          <div class="space-y-2">
            <div class="flex justify-between px-1">
              <label class="text-xs font-bold uppercase opacity-60">目标型号</label>
              <button @click="store.fetchModelList" :disabled="store.loading"
                class="text-xs font-bold flex items-center gap-1 transition-colors hover:text-indigo-500 disabled:opacity-50">
                <span class="text-[12px]">重置</span> ↻
              </button>
            </div>
            <n-select v-model:value="store.model" :options="store.modelOptions" :loading="store.loading"
              placeholder="请选择设备型号..." size="large" class="font-medium" />
          </div>

          <div class="pt-2">
            <n-button type="primary" block size="large"
              class="!h-14 !rounded-xl !font-bold !text-base shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow duration-500"
              :loading="store.loading" @click="store.saveConfig">
              <span class="mr-2">开始同步</span>
              <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </n-button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-4 px-6 py-5 rounded-2xl border backdrop-blur-sm"
      :class="isDark ? 'bg-blue-500/5 border-blue-500/10' : 'bg-white/60 border-blue-100'">
      <div class="w-10 h-10 rounded-full shrink-0 flex items-center justify-center"
        :class="isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <div>
        <h4 class="text-sm font-bold mb-1" :class="isDark ? 'text-blue-200' : 'text-blue-800'">安全传输协议</h4>
        <p class="text-xs leading-relaxed opacity-70">通过 API 接口进行安全数据同步，所有配置操作及续费码生成由服务器端处理。采用 HTTPS 加密通道保障数据传输安全。</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '../../stores/appStore';
import { NSelect, NButton } from 'naive-ui';
import { IconCloud } from '../Icons';

defineProps<{ isDark: boolean }>();
const store = useAppStore();
console.log("State JSON:", JSON.parse(JSON.stringify(store.$state)));
</script>
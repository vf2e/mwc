<template>
  <div class="w-64 flex flex-col justify-between py-6 px-4 border-r transition-colors duration-500 z-20"
    :class="isDark ? 'border-white/5 bg-[#111620]/50' : 'border-slate-200/60 bg-slate-50/50'">
    <div>
      <div class="flex items-center gap-3 px-2 mb-10 mt-2">
        <div class="relative group">
          <div
            class="absolute inset-0 bg-indigo-500 blur opacity-40 group-hover:opacity-60 transition-opacity duration-500 rounded-xl">
          </div>
          <div
            class="w-11 h-11 relative rounded-xl flex items-center justify-center text-white shadow-inner bg-gradient-to-br from-indigo-600 to-blue-600">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        <div class="flex flex-col justify-center">
          <span class="text-lg font-bold tracking-tight leading-none"
            :class="isDark ? 'text-gray-100' : 'text-slate-800'">工作站配置软件</span>
          <div class="flex items-center gap-1.5 mt-1">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-[12px] font-bold opacity-50 uppercase tracking-widest">V1.0.0</span>
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <button v-for="tab in tabs" :key="tab.key" @click="$emit('update:modelValue', tab.key)"
          class="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 group relative overflow-hidden"
          :class="modelValue === tab.key
            ? (isDark ? 'bg-indigo-500/10 text-indigo-300' : 'bg-white text-indigo-600 shadow-lg shadow-indigo-100 ring-1 ring-slate-100')
            : (isDark ? 'text-gray-400 hover:bg-white/5 hover:text-gray-100' : 'text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm')">
          <div v-if="modelValue === tab.key"
            class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]">
          </div>
          <component :is="tab.icon" class="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
            :class="modelValue === tab.key ? 'text-indigo-500' : 'opacity-70'" />
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>

    <div class="px-4 py-3.5 rounded-2xl border transition-colors duration-300 flex items-center justify-between"
      :class="isDark ? 'bg-[#181a1f] border-white/5 hover:bg-[#1e2128]' : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm hover:shadow'">

      <div class="flex flex-col gap-0.5">
        <span class="text-xs font-bold transition-colors duration-300"
          :class="isDark ? 'text-slate-200' : 'text-slate-700'">软件主题</span>
        <span class="text-xs font-medium transition-colors duration-300"
          :class="isDark ? 'text-slate-500' : 'text-slate-400'">{{ isDark ? '深色' : '浅色' }}</span>
      </div>

      <button @click="$emit('toggle-theme')"
        class="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
        :class="isDark ? 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100/60'">
        <component :is="isDark ? IconMoon : IconSun" class="w-[18px] h-[18px] transition-transform duration-500"
          :class="isDark ? '-rotate-12' : 'rotate-0'" />
      </button>

    </div>
  </div>
</template>

<script setup lang="ts">
import { IconCloud, IconLock, IconSun, IconMoon } from '../Icons';

defineProps<{ modelValue: string; isDark: boolean }>();
defineEmits(['update:modelValue', 'toggle-theme']);

const tabs = [
  { key: 'cloud', label: '软件配置', icon: IconCloud },
  { key: 'auth', label: '权限管理', icon: IconLock },
];
</script>
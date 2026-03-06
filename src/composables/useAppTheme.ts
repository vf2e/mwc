import { computed, Ref } from 'vue';
import { GlobalThemeOverrides } from 'naive-ui';

export function useAppTheme(isDark: Ref<boolean>) {
  const currentThemeOverrides = computed<GlobalThemeOverrides>(() => {
    const common = {
      fontFamily: '"Inter", "JetBrains Mono", "Microsoft YaHei", sans-serif',
      borderRadius: '12px',
      primaryColor: '#6366f1',
      primaryColorHover: '#818cf8',
      primaryColorPressed: '#4f46e5'
    };

    const inputStyles = {
      borderRadius: '12px',
      border: isDark.value ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(226, 232, 240, 1)',
      color: isDark.value ? 'rgba(20, 20, 25, 0.6)' : '#ffffff',
      textColor: isDark.value ? '#e2e8f0' : '#334155',
      colorFocus: isDark.value ? 'rgba(20, 20, 25, 0.8)' : '#ffffff',
      boxShadowFocus: isDark.value ? '0 0 0 2px rgba(99, 102, 241, 0.3)' : '0 0 0 2px rgba(99, 102, 241, 0.2)'
    };

    return {
      common,
      Input: inputStyles,
      Select: { ...inputStyles, peers: { InternalSelection: inputStyles } },
      InputNumber: { ...inputStyles, peers: { Input: inputStyles } }
    };
  });

  return { currentThemeOverrides };
}
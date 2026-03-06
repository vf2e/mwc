/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <--- 关键：启用手动类名控制
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'], // 推荐安装 Inter 字体，没有就用系统默认
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      }
    },
  },
  plugins: [],
}
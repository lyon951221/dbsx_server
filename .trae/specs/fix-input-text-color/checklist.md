# 验证清单 - 修复输入框文字颜色

- [x] 1. globals.css 中所有自定义样式移出 `@layer components`，直接放在文件中
- [x] 2. `glass-input` 类直接设置 `color` 属性（亮色 + 暗色）
- [x] 3. `glass-select` 类直接设置 `color` 属性（亮色 + 暗色）
- [x] 4. `pill-btn-inactive` 等其他用到 `color` 的类也加上显式颜色
- [x] 5. 构建通过 (`npm run build`)
- [ ] 6. 输入框在亮色模式下文字清晰可见
- [ ] 7. 输入框在暗色模式下文字清晰可见
- [ ] 8. 下拉框文字在暗色模式下清晰可见

# 任务列表

- [x] 任务 1: 重构 globals.css — 移除 `@layer components`，所有样式直接定义并添加显式 `color`
  - 将 `@layer components { ... }` 包裹的所有样式移出到顶层
  - 为 `glass-input` 添加 `color: #1e293b`（亮色）和 `color: #f1f5f9`（暗色）
  - 为 `glass-select` 添加 `color: #4b5563`（亮色）和 `color: #d1d5db`（暗色）
  - 确认 `pill-btn-inactive`, `segmented-btn`, `tag-pill` 等类颜色正确
  - 确保 `checkbox-btn-checked` 等动画类不受影响
- [x] 任务 2: 验证
  - `npm run build` 通过
  - 人工验证亮色/暗色模式下输入框文字可见

## 依赖关系

无 - 仅修改一个文件

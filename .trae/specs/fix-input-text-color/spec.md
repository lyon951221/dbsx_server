# 修复输入框文字颜色

## 为什么

输入框（输入文字后）的文字不可见，只有选中/高亮后才能看到一点。这是因为 `@layer components { ... }` 包裹的自定义 CSS 在 Tailwind 层级处理中存在冲突，导致部分样式未被正确应用，且 `glass-input` 等类缺少显式的 `color` 属性。

## 改动内容

1. 将 globals.css 中所有自定义样式从 `@layer components { ... }` 移出，直接放在文件中
2. 为所有自定义组件类（`glass-input`、`glass-select`、`pill-btn-inactive` 等）添加显式 `color` 属性
3. 亮色模式用 `#1e293b`(gray-800)，暗色模式用 `#f1f5f9`(gray-100)

## 影响范围

- **影响文件**: `src/app/globals.css`
- **影响样式**: 所有自定义组件类（glass-input, glass-select, pill-btn 系列, segmented-* 等）

## 新增需求

### 需求: 自定义样式层叠正确
系统应确保所有自定义组件样式正确应用到 DOM 元素上

#### 场景: 亮色模式输入框
- 当用户在亮色模式下输入文字
- 输入文字应为深灰色（`#1e293b`），清晰可见

#### 场景: 暗色模式输入框
- 当用户在暗色模式下输入文字
- 输入文字应为浅灰色（`#f1f5f9`），清晰可见

#### 场景: 下拉框选项
- 无论亮色/暗色模式
- 下拉选项文字应与背景有明显对比度

## 修改的需求

### 修改: globals.css 结构
原本所有自定义样式被包裹在 `@layer components { ... }` 中，现在移出到顶层。

### 修改: 自定义组件类
所有自定义类（glass-*, pill-*, segmented-*, tag-pill, btn-gradient, card-hover 等）直接定义，不经过 `@layer` 处理。

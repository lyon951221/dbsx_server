# 输入框文字颜色修复 v2 - 全面改用 Tailwind 工具类

## 为什么会修复

输入框输入文字后文字不可见（只有选中后隐约可见）。原因是：
1. 自定义 `.glass-input { color: #1e293b }` 在 CSS 中排在 Tailwind `.text-gray-900` 之后，相同选择器优先级下覆盖了正确的文字颜色
2. `dark:` Tailwind 类使用 `@media` 媒体查询，而自定义 `.dark .glass-input` 依赖 HTML 上的 `.dark` 类（不存在），导致暗色模式下两者冲突
3. 使用自定义 CSS 类而非 Tailwind 原生工具类导致 CSS 层叠规则混乱

## 改动内容

全局性替换：**所有使用 `glass-input` 类的地方，改为纯 Tailwind 工具类组合**

### 具体替换规则

`glass-input` → 
```
bg-white/50 dark:bg-[rgba(30,27,75,0.4)] backdrop-blur-sm border border-white/60 dark:border-purple-500/10 focus:border-purple-400 focus:ring-3 focus:ring-purple-500/15 rounded-xl transition-all duration-200
```

### 涉及文件
- `src/components/TodoForm.tsx` — 标题输入框、描述输入框
- `src/components/TagInput.tsx` — 标签输入框容器
- `src/components/FilterBar.tsx` — 搜索输入框

## 影响范围

- **影响文件**: 3 个组件文件（TodoForm.tsx, TagInput.tsx, FilterBar.tsx）中的 `className`
- **不影响**: globals.css 保持不变（`.glass-input` 类可以保留或删除，被替换的组件不再引用它即可）
- **不影响**: 其他使用 `glass-*` 类的组件（TodoList、TodoItem 中的 `glass-card` 不受影响）

## 新增需求

### 需求: 输入框使用纯 Tailwind 工具类
所有输入框不再引用自定义 CSS 类，而是使用 Tailwind 工具类组合

#### 场景: 亮色模式
- 当用户在亮色模式下输入文字
- 文字应为 `text-gray-900`（`#111827`），清晰可见

#### 场景: 暗色模式  
- 当用户在暗色模式下输入文字
- 文字应为 `dark:text-white`（`#fff`），清晰可见

#### 场景: 聚焦状态
- 输入框聚焦时应有蓝色边框发光效果
- 使用 Tailwind 的 `focus:ring-*` 和 `focus:border-*` 类

## 修改的需求

### 修改: TodoForm.tsx
标题输入框从：
```tsx
className="glass-input w-full rounded-xl px-4 py-3 text-base font-medium ... text-gray-900 dark:text-white"
```
改为纯 Tailwind：
```tsx
className="w-full rounded-xl px-4 py-3 text-base font-medium outline-none placeholder:text-gray-400 text-gray-900 dark:text-white bg-white/50 dark:bg-[rgba(30,27,75,0.4)] backdrop-blur-sm border border-white/60 dark:border-purple-500/10 focus:border-purple-400 focus:ring-3 focus:ring-purple-500/15 transition-all duration-200"
```

### 修改: FilterBar.tsx
同理替换搜索输入框的 `glass-input` 为 Tailwind 工具类。

### 修改: TagInput.tsx
同理替换容器 div 的 `glass-input` 为 Tailwind 工具类。

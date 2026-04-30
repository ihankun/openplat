# OpenPlat 技术栈参考

> Vue 2 组件库（npm 包，非应用项目）

## 核心架构

| 类别 | 选型 | 版本 |
|---|---|---|
| 框架 | Vue 2 (Options API) | 2.7.16 (vue-template-compiler) |
| 构建工具 | Rollup | 3.30.0 |
| 语言 | TypeScript | 4.9.5 |
| 包管理 | pnpm（另有 `.yarnrc`） | - |
| Node.js | >= 16（推荐 18+） | - |

## 构建流水线

### Rollup 插件链

| 插件 | 用途 |
|---|---|
| `@rollup/plugin-typescript` 9.x | TypeScript 编译 |
| `@rollup/plugin-babel` 6.x + `@babel/preset-env` | JS 转译 |
| `@rollup/plugin-alias` | 路径别名 `@` → `src/` |
| `@rollup/plugin-node-resolve` 15.x | Node 模块解析 |
| `@rollup/plugin-commonjs` 24.x | CJS → ESM 转换 |
| `@rollup/plugin-json` 6.x | JSON 文件导入 |
| `@rollup/plugin-terser` | 代码压缩 |
| `rollup-plugin-vue` 5.1.x | Vue SFC 编译 |
| `rollup-plugin-postcss` 4.x | CSS 处理 |

### 构建产物

| 产物 | 路径 |
|---|---|
| ESM (minified) | `dist/bundle.es.min.js` |
| ESM (unminified) | `dist/bundle.es.js` |
| CJS | `dist/bundle.cjs.js` |
| UMD | `dist/bundle.umd.js` |
| CSS | `dist/css/index.css` |
| Source maps | `.js.map` |

## 样式方案

| 类别 | 选型 |
|---|---|
| 预处理器 | Sass + Less |
| 后处理器 | PostCSS 8.5 + Autoprefixer |
| 作用域 | Vue `<style scoped>` |
| CSS 提取 | rollup-plugin-postcss 外部提取 |

## 外部依赖（运行时由消费者提供）

这些库**不在** `dependencies` 中，需确保宿主工程已安装：

- `vue` (Vue 2)
- `axios` (HTTP 客户端)
- `k-framework-vue` (内部框架)
- `moment` (日期处理)
- `lodash` (工具库)

## 代码质量

| 类别 | 选型 |
|---|---|
| Linter | ESLint (eslint:recommended + plugin:vue/recommended) |
| 类型检查 | TypeScript strict mode |
| Git 提交 | czg (Commitizen) |

## 项目结构

```
openplat/
├── src/
│   ├── main.ts           # 库入口 (导出 utils/uuid)
│   └── utils/
│       └── uuid.ts        # UUID 生成工具
├── example/               # 开发演示应用 (gitignored)
├── dist/                  # 构建产物
├── rollup.config.js       # Rollup 构建配置
├── tsconfig.json          # TypeScript 配置 (strict, target ES6)
├── babel.config.json      # Babel 配置
├── .babelrc               # 同 babel.config.json (重复)
├── .eslintrc.json         # ESLint 配置 (vue/recommended)
├── shims-vue.d.ts         # Vue 类型声明
├── shims-tsx.d.ts         # JSX 类型声明
└── .npmrc                 # npm 注册表配置
```

## 开发命令

| 命令 | 用途 |
|---|---|
| `pnpm run dev` | 启动 example 开发服务 |
| `pnpm run build` | 清理 + Rollup 构建 |
| `pnpm run build:no-clean` | 直接构建（不清除 dist） |

## 注意事项

### 已知问题
- **缺失类型声明**：`package.json` 声明 `"typings": "typings/index.d.ts"`，但 `typings/` 目录不存在，消费者将无法获得类型提示
- **重复 Babel 配置**：`.babelrc` 和 `babel.config.json` 内容相同，建议清理冗余
- **源文件极少**：当前仅导出 UUID 工具，属早期框架搭建阶段
- **`example/` 已 gitignore**：需手动重建开发演示环境

### 开发规范
- 组件库不应引入运行时依赖，需的外部队列在 Rollup `external` 中声明
- 新组件在 `src/` 下按功能模块组织目录
- CSS 变量优先，避免内联样式
- 兼容 Vue 2 Options API，不要使用 Vue 3 Composition API
- ESLint 未配置 `@typescript-eslint/parser`，类型检查依赖 TypeScript 自身

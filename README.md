# Web3 Course Platform Monorepo

这是一个基于 Monorepo 架构的去中心化课程交易与 DeFi 平台项目。采用现代 Web3 技术栈构建，集成了课程市场、代币质押、水龙头及去中心化理财功能。

## 🏗 项目架构

本项目使用 [TurboRepo](https://turbo.build/) 和 [pnpm](https://pnpm.io/) 进行管理，旨在实现模块化开发与代码复用。

### 目录结构

*   **apps**
    *   [`arch-app`](./apps/arch-app): 核心 DApp 应用，基于 Vite + React。包含首页、质押、水龙头、理财等页面。
*   **packages**
    *   [`my-ui`](./packages/my-ui): 共享 UI 组件库 (Tailwind CSS)，提供统一的界面风格。
    *   [`my-hooks`](./packages/my-hooks): 通用 React Hooks (如 `useStorage`, `useDebounce`)，封装复用逻辑。
    *   [`my-libs`](./packages/my-libs): Web3 工具库与配置 (Wagmi config, Connectors)，统一链上交互配置。

## 🚀 技术栈

*   **Monorepo**: Turbo, pnpm workspaces, Changesets
*   **Frontend**: React, TypeScript, Tailwind CSS, Vite
*   **Web3**: Wagmi v2, Viem, TanStack Query
*   **DeFi Integrations**: Uniswap V3 (兑换), Aave V3 (借贷/理财)

## 🛠 快速开始

### 前置要求

*   Node.js >= 18
*   pnpm >= 8

### 安装与启动

1.  **安装依赖**
    ```bash
    pnpm install
    ```

2.  **启动开发环境**
    启动所有应用和包的开发模式：
    ```bash
    pnpm dev
    ```
    或者仅启动主应用：
    ```bash
    pnpm --filter arch-app dev
    ```

3.  **构建项目**
    ```bash
    pnpm build
    ```

## 📦 版本发布与管理

本项目使用 [Changesets](https://github.com/changesets/changesets) 进行版本控制和 Changelog 生成。

*   **创建变更集** (当你修改了代码并准备提交时)：
    ```bash
    pnpm changeset
    ```
    *按照提示选择变更的包和版本类型（major/minor/patch）。*

*   **更新版本号** (通常由 CI 或管理员执行)：
    ```bash
    pnpm version-packages
    ```
    *这会消耗变更集文件，更新 `package.json` 版本号并生成 `CHANGELOG.md`。*

*   **发布到 NPM**：
    ```bash
    pnpm release
    ```

## ✨ 核心功能 (Arch App)

*   **Home (Course Market)**: 浏览去中心化课程列表，支持使用代币购买课程或创建新课程。
*   **Staking**: YD 代币质押挖矿，提供不同锁定期（Flexible, 30天, 90天等）以获得不同 APR 收益。
*   **Faucet**: 测试币领取，允许用户获取测试用的 YD 代币。
*   **Treasury**: 资金管理模块，演示如何通过 Uniswap 将 YD 兑换为 USDT，并存入 Aave 协议获取被动收益。
*   **Profile**: 用户链上档案管理，注册和更新用户名。

## 📝 脚本说明

查看根目录 `package.json` 获取完整脚本列表。

*   `pnpm dev`: 启动开发服务器
*   `pnpm build`: 构建生产版本
*   `pnpm lint`: 运行代码检查
*   `pnpm format`: 格式化代码

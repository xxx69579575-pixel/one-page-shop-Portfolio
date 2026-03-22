# 煥顏美研所 — 美妝保養與保健食品銷售頁

> 作品集任務 A — 第 2 號：美妝保養與保健食品主題一頁式銷售頁

## Live Demo

**https://shop-2-beauty.vercel.app**

## 專案簡介

以「粉金 / 玫瑰白」配色為主軸，呈現精緻高端的美妝保養品牌形象。
結合外用保養系列與內服保健食品，訴求「由內而外的全方位美肌解決方案」。

## Landing Page 版塊結構

| # | 版塊 | 核心目的 |
|---|------|---------|
| 1 | Hero | 第一眼驚艷，傳遞核心價值主張，啟動倒數計時 |
| 2 | 痛點共鳴 | 讓讀者感受「你真的懂我」 |
| 3 | 解決方案 | 品牌如何系統性解決痛點 |
| 4 | 核心利益與功能 | 具體展示 4 大產品優勢 + 數據佐證 |
| 5 | 信任背書 | 真實評價 + 媒體背書 |
| 6 | 產品方案與價格 | 3 個方案清楚對比，中間方案為主推 |
| 7 | FAQ + 零風險保證 | 消除最後疑慮，30 天退款保證 |
| 8 | 最後 CTA | 強力召喚行動，製造緊迫感 |

## 技術棧

- **HTML5** — 語意化結構
- **Tailwind CSS** v3（CDN）— 快速佈局與品牌色彩
- **Vanilla JS** — 倒數計時、CTA 追蹤、滾動動畫
- **Google Fonts** — Noto Sans TC / Noto Serif TC

## 檔案結構

```
shop-2-beauty/
├── index.html              # 主頁面（8 大版塊）
├── assets/
│   ├── css/
│   │   └── style.css       # CSS 變數與品牌樣式
│   └── js/
│       └── main.js         # 倒數計時 / CTA 追蹤 / 動畫
├── package.json
├── .gitignore
└── README.md
```

## 本地開發

```bash
npm run dev      # 啟動本地伺服器 (port 3002)
npm run preview  # 預覽模式 (port 4002)
```

## 部署

- **目標平台**：Vercel
- **GitHub Repo**：https://github.com/xxx69579575-pixel/one-page-shop-Portfolio
- **子目錄**：`shop-2-beauty/`

## 品牌色彩

| 色彩 | 用途 | HEX |
|------|------|-----|
| 玫瑰粉 | 主色、CTA、強調 | `#C9748A` |
| 玫瑰粉淺 | 背景、卡片 | `#F2D0D8` |
| 金色 | 輔色、標籤 | `#C9A96E` |
| 金色淺 | 背景漸層 | `#F0E4C8` |
| 奶油白 | 主背景 | `#FAF6F1` |
| 深褐炭 | 主文字 | `#3A3330` |

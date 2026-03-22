# 生活好物精選 — 一頁式銷售頁

> 作品集任務 A — Shop 1：熱門小物／生活用品主題

## 專案簡介

溫暖橙 × 米白配色的現代簡潔風銷售頁，採用 Tailwind CDN（無需建置步驟），完整實作 8 大 Landing Page 版塊。

## 版塊結構

| # | 版塊 | 說明 |
|---|------|------|
| 1 | Hero | 主視覺、倒數計時、主要 CTA |
| 2 | 痛點共鳴 | 三大使用者痛點卡片 |
| 3 | 解決方案 | 嚴選 × 實測 × 保證 |
| 4 | 核心利益與功能 | 6 大選購理由 |
| 5 | 信任背書 | 數據統計 + 用戶評語 |
| 6 | 產品方案與價格 | 三段式定價卡片 |
| 7 | FAQ 與零風險保證 | 手風琴 FAQ + 退款保證 |
| 8 | 最後 CTA | 最終行動召喚 + 頁尾 |

## 開發指令

```bash
# 安裝開發依賴（選用，live-server）
npm install

# 啟動本地開發伺服器（port 3001）
npm run dev

# 打包靜態檔案到 dist/
npm run build
```

## 技術說明

- **樣式**：Tailwind CSS v3（CDN）+ `assets/css/style.css`（CSS 變數、品牌色彩）
- **互動**：原生 JavaScript（無框架），`assets/js/main.js`
- **字型**：Noto Sans TC（Google Fonts）
- **功能**：CTA 點擊追蹤（GA4 / GTM 相容）、倒數計時（localStorage 持久化）、IntersectionObserver 漸入動畫、FAQ 手風琴

## 部署

部署至 Vercel，設定根目錄為本資料夾，靜態輸出即可。

**Live Demo：** https://shop-1-lifestyle.vercel.app

## 品牌色彩

| 用途 | 色票 |
|------|------|
| 主色橙 | `#F97316` |
| 漸層副色 | `#FB923C` |
| 淺橙底色 | `#FED7AA` |
| 米白背景 | `#FFF7ED` |
| 深棕文字 | `#92400E` |

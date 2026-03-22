# 淨居家 — 居家清潔一頁式銷售頁

**shop-4-cleaning** 是「作品集任務 A」的第四個子專案，主題為**居家清潔**。

## Live Demo

**[https://shop-4-cleaning.vercel.app](https://shop-4-cleaning.vercel.app)**

## 專案資訊

| 項目 | 內容 |
|------|------|
| 主題 | 居家清潔（植萃天然清潔劑） |
| 配色 | 清新綠 `#2D8B55` / 白 `#FFFFFF` |
| 語言 | 繁體中文 |
| 框架 | 純 HTML + Tailwind CSS CDN |
| 部署 | Vercel（獨立網址） |
| Live Demo | https://shop-4-cleaning.vercel.app |

## Landing Page 版塊結構

1. **Hero** — 主標題、副標題、雙 CTA 按鈕、倒數計時
2. **痛點共鳴** — 6 個用戶痛點卡片
3. **解決方案** — 產品核心訴求與功能說明
4. **核心利益與功能** — 4 大功能亮點 + 使用前後對比
5. **信任背書** — 用戶數據、評價、媒體認證
6. **產品方案與價格** — 3 個定價方案（嘗鮮 / 全屋 / 年度組）
7. **FAQ 與零風險保證** — 30 天退款保證 + 5 則常見問題
8. **最後 CTA** — 強力收尾呼籲行動

## 目錄結構

```
shop-4-cleaning/
├── index.html            # 主要頁面（Tailwind CDN）
├── assets/
│   ├── css/
│   │   └── style.css     # 品牌色彩 CSS 變數與全域樣式
│   └── js/
│       └── main.js       # CTA 追蹤、倒數計時、FAQ 手風琴
├── package.json
├── .gitignore
└── README.md
```

## 本地開發

```bash
# 安裝 serve（只需一次）
npm install -g serve

# 啟動本地伺服器（port 3004）
npm run dev
```

瀏覽器開啟 `http://localhost:3004` 即可預覽。

## 部署

此專案為靜態網站，可直接部署至 Vercel：

```bash
# 使用 Vercel CLI
vercel --prod
```

或於 Vercel Dashboard 匯入此子目錄並設定 Root Directory 為 `shop-4-cleaning`。

## 待辦事項

- [ ] 替換產品主視覺圖片（Hero 區塊）
- [ ] 填入真實產品圖片與情境照
- [ ] 更新品牌 Logo
- [ ] 設定 GA4 追蹤代碼
- [ ] 設定 Meta Pixel
- [ ] 更新真實定價資訊
- [ ] 新增訂單表單或跳轉至結帳頁
- [ ] SEO Meta Tags（Open Graph / Twitter Card）

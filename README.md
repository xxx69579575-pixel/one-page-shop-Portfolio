# shop-3-digital — 知識付費與線上課程

一頁式銷售頁，主題：線上課程 / 知識付費 / 電子書。

## 配色
| 用途 | 色碼 |
|------|------|
| 主色（深藍） | `#0D1B3E` |
| 輔色（金黃） | `#F5A623` |
| 淺金 | `#FFD166` |
| 背景淺藍 | `#F0F4FF` |

## 頁面版塊
1. **Hero** — 主標語 + 倒數計時 + 主 CTA
2. **痛點共鳴** — 6 張痛點卡片
3. **解決方案** — 三步驟方法論
4. **核心利益與功能** — 6 項課程亮點
5. **信任背書** — 數字指標 + 3 則學員見證 + 媒體露出
6. **產品方案與價格** — 三欄定價卡（入門 / 實戰 / 旗艦）
7. **FAQ 與零風險保證** — 6 題 FAQ + 30 天退款保證框
8. **最後 CTA** — 再次強調緊迫感與行動呼籲

## 快速啟動

```bash
# 安裝 serve（僅首次）
npm install -g serve

# 啟動本機預覽（port 3003）
npm run dev
```

## Live Demo

https://shop-3-digital.vercel.app

## 部署
- 推薦部署至 **Vercel**（零設定靜態站）
- 執行 `/deploy_vercel` 指令自動部署

## 檔案結構
```
shop-3-digital/
├── index.html          # 主頁面（Tailwind CDN）
├── assets/
│   ├── css/
│   │   └── style.css   # 品牌色彩變數與元件樣式
│   └── js/
│       └── main.js     # CTA 追蹤、倒數計時、FAQ 互動
├── package.json
├── .gitignore
└── README.md
```

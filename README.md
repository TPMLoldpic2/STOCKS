# 台股決策戰情室 v2

## 先看介面
`index.html` 可直接開啟；預設為未連線，不會偷偷使用模擬價格。點首頁任一磚塊，開啟個股視窗；以頁籤切換走勢、法人、融資、新聞、ETF、美股、訊號紀錄。示範回放只供測試。

## 本機啟動（最少步驟）
安裝 Node.js 22 或更新版。解壓縮後，在資料夾內執行 `node server.mjs`，再開啟 http://127.0.0.1:8787 。網頁會自動呼叫同源 `/api/market`。外部來源可能限流或阻擋，並不保證即時。

## GitHub Pages + Cloudflare Workers
1. 上傳 `index.html` 至原 GitHub Pages 專案，替換原檔。
2. 在 Cloudflare Workers 建立 Worker，部署 `worker.mjs`（或在本資料夾使用 `npx wrangler deploy`）。Worker 使用 ES module 格式。
3. 將部署後的 HTTPS Worker URL 貼到網頁上方的「後端網址」，按連線。網址會儲存在本機瀏覽器。
4. 建議在 Worker 設定 `ALLOWED_ORIGIN` 為你的 GitHub Pages 網域 origin（不含路徑），避免其他瀏覽器任意使用。此限制不是完整的服務認證；公開 Worker 仍需自行管理流量與費用。
5. 如果有 FinMind token，在 Worker **Secrets** 中設定 `FINMIND_TOKEN`，不要放在 GitHub 或 HTML 中。若會員權限支援，設定 `FINMIND_MARKET=1`（Backer/Sponsor 大盤維持率）、`FINMIND_SPONSOR=1`（Sponsor 個股維持率）。本機可用同名環境變數。未設定付費功能會留空或使用明確標示的歷史模型。

## 資料及限制
- 台股報價／五檔：TWSE MIS 公開快照，非正式授權逐筆串流。約每10秒嘗試更新，請求未完成時不重疊。前12檔自選報價；選中的個股載入分K及法人、融資。切換個股會請求詳細資料。非當日/過期行情不得生成方向訊號。
- 分K及美股／期貨：Yahoo Finance 非官方端點，有延遲、限流、停止服務風險。
- 法人與融資：FinMind 日資料（來源日期不是盤中交易時間）；外資、投信、自營商分別呈現。散戶及當下交易人身分未知；大單不等於法人。
- 個股融資維持率：使用公開融資餘額與收盤價近似成本，假設融資成數60%及按比例沖減，初始未明成本覆蓋不足則不顯示。未調整公司行動，非實際整戶比率。若有權限可用 FinMind 融資成本模型替代。市場維持率需對應會員權限，沒有資料就留空。
- ETF、新聞、真實逐筆成交方向尚未接入，仍可由既有 JSON 格式輸入。無法從公開資料確認正在買賣的投資人身分。不是完整的即時交易系統，規則未經回測。未自動下單。
- 測試環境不能連外，尚未做真實外部 API 端到端驗證；瀏覽器介面測試使用本地載入及示範資料。

資料文件：https://finmind.github.io/tutor/TaiwanMarket/Chip/ 、https://finmind.github.io/tutor/TaiwanMarket/RealTime/

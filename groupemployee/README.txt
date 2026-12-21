groupemployee 活動頁 IT 交接說明

入口：index.html
部署目錄：/news/event/groupemployee/
活動 Source Type Code：C270101
文案來源：設計需求單-集團員工福利投資共享計畫.docx

已完成
- 桌機顯示 QR Code，不顯示版頭按鈕；手機顯示立即登錄按鈕，不顯示 QR Code。
- 三張福利卡片、4 題可收合 Q&A、11 條注意事項。
- 子公司選擇沿用 employee-benefits 的六個選項。
- 員工編號限英數字；須選擇公司、填妥編號及勾選個資同意，才能按下一步。
- 下一步於同頁開啟「登錄成功！」彈窗，提供立即開戶、分享親友福利兩個連結。
- 依需求單「無需被搜尋」設定 robots noindex, nofollow，保留指定 title、description 與分享 metadata。

IT 套接
使用者指定尚待確認的網址一律填 #；點擊暫不跳頁。更新 href 後即可正常導向。
- [data-it-link="open-account"]：開戶連結，data-source-code="C270101"。
- [data-it-link="share-benefits"]：分享親友福利連結。
- [data-it-link="trading-fees"]：台美股手續費詳情（卡片、QA、注意事項）。
- 個人資料告知書：依指定 <a href="…" target="_blank"> 格式接上正式網址。
- #company-selection / #number / #privacy-consent：子公司名稱、員工編號、同意狀態。
子公司代碼對照、開戶參數名稱與客製化分享網址於需求單標註待 IT 提供，未擅自產生。
正式串接時應在伺服器驗證登錄成功後才顯示成功彈窗。目前僅做前端欄位檢查，不送出、不儲存員工資料。
請確認 images/qrcode.png 指向正式活動頁；目前沿用所附素材。

LINE 預設分享文案（客製化網址待套入）
最好的福利，就是要與最親愛的您分享！即日起至2027/3/31前，新開凱基證券帳戶．就能和我同享集團員工福利投資共享計畫，除了台美股員工專屬福利優惠，基金/海外債也有優惠，現在就開戶，與我共享員工才有的好康！

檢查紀錄
JavaScript 語法、本機資源參照、ID 唯一性、ARIA 參照、QA 與注意事項數量已通過。
瀏覽器安全政策阻擋 file:// 預覽，尚未完成實際瀏覽器視覺及互動驗證。
桌面來源資料夾未修改。

2026/11/27 公版規格修正
- 公版 company-common.css、footer、topBtn 使用原檔；header 回復原 .header / .header-logo 結構，依本活動素材僅顯示凱基 Logo。
- QA 沿用 .qa-group / .qa-list / .qa-list-tit / .qa-list-content / .toggle 結構，四題皆補齊原稿內容。
- 五個內容區塊使用信用卡活動原版 section-fade：100px、1000ms、延遲100ms、只執行一次。
- 公司列表使用 employee-benefits 原版 hover #F2F6FF 與 1.5px 線條勾勾；公司彈窗移至 body 層，避免 fade transform 影響固定定位。
- 刪除自行新增的英文眉標及說明文案。
- QA 收合/展開及五區 fade 事件通過隔離測試；公版一致性、文案非空及資源檢查通過。
後續活動維持上述公版結構與 class，活動文案只取使用者提供資料。

2026/11/27 滿版雙欄設計版
- 新增 css/layout-refresh.css，集中管理本版布局，可與既有 style.css 區分。
- fees 全幅 #F4F7FC，registration 白底淡藍光暈，QA #EEF3FA。
- Hero 收攏為 1040px，QR 加白色圓角卡片及使用者指定的掃碼提示。
- 福利卡片放大圖示／加淺藍圓形底，強化文字比例與按鈕置底對齊。
- registration 新增使用者指定的三步驟圖解，桌機雙欄、手機單欄。
- 步驟為版型文案；實際專屬推薦連結及 QR Code 產生功能仍由 IT 串接。
- HTML 結構、資源、ID、ARIA 與 JS 語法檢查通過；尚未完成實際瀏覽器視覺驗證。

2026/11/27 CSS 清理
活動樣式統一為 css/style.css；公司公版仍使用原始 css/company-common.css。
移除 layout-refresh.css 及四個試色 CSS，現行亮藍／暖黃配色已合併進 style.css。
舊版 CSS 與 HTML 備份保留於聊天工作目錄 work/css-review-before。
靜態 cascade 比對涵蓋 40 個畫面寬度、一般/hover/焦點/展開/停用及減少動態兩種設定；這不等同於實際瀏覽器渲染驗證。

/*
  ===== 系列篩選設定檔 =====
  每一組 { ... } 就是「條件篩選」裡的一個勾選框，新增系列只要複製一組貼在最後面即可。

  label   ：勾選框上顯示的文字
  keyword ：比對門市資料（stores.js）的 note 欄位；note 裡有這個字，該門市就算屬於此系列
            （不分大小寫，例如 "incoon" 也能比對到 "INCOON"）

  注意事項：
  1. 每一組 } 後面要加逗號 ,（最後一組可加可不加）
  2. 文字一定要用半形雙引號 " " 包起來，且不能用全形的 “ ”
  3. 改完後若篩選區整個消失，通常是漏了逗號或引號，請對照下面的範例檢查
*/
/*
  勾選框排列方式（只能填下面其中一個，要連同半形雙引號一起填）：
    "horizontal" ：並排（兩欄；畫面太窄時自動變成一欄）
    "vertical"   ：直排（一欄，由上往下排）
  填錯或沒填時，會使用 "horizontal"
*/
const filterLayout = "vertical";

const seriesFilters = [
  { label: "電動床陳列櫃點",     keyword: "電動床" },
  { label: "防褥瘡床墊陳列櫃點", keyword: "防褥瘡" },
  { label: "INCOON沙發",         keyword: "INCOON" },
  { label: "Omotenashi HOTEL系列",   keyword: "Omotenashi" }
];

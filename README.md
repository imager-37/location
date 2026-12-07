# IMAGER-37 服務據點查詢

https://imager-37.github.io/location/

## 如何新增「條件篩選」的系列勾選框

只需要編輯 [filters-config.js](filters-config.js)，不用改任何程式碼。

1. 打開 `filters-config.js`，複製其中一行，貼在最後一行的下面
2. 修改 `label`（勾選框顯示的文字）與 `keyword`（比對用的關鍵字）

```js
{ label: "INCOON沙發", keyword: "INCOON" },
```

3. 到 [stores.js](stores.js)，在有陳列該系列的門市 `note` 欄位加上關鍵字，例如：

```js
note: "電動床陳列 / INCOON沙發陳列",
```

門市的 `note` 含有關鍵字（不分大小寫），勾選該系列時就會顯示這家門市。
勾選多個系列時，只會顯示「同時符合」的門市。

### 注意事項

- 每一組 `{ ... }` 後面要加逗號 `,`
- 文字要用半形雙引號 `" "`，不能用全形 `“ ”`
- 篩選區整個消失時，通常是漏了逗號或引號；按 F12 開啟主控台，也會看到錯誤訊息

## 本機預覽

雙擊 [start-server.bat](start-server.bat)，會以 Python 在 `http://localhost:8787` 啟動。

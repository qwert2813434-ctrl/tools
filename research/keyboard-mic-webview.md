<!-- 純文字版，由 https://tools.arminkao.com/research/keyboard-mic-webview.html 自動產生（2026-12-06）。給 AI agent 讀；以網頁版為準。 -->
<!-- 摘要：自己做的 iOS 語音鍵盤，不開畫中畫、主 App 完全關掉也能錄音：在鍵盤裡放一個看不見的 WKWebView，由網頁呼叫 getUserMedia 要麥克風。iPad Pro 實測數字、最小做法與程式碼、代價，以及它哪一天可能失效。 -->

R-13 · 語音輸入 · 實測

# iOS 鍵盤不靠畫中畫也能語音輸入：在鍵盤裡放一個看不見的網頁

讀 **4 分鐘**｜最後驗證 **2026.12.06**｜iPad Pro 11 吋（M4）、iPadOS 27.2.1 實測

> **你會知道：**自己做的 iOS 語音鍵盤，為什麼以前一定要開畫中畫；我找到一個不用畫中畫、主 App 也不用在背景活著的做法；實測數字；它的代價，還有它哪一天可能失效。

## 先講結論

- iOS 不准鍵盤自己開麥克風。但鍵盤裡可以放一個網頁視窗（`WKWebView`），由網頁去要麥克風，就收得到聲音。
- 主 App 完全關掉也能錄，畫面上沒有畫中畫。
- 代價是按下要等一下才開始錄（我量到的第一次是約 0.6 秒，第二次以後還沒量），而且錄音跟著鍵盤走，離開那個 App 就中斷。
- 這不是蘋果給的功能，比較像一條沒被擋到的縫。哪一版 iOS 補起來，我不知道。

## 原本卡在哪

我自己做了一套語音輸入的鍵盤。iOS 的規定是鍵盤（鍵盤擴充套件）不能用麥克風，所以常見做法是：鍵盤只當遙控器，真正錄音的是背景的主 App。

問題是主 App 在背景不能「從零」開麥克風。要讓它在背景活著、隨時能錄，就得開一個畫中畫小窗。小窗可以拖到螢幕邊緣收起來，也可以把畫面壓到很細，但邊緣那一小截把手是系統畫的，App 藏不掉。

我一直想把那一小截拿掉。

## 發現

鍵盤直接用系統的錄音介面開麥克風，會被擋。但在同一顆鍵盤裡放一個看不見的 `WKWebView`，讓網頁呼叫 `getUserMedia`，就拿得到麥克風。

我的推測是：網頁錄音時，實際在錄的是 WebKit 負責影音的另一個系統程序（GPU 程序），不是鍵盤這個程序；系統擋的是鍵盤，沒擋到那一邊。這是從測試結果推出來的，蘋果沒有文件這樣寫。

## 怎麼驗的

我沒有直接改正式的鍵盤，先做了一個獨立的小測試 App。測試鍵盤上只有兩顆鍵，當對照：

| 鍵 | 做法 | 結果 |
|---|---|---|
| 原生收音 | 鍵盤直接用 `AVAudioEngine` 開麥克風 | 失敗，錯誤碼 2003329396（`'what'`） |
| 網頁收音 | 鍵盤裡的 `WKWebView` 呼叫 `getUserMedia` | 成功 |

然後分三關測網頁收音，三關都過：

1. 在測試 App 自己的輸入框裡。
2. 在別的 App（LINE）的聊天室裡。
3. 把測試 App 的主程序整個結束，只剩鍵盤在跑，再到 LINE 裡按一次。

錄音時右上角的橘點會亮，停止後熄掉（正式版上實際按過確認）。

## 數字

iPad Pro 11 吋（M4）、iPadOS 27.2.1，在 LINE 裡量一次的結果：

| 項目 | 數字 |
|---|---|
| 按下到麥克風打開 | 592 毫秒 |
| 按下到第一筆聲音資料 | 803 毫秒 |
| 錄 26.9 秒的檔案（預設位元率） | 613.6 KB，`audio/mp4`（AAC） |
| 聲音交回鍵盤原生端 | 可解碼，長度 26.9 秒；打包 248 毫秒 |
| 鍵盤程序用掉的記憶體（不含 WebKit 的程序） | 14 MB，離系統上限還有 276 MB |

只量了一次、一台機器。iPhone 還沒量。

## 最小做法

1. 鍵盤的畫面裡加一個 `WKWebView`，大小 2×2、接近全透明。要真的放進畫面，不在畫面上的網頁會被系統凍結。
2. 用 `loadHTMLString` 載入網頁時，`baseURL` 給 `https://localhost`。不是安全來源的網頁沒有 `navigator.mediaDevices`。
3. 實作 `WKUIDelegate` 的麥克風權限詢問，直接回允許，就不會跳網頁的詢問框。
4. 主 App 和鍵盤的 `Info.plist` 都要有 `NSMicrophoneUsageDescription`，而且主 App 要先被使用者允許過麥克風。鍵盤要開「允許完整取用」。
5. 網頁用 `MediaRecorder` 錄，停止時把整段聲音轉成 base64，用 `postMessage` 交回原生端，寫成檔案，再送去轉文字。

原生端 Swift

```
let cfg = WKWebViewConfiguration()
cfg.allowsInlineMediaPlayback = true
cfg.mediaTypesRequiringUserActionForPlayback = []
cfg.userContentController.add(self, name: "mic")
let web = WKWebView(frame: CGRect(x: 0, y: 0, width: 2, height: 2), configuration: cfg)
web.uiDelegate = self
web.alpha = 0.02
view.addSubview(web)
web.loadHTMLString(html, baseURL: URL(string: "https://localhost")!)

func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin,
             initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType,
             decisionHandler: @escaping (WKPermissionDecision) -> Void) {
    decisionHandler(.grant)
}
```

網頁端 JavaScript

```
let rec, chunks = [], stream;

async function start() {
  chunks = [];
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  rec = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  rec.start();
  window.webkit.messageHandlers.mic.postMessage({ t: 'ok' });
}

function stop() {
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop());
    const blob = new Blob(chunks, { type: rec.mimeType });
    const fr = new FileReader();
    fr.onload = () => window.webkit.messageHandlers.mic.postMessage(
      { t: 'audio', mime: blob.type, b64: String(fr.result).split(',')[1] });
    fr.readAsDataURL(blob);
  };
  rec.stop();
}
```

上面是最小示範，兩件事要自己補：等網頁載入完成再呼叫 `start()`（鍵盤剛出現就按會太早）；`start()` 還沒拿到麥克風前不要呼叫 `stop()`。

從原生端呼叫時寫 `evaluateJavaScript("void start()")`。`start()` 會回傳 Promise，不加 `void` 會收到「傳回不支援類型的結果」的錯誤，那是誤報，不是真的失敗。

位元率設 32 kbps 是語音夠用的大小；上面數字表裡的 613.6 KB 是沒設位元率時量的。

## 代價

- **按下要等一下（第一次量到約 0.6 秒）。**我的做法是按下先轉圈，麥克風真的開了才震一下、出現錄音畫面，免得第一個字被吃掉。不要為了省這 0.6 秒讓麥克風一直開著，橘點會常亮。
- **錄音跟著鍵盤走。**錄到一半鍵盤被收起，或切到別的 App，那段就沒了。主 App 在背景錄的做法沒有這個問題。
- **鍵盤要自己轉文字。**主 App 沒活著，所以上傳、轉文字、清稿都要在鍵盤裡做，鍵盤要開完整取用才能連網。
- **網頁錄音預設會做降噪和自動調音量。**對辨識率是變好還是變差，我還沒量。

## 風險

- **iOS 更新可能把這條路補起來，不會通知。**所以我沒有拆掉畫中畫那條路。
- **上架審核過不過，我不知道。**這個做法跟「鍵盤不能用麥克風」的規定方向相反。我目前只有自己用。
- **鍵盤真的能錄音了。**不過只有按下才錄，我測的時候，錄音中橘點有亮、停止就熄。完整取用的鍵盤本來就能把你打的字送出去，這條路多了聲音，所以只裝你信得過的鍵盤。

## 我現在怎麼用

兩條路並存，鍵盤自己判斷：

| 狀態 | 鍵盤怎麼做 | 特性 |
|---|---|---|
| 畫中畫開著 | 叫背景的主 App 錄 | 按下零延遲，可以邊切 App 邊講 |
| 畫中畫沒開 | 鍵盤用網頁自己收音 | 沒有小窗，要等 0.6 秒，要留在原地講完 |

鍵盤自己收音如果 3 秒內開不起來，就退回舊做法，跳去主 App。

## 還沒驗的

- iPhone 上的數字。
- 第二次以後按下的延遲。
- 錄音中控制中心顯示是誰在用麥克風。
- 正在放音樂時按下，音樂會不會被停掉。
- 藍牙耳機、來電中。
- 最長能錄多久。我設的上限是 5 分鐘，沒有實際錄滿過。

## 相關閱讀

[R-09 用說的跟 AI 工作：Typeless 真的強，自己蓋的差在清稿](https://tools.arminkao.com/research/voice-input-typeless.html)——這套語音輸入在 Mac 上的做法，以及轉文字、清稿的速度實測。

## 給 AI Agent：照這段做

把這頁網址丟給你的 Claude、Codex 或其他 agent，跟它說「照這頁的『給 AI Agent』段做」。純文字版：[keyboard-mic-webview.md](https://tools.arminkao.com/research/keyboard-mic-webview.md)。

以下數字是作者一台 iPad Pro 11 吋（M4）、iPadOS 27.2.1、量一次的結果；iPhone 還沒量。

**這段能幫你做到什麼：**讓自己做的 iOS 語音鍵盤，在主 App 沒有在背景活著、也沒有畫中畫時，由鍵盤裡一個看不見的 `WKWebView` 收音，錄完交回原生端。

**要先準備**

- 一個有鍵盤擴充套件的 iOS App 專案。
- 主 App 和鍵盤的 `Info.plist` 都有 `NSMicrophoneUsageDescription`。
- 主 App 已先被使用者允許過麥克風；鍵盤已開「允許完整取用」。

**步驟**

1. 先做一個獨立的小測試 App，不要直接改正式的鍵盤。測試鍵盤放兩顆鍵當對照：一顆用 `AVAudioEngine` 直接開麥克風，一顆用 `WKWebView` 呼叫 `getUserMedia`。
2. 鍵盤畫面裡加一個 2×2、接近全透明（作者用 `alpha = 0.02`）的 `WKWebView`，真的放進畫面。
3. 用 `loadHTMLString` 載入網頁，`baseURL` 給 `https://localhost`。
4. 實作 `WKUIDelegate` 的麥克風權限詢問，直接回 `.grant`。
5. 網頁用 `MediaRecorder` 錄；停止時把整段聲音轉成 base64，用 `postMessage` 交回原生端，寫成檔案，再送去轉文字。程式碼照頁面「原生端」「網頁端」兩段。
6. 從原生端呼叫寫 `evaluateJavaScript("void start()")`。
7. 鍵盤自己收音時，上傳、轉文字、清稿都在鍵盤裡做。
8. 按下先轉圈，麥克風真的開了才震一下、出現錄音畫面。

**怎樣算完成**

- 對照鍵：原生收音失敗（作者看到錯誤碼 2003329396，`'what'`），網頁收音成功。
- 三關都過：測試 App 自己的輸入框、別的 App 的聊天室、把主程序整個結束後再到別的 App 按一次。
- 錄音時右上角橘點亮，停止後熄掉；交回原生端的聲音可解碼、長度對得上。
- 記下「按下到麥克風打開」「按下到第一筆聲音資料」的毫秒數，跟頁面數字（作者當次 592／803 毫秒）對照。

**常見失敗與下一步**

- `navigator.mediaDevices` 不存在：`baseURL` 不是安全來源，改給 `https://localhost`。
- 網頁沒反應：`WKWebView` 沒真的放進畫面，不在畫面上的網頁會被系統凍結。
- 跳出網頁的麥克風詢問框：沒實作 `WKUIDelegate` 的權限詢問。
- `evaluateJavaScript` 回「傳回不支援類型的結果」：`start()` 回傳 Promise 造成的誤報，前面加 `void`。
- 錄到一半鍵盤被收起或切到別的 App，那段會沒了：這是這個做法的限制，要留在原地講完。
- 鍵盤收音 3 秒內開不起來：作者的做法是退回舊路，跳去主 App。

**不要做的事**

- 不要為了省約 0.6 秒讓麥克風一直開著，橘點會常亮。
- 不要拆掉畫中畫那條路：這不是蘋果給的功能，iOS 更新可能補起來、不會通知。作者讓兩條路並存，畫中畫開著就叫主 App 錄。
- 不要假設能過上架審核：作者不知道，目前只有自己用。

更新紀錄

- 2026.12.06 首次發布。
- 2026.12.06 同日修正：橘點、延遲的說法改成只寫量到的；程式碼補 `chunks = [];`；加相關閱讀。

[← 回到研究列表](https://tools.arminkao.com/#research)

---
網頁版：https://tools.arminkao.com/research/keyboard-mic-webview.html｜小高工具間：https://tools.arminkao.com/｜全站目錄：https://tools.arminkao.com/llms.txt
作者：高偉鳴 Armin Kao｜Instagram：https://www.instagram.com/17187kao/｜作品集：https://arminkao.com/

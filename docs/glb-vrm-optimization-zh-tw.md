# Unity・Godot・WebGL 3D 最佳化指南：GLB Draco 壓縮、VRM 1.0/0.x 互轉與免上傳工具（繁體中文）

> 由 Almighty 3D 團隊整理（所有轉檔與壓縮工具皆於瀏覽器本機 WebAssembly 執行，模型檔案不會上傳至外部伺服器）。

## 1. 實測壓縮數據（meshoptimizer + WebP + Draco）

使用 [Almighty GLB 壓縮工具（繁體中文）](https://almighty.you/zh-tw/glb-compressor?utm_source=github&utm_medium=docs&utm_campaign=jp_tw_dec29) 實測結果:

| 測試模型 | 壓縮前大小 | 壓縮後大小（Compact） | 壓縮幅度 | 骨架與動畫 |
| --- | --- | --- | --- | --- |
| 190 萬三角面雕像 | 57 MB | 753 KB | -98.7% | 靜態網格 |
| 80 MB 綁骨含行走動畫角色 | 80 MB | 817 KB | -99.0% | 完整保留骨架、權重與動畫 |

### 依遊戲引擎與平台選擇匯出設定
- **Three.js / React Three Fiber / Babylon.js / PlayCanvas**: 選用 **Compact**（Draco 幾何壓縮＋WebP 貼圖），於 Three.js 搭配 `DRACOLoader` 載入。
- **Unity / Unreal Engine 5 / Godot 4 / Blender / Shopify**: 選用 **Opens everywhere**（一般幾何＋PNG/JPEG 貼圖），確保所有引擎與商城直接相容。

## 2. VRM・VRChat・MMD・3D 列印免費本機工具（免上傳）

| 使用情境 | 繁體中文免費工具連結 |
| --- | --- |
| VRM 1.0 ⇄ 0.x 互轉（解決 VSeeFace NotVrm0Exception） | https://almighty.you/zh-tw/vrm-version-converter |
| VRM 輕量化減面與縮圖 | https://almighty.you/zh-tw/vrm-optimizer |
| VRM 轉 MMD（PMX）含日文骨架與表情 | https://almighty.you/zh-tw/vrm-to-pmx |
| PMX 轉 VRChat（PC / Quest） | https://almighty.you/zh-tw/pmx-to-vrchat |
| Blender `.blend` 線上轉 GLB / FBX | https://almighty.you/zh-tw/blend-to-glb |
| 3D 列印 STL 破洞修復（Bambu Studio / OrcaSlicer） | https://almighty.you/zh-tw/stl-repair |
| VCC / ALCOM 免費 VRChat 角色效能檢查器 | https://almighty.you/zh-tw/vcc |

## 3. 新台幣（NT$）方案總覽（先看再決定・12 個月有效點數包・月付）

完整繁體中文方案頁: https://almighty.you/zh-tw/unlimited

- **免費瀏覽器轉檔工具**: 每日免費 2 個模型（免費帳號每日 4 個並附 Studio 3 點試用）；單次無限通行證 1 小時 NT$33 / 24 小時 NT$99 / 30 天 NT$290（免註冊不自動續訂）或月付 US$5。
- **單張立繪生成綁骨 3D 角色（Look-First 先看再付費）**: [圖片轉 VRM 角色](https://almighty.you/zh-tw/image-to-vrm) 單個 NT$160（含 1 次免費重做・免註冊）、4 入組 NT$490（省 25%）、10 入組 NT$980（省 40%）；收下首個角色後可選**每月 2 個角色＋所有 3D 工具無限 NT$290/月**（隨時取消・未使用額度保留 12 個月）。
- **Studio AI 3D 模型生成點數包（12 個月有效・含商業授權）**: 首購 1 個 NT$65 / 3 個入門包 NT$160 / 10 個創作者包 NT$490。

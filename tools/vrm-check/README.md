# 角色載不進去？用 Python 檢查 VRM 0.x、1.0 和普通 GLB

[日本語](./README.ja.md)

把舞台模型拖進只收 VRM 的軟體，可能只會看到「開啟失敗」。這份練習先讀檔案裡的標記，再決定該換檔、換版本，還是重新下載。全程在自己的電腦執行。

## 準備兩個檔案

先找自己的 VRM 角色，再找一個普通的 GLB 場景。沒有場景的話，可以用我們的 [Moonrise 舞台 GLB](https://founden-bot.github.io/free-vrm-avatars/tw/moonrise/) 做對照。請保留原始檔名。

下載這裡的 [check_vrm.py](./check_vrm.py)，和兩個模型放在同一個資料夾。只用到 Python 3 內建模組。

開啟終端機，切換到檔案所在的資料夾。請把 singer.vrm 換成自己的檔名。

```sh
python3 check_vrm.py singer.vrm moonrise.glb
```

## 一次檢查一個資料夾

在程式旁建立一個 models 資料夾，放入要檢查的模型。執行下列指令就能看到每個檔案的結果，以及各類檔案的總數。

```sh
python3 check_vrm.py --summary models
```

程式只讀取這一層的 .vrm 和 .glb，略過子資料夾與符號連結，也不會改動模型。Windows 若已安裝 Python 啟動程式，可把開頭的 python3 換成 py。

## 實測輸出

我們另外使用一個 VRM 1.0 角色、只改了副檔名的舞台、截短到前 64 位元組的角色檔案，還有一片 STL 測試片。輸出如下。

```text
singer.vrm VRM 0.x
sync-avatar.vrm VRM 1.0
moonrise.glb GLB，沒有 VRM 標記
renamed.vrm GLB，沒有 VRM 標記
broken.vrm 長度有誤，請重新取得原檔
gauge.stl 不是以 JSON 區塊開頭的 GLB 2
```

## 對照結果

用 Almighty 自己的範例檔測試，singer.vrm 顯示 VRM 0.x，moonrise.glb 顯示「GLB，沒有 VRM 標記」。把舞台改名成 .vrm，結果還是一樣。程式讀的是 GLB 第一個 JSON 區塊裡的 extensions 欄位。

- 顯示 VRM 0.x 或 VRM 1.0 時，先看目標軟體支援哪個版本。確實需要換版本時，可以用 [VRM 版本轉換工具](https://almighty.you/zh-tw/vrm-version-converter?utm_source=github&utm_medium=workshop&utm_campaign=vrm_check_tw) 另存副本。匯入後分別試眨眼、張嘴、轉頭，看看表情和頭髮的反應。
- 沒有 VRM 標記時，請確認拿到的是場景、配件，還是角色本體。普通 GLB 即使有骨架，也不一定有 VRM 所需的人形骨骼對應資料。
- 檔頭不完整或長度有誤時，請先比對下載前後的檔案大小。拿到網頁或壓縮檔時，請先找到真正的模型檔。

用這支程式檢查檔案不收費，也不限數量。需要在 Almighty 匯出的模型超過免費額度時，可比較 [一次付費的期間通行證與自動續訂的月付方案](https://almighty.you/zh-tw/unlimited?utm_source=github&utm_medium=workshop&utm_campaign=vrm_check_tw)。角色製作和 Studio 點數另計。

這個小工具只辨識容器與版本標記，無法保證骨骼、材質或使用授權正確。16 MiB 是此範例為 JSON 設的讀取上限，不限制整個模型的大小。

規格參照：Khronos glTF 2.0 第 4 節、VRM Consortium 的 VRM 0.x 與 VRMC_vrm 1.0 規格。

Almighty 3D 製作與測試。文中的舞台和版本轉換工具由我們提供。

check_vrm.py 以 CC0 1.0 釋出，可自行修改及再散布。

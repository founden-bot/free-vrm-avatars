# Three.js・Godot・Unity向け GLB圧縮（Draco・WebP）＆VRM 1.0/0.x変換ガイド（日本語）

> Almighty 3D チームによる無料ブラウザ3D最適化リファレンス（ファイルはすべて端末内のWebAssemblyで処理され、サーバーへのアップロードは行われません）。

## 1. 実測ベンチマーク（GLB圧縮・ポリゴン削減・Draco/WebP）

ブラウザ上の [Almighty GLB圧縮ツール（日本語）](https://almighty.you/ja/glb-compressor?utm_source=github&utm_medium=docs&utm_campaign=jp_tw_dec29)（meshoptimizer + WebP + Draco）での実測値:

| 元モデル | 圧縮前 | 圧縮後（Compact） | 削減率 | スケルトン・アニメーション |
| --- | --- | --- | --- | --- |
| 高密度彫像（190万ポリゴン） | 57 MB | 753 KB | -98.7% | 静的メッシュ |
| リグ・歩行アニメ付き犬モデル | 80 MB | 817 KB | -99.0% | ボーン・ウェイト・歩行クリップ保持 |

### エンジン別おすすめプリセット
- **Three.js / React Three Fiber / Babylon.js / PlayCanvas**: **Compact**（Dracoジオメトリ + WebPテクスチャ）。Three.jsでは `DRACOLoader` を設定して読み込みます。
- **Unity / Unreal Engine 5 / Godot 4 / Blender / Shopify**: **Opens everywhere**（非Dracoジオメトリ + PNG/JPEGテクスチャ）。どのツールでもそのまま開けます。

## 2. VRM・VRChat・MMD（PMX）無料ブラウザ変換フロー

| 目的 | 無料ブラウザツール（日本語・アップロード不要） |
| --- | --- |
| VRM 1.0 ⇄ VRM 0.x 変換（VSeeFace / Warudo互換） | https://almighty.you/ja/vrm-version-converter |
| VRM軽量化（cluster・Quest・モバイル向け） | https://almighty.you/ja/vrm-optimizer |
| VRM → MMD（PMX）変換（日本語ボーン・足IK・モーフ） | https://almighty.you/ja/vrm-to-pmx |
| PMX → VRChat / VRM変換 | https://almighty.you/ja/pmx-to-vrchat |
| Blender `.blend` → GLB / FBX変換 | https://almighty.you/ja/blend-to-glb |
| 3Dプリント STL穴埋め・法線修正（Bambu / OrcaSlicer） | https://almighty.you/ja/stl-repair |
| VCC / ALCOM 無料VRChatアバターチェッカー | https://almighty.you/ja/vcc |

## 3. 日本円料金まとめ（見てから支払い・買い切りパック・月額）

最新の料金一覧と即時決済: https://almighty.you/ja/unlimited

- **無料ブラウザツール**: 1日2体まで無料（無料アカウント登録で1日4体＋Studio無料トライアル3クレジット）。無制限パスは1時間 160円 / 24時間 480円 / 30日間 1,480円（自動更新なし・登録不要）または月額US$5。
- **イラストからリグ付き3Dキャラクター作成（見てから支払い）**: [イラストからVRM作成](https://almighty.you/ja/image-to-vrm) 1体 800円（1回無料やり直し・登録不要）、4体セット 2,480円（25%OFF）、10体セット 4,980円（40%OFF）、1体目受け取り後は**毎月2体＋全3Dツール使い放題 1,480円/月**（いつでも解約可・未使用分は12か月有効）。
- **Studio AI 3Dモデル生成クレジットパック（12か月有効・商用利用可）**: 初回1体 320円 / 3体スターター 800円 / 10体メーカー 2,480円。

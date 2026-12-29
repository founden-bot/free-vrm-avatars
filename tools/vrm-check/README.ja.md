# フォルダーの VRM 0.x と 1.0 を見分ける

[繁體中文](./README.md)

配信アプリで開けないファイルがあるときは、まず中身を確認します。例えば、ステージの拡張子を .vrm に変えても、アバターの情報は増えません。この手順ではモデルをアップロードせず、元のファイルも書き換えません。

## フォルダーをまとめて確認

Python 3 を使います。[check_vrm.py](./check_vrm.py) を開き、右上のダウンロードボタンで保存してください。同じ場所に models というフォルダーを作り、調べたいファイルを入れます。ターミナルでスクリプトを保存した場所に移動し、次のコマンドを実行します。

```sh
python3 check_vrm.py --lang ja --summary models
```

Windows で python3 が使えない場合は、Python ランチャーが入っていれば先頭を py に置き換えます。フォルダー直下の .vrm と .glb を調べ、最後に種類ごとの件数を表示します。サブフォルダーやリンク先のファイルは対象外です。

## 2 つのファイルを比較

手元のアバターと、[Moonrise の舞台 GLB](https://founden-bot.github.io/free-vrm-avatars/ja/moonrise/) をスクリプトと同じ場所に置きます。singer.vrm は自分のファイル名に置き換えてください。

```sh
python3 check_vrm.py --lang ja singer.vrm moonrise.glb
```

次は Almighty のモデルを使った実測例です。2 種類のアバター、舞台、舞台の拡張子だけを変更したファイル、先頭 64 バイトだけのアバター、印刷用の STL を順に指定しました。

```text
singer.vrm VRM 0.x
sync-avatar.vrm VRM 1.0
moonrise.glb GLB、VRM の印なし
renamed.vrm GLB、VRM の印なし
broken.vrm 記録された長さが合いません。再取得してください
gauge.stl 最初に JSON がある GLB 2 形式ではありません
```

## 結果の読み方

- VRM 0.x または 1.0 が出たら、配信アプリが対応するバージョンを確認します。違う場合だけ [バージョン変換ツール](https://almighty.you/ja/vrm-version-converter?utm_source=github&utm_medium=workshop&utm_campaign=vrm_check_ja) で別名保存します。読み込んだら、まばたき、口の動き、頭を動かしたときの髪の揺れを確認してください。
- VRM の印がなければ、選んだのがアバター本体か、背景や小物かを確認します。ボーンのある GLB にも VRM の人型ボーンの割り当てがあるとは限りません。
- 長さが合わなければ、ダウンロード元と手元のファイルサイズを比べます。圧縮ファイルの場合は先に展開してください。

このスクリプトは無料で何件でも使えます。Almighty で実際に書き出すファイルが無料枠を超える場合は、[期間パスと自動更新の月額プラン](https://almighty.you/ja/unlimited?utm_source=github&utm_medium=workshop&utm_campaign=vrm_check_ja) を比較できます。アバター作成と Studio のクレジットは別料金です。

GLB の先頭にある JSON の extensions を読みます。JSON の上限は 16 MiB です。モデル全体の動作、材質、利用条件までは判定できません。

Almighty 3D 制作。check_vrm.py は CC0 1.0 で公開しています。

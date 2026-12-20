# 神大の脱出 2.0 ｜ 午前零時の研究棟

4F・5F を探索する授業用の 3D 脱出ゲームです。V6 の課題をチームで確認するため、現在の挙動をそのまま保存しています。

## まず遊ぶ

1. GitHub の **Code → Download ZIP** で取得して展開するか、リポジトリをクローンします。
2. [Midnight.html](outputs/V6-Puzzles/Midnight.html) をダウンロード後に Chrome または Edge で開きます。初回は暗転から始まります。サーバーや API キーは不要です。
3. B406 の扉を調べて「避難を開始」を選ぶと10分のカウントダウンが始まります。移動は WASD または左スティック、視点はドラッグ。
4. 魔方陣を解くと鍵のランプが緑に変わります。扉をタップするか、開閉ボタンまたは E キーで開けてください。一度開けると「移動」も使えます。扉は両側から何度でも開閉でき、閉めても施錠されません。
5. 選択肢は「回答する」を押すまで変更できます。SAN は最初 100。誤答で 20 減り、各問の初回正解で 5 回復します。残り 30 以下で警告が出て、0 になると最初からやり直しです。
6. スマホの「メッセージ」で避難支援 AI に質問できます。「謎のメモ」から見つけた問題やヒントを確認し、「資料」で保存済みの文書を読み返せます。ヒントで SAN は減りません。

[制作メモ・解答と分岐（ネタバレあり／中文・日本語）](outputs/V6-Puzzles/Guide.html) は初回プレイ後にどうぞ。校内写真・解答を含むため、チーム内で扱ってください。

## 変更する場所

| 担当 | ファイル |
| --- | --- |
| 謎、正解判定、スマホの固定会話、時間、エンディング | [game.js](work/puzzle/game.js) |
| SAN の調整、画面表示、スマホの壁紙とアイコン | [ui.js](work/puzzle/ui.js) の冒頭にある SAN で数値を変更 |
| スマホと回答画面のスタイル | [ui.css](work/puzzle/ui.css) |
| 問題とヒントの画像 | [work/puzzle](work/puzzle) の p2～p9。魔方陣は JS で描画 |
| 視点、移動、階段、照明、起床 | [walk.html](work/v6/walk.html) |
| 4階、5階、材質と衝突判定 | [build.py](work/v6/build.py)、[fifth.py](work/v6/fifth.py)、[mesh.py](work/v6/mesh.py) |
| 画像やスクリプトの埋め込み | [3D 用](work/v6/pack.py) → [謎解き用](work/puzzle/pack.py) |

## 編集と確認

ルートで Python 3.12 を使って次を実行し、生成された Midnight.html を再読み込みします。通常の編集には Python 標準ライブラリだけで対応できます。Windows では python の代わりに py も使えます。

~~~sh
python build.py
~~~

3D 形状を変更した場合のみ、Windows に MS ゴシックと Arial Bold がある環境で下記を実行します。GLB と work/v6/meta.json を同時に再生成します。

~~~sh
python -m pip install -r requirements-model.txt
python build.py --model
~~~

任意の動作確認には Node.js、Chrome、playwright-core が必要です。ルートで npm install を実行し、npm test で通常・真・時間切れ・SAN 切れの分岐を確認できます。

## 共同作業

- 不具合は Issues に、場所・操作手順・期待した結果・実際の結果・端末とブラウザを書いてください。可能ならスクリーンショットを添付してください。
- 最新の main から作業ブランチを作り、担当したソースだけをコミットして Pull Request を作成します。
- Midnight.html は大きな生成ファイルです。手で編集せず、統合担当がまとめて更新すると競合を避けられます。最初のコミットから元の試遊版を取得できます。
- Three.js r160 の配布ファイルと [MIT ライセンス](vendor/three/LICENSE) を同梱しています。

## 中文速览

选好答案后点「回答する」才判分。SAN 上限 100，答错扣 20，每题首次答对恢复 5，归零后本局结束。手机中的「メッセージ」用于预设问答，「謎のメモ」用于查看提示和重新答题，「資料」存放已收集的文档。数值在 work/puzzle/ui.js 开头统一调整。

解压后直接打开 outputs/V6-Puzzles/Midnight.html。攻略在同目录的 Guide.html。修改谜题和对话请编辑 work/puzzle/game.js，样式在 ui.css。一般修改后在根目录运行 python build.py，再刷新游戏。每人单独开分支并提交 PR，避免多人同时提交生成的 HTML。

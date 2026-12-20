# Nexus MOD 全体構成メモ

Antimatter Dimensions の Reality 以降を、新レイヤー **Nexus** に置き換えた MOD です。
現在は **第0章**（Nexus の基本ループ）のみ実装しています。

- 公開先: https://7y5tzjpb4d-ship-it.github.io/game2/ （master へ push すると自動デプロイ）
- 主なプレイ環境: iPhone（スマホ向けレイアウト調整あり）

---

## 1. Nexus への到達

| 項目 | 内容 |
|---|---|
| 解放条件 | Dilation スタディ「Unlock the Nexus」（TT 1）を購入 |
| スタディの購入条件 | TD8 のスタディ購入済み・今周回の最大 EP が e4000 以上 |
| 元の Reality との違い | 「Reality 前の実績を全部取る」条件は削除（Perk が存在しないため） |
| タブ | Reality タブの位置に **Nexus** タブ（Upgrades / Milestones） |

### Nexus Points（NP）の獲得量

- 基本式は Reality Machine と同じ形：`1000^(log10(EP)/4000 - 1)`
- 1〜10 の範囲は線形補間：`27/4000 × log10(EP) − 26`
  - 例：e4000 で 1、e4148 で 2、e4296 で 3
- Nexus Resonance で ×2^Lv、上限 1e1000

### Nexus でリセットされるもの

Eternity 以下はすべてリセットされます（Reality の処理 `finishProcessReality` を流用）。
**実績は保持**されます。マイルストーンで保持されるものは次の表のとおりです。

---

## 2. Nexus Milestones（回数）

| 回数 | 効果 |
|---|---|
| 1 | Break Infinity 済み・Infinity / Break Infinity アップグレード全購入済み（リピータブルは最大）・全 NC 達成・Replicanti 解放・AD オートバイヤー強化で開始（Reality Upgrade 10 相当） |
| 2 | Eternity Upgrade を保持 |
| 3 | Eternity Challenge の達成回数を保持 |
| 5 | Time Study・TT・Dilation スタディを保持 |
| 7 | Dilation Upgrade を保持 |
| 10 | Tachyon Particles を保持 |
| 15 | Eternity 1000 回で開始 |

## 3. Nexus Speed Milestones（最速 Nexus の実時間）

| 実時間 | 効果 |
|---|---|
| 24 時間以内 | Eternity オートバイヤーの追加モード（時間・倍率指定） |
| 6 時間以内 | TD オートバイヤー |
| 2 時間以内 | TT オートバイヤー |
| 30 分以内 | Dilation Upgrade オートバイヤー |

---

## 4. Nexus Upgrades

画面上は「Nexus upgrades」の下に、強化対象ごとの見出し（Antimatter & Infinity / Eternity / Time Dilation / Nexus）で分けて並べる（`NexusUpgrade.categories`）。すべて繰り返し購入でき、Lv10 を超えると価格の伸びが ×3（Resonance は ×4）から ×10 になります。


| 名前 | 効果（1Lv ごと） | 価格 |
|---|---|---|
| Eternal Echo | EP ×5 | 1×3^Lv |
| Infinite Reservoir | IP ×1e10 | 1×3^Lv |
| Boundless Lattice | 全 ID ×1e10 | 1×3^Lv |
| Temporal Anchor | 全 TD ×100 | 1×3^Lv |
| Dilated Current | DT ×3 | 1×3^Lv |
| Eternal Cascade | 獲得 Eternity 数 ×3 | 2×3^Lv |
| Tachyon Lens | TP ×3 | 1×3^Lv |
| Antimatter Resonance | AD 倍率 ^(1+0.01×Lv)・Lv100 まで（最大 ^2） | 6×4^Lv |
| Infinite Resonance | ID 倍率 ^(1+0.01×Lv)・Lv100 まで | 20×4^Lv |
| Temporal Resonance | TD 倍率 ^(1+0.01×Lv)・Lv100 まで | 30×4^Lv |
| Replicant Surge | Replicanti の成長 ×3 | 3×3^Lv |
| Nexus Resonance | NP ×2 | 6×3^Lv |

Resonance の 3 つは以前は別グループ（Lv10 まで）だったが、繰り返しグループに統合し上限を Lv100 にした。解放条件（Nexus 5 回）は撤廃。効果は 1 Lv あたり +0.01（以前は +0.005）。価格は初 Nexus 直前の実測倍率（1 Lv あたり AD ≈ IP×1e19 相当、ID ≈ ×1e63、TD ≈ ×1e39。Lattice は ×1e10/Lv、Anchor は ×100/Lv）から決めた。序盤の周回ではほぼ効かないため、ID/TD は高め。

以前あった「買い切り（One-time）」区分（Replicant Surge・Theorem Forge・Nexus Resonance、価格 3/5/6）は廃止し、3 つとも繰り返し購入に変更した（初期価格は据え置き）。

その後 **Head Start と Theorem Forge は削除**（セーブ読み込み時に使った NP を返却）。Dilation の 2 つ（Dilated Current・Tachyon Lens）は初期価格を 1 に下げた。

### 調整の経緯

- **Theorem Forge**（削除済み）
  - 価格を割る効果は「その分の TT を最初から持っている」のと同じで、1Lv あたり一定数の TT が増える計算になる。
  - ÷1e5（約 +17 TT）は弱いという判断になった。
  - その後 約 +130、+41、+25 TT/Lv と調整し、「約 +25 TT・買い切り 5 NP」に落ち着いた。現在は同じ効果のまま繰り返し購入（5×3^Lv）。
- **Head Start**（削除済み）
  - 以前は Nexus 時にしか付与されず、Nexus 後に買うとその周回では効かなかった。
  - 購入時にも即付与するよう修正した。
- **2周目の重さ**
  - NP2 での2周目をボットでシミュレートすると、序盤がほぼ完全なやり直しで非常に遅いことが分かった。
  - 序盤短縮の案は次の3つで、今は保留中。
    - 開始 IP
    - TS 保持の前倒し
    - 開始 Eternity 増

---

## 5. 実績（14・15 行目を Nexus 用に置き換え）

16〜18 行目（Glyph・Celestial など未実装要素の実績）は**非表示・解除不可**です（今後の章用）。
旧セーブの 14 行目以降の解除状態は、ロード時に 1 度だけリセットします。
14・15 行目のタイルは元画像に旧名が描かれているため、画像なしで名前を文字表示しています。

| ID | 名前 | 条件 | 報酬 |
|---|---|---|---|
| 141 | A new nexus of possibilities | 初 Nexus | DT・TP 獲得 ×10、10個買い倍率 +0.1（以前は IP×4） |
| 142 | Second time's the charm | Nexus 2 回 | Dimension Boost 50% 強化 |
| 143 | Third Nexus's a crowd | Nexus 3 回 | Galaxy で Dimension Boost がリセットされない |
| 144 | Pocket change | NP を 10 同時所持 | — |
| 145 | One of each, please | すべての Nexus Upgrade を 1 Lv 以上購入 | — |
| 146 | Level grinder | 繰り返し Nexus Upgrade のどれかを Lv5 | — |
| 147 | Good vibrations | Resonance を 1 Lv 購入 | — |
| 148 | Milestone maniac | Nexus Milestone を全達成 | — |
| 151 | Under a day | 24 時間以内に Nexus（実時間） | — |
| 152 | Shift work | 6 時間以内に Nexus | — |
| 153 | Hoarder of the Nexus | NP を 100 同時所持 | — |
| 154 | Express lane | 2 時間以内に Nexus | — |
| 155 | I am speed | 30 分以内に Nexus | — |
| 156 | College Dropout | TT を買わずに Nexus | 生成 TT ×2.5 |
| 157 | Beyond the threshold | EP e6000 | — |
| 158 | Perfect harmony | Resonance を 3 つとも Lv100 | — |

旧実績の報酬を参照していた処理は外してあります。
外した参照先はブラックホール・Glyph・Teresa 解放・V タブなどです。

---

## 6. その他の画面・表示の変更

- **Statistics**：Nexus セクションを追加した。内容は回数、NP、最速 Nexus、今周回の時間、マイルストーン達成数、アップグレード Lv 合計。
- **Multiplier breakdown**：Nexus Upgrade の倍率・指数を表示する（⬡アイコン）。対象は AD・ID・TD・IP・EP・Eternity・DT・TP・Replicanti。
- **ヘッダー**：「(Next EP at … IP)」を非表示にした。
- **スマホ向けレイアウト**
  - ヘッダーで EP を IP の右に表示する。
  - オートバイヤーのモード選択の文字切れを修正した。
  - TS 画面のスクロール飛びを修正した。
  - 「Import save」を押すとファイル読み込みが反応する問題を修正した。
  - ほか多数の調整がある（`public/stylesheets/styles.css` の `html.is-phone` と `public/phone-fit.js`）。
- **バグ修正**：`PlayerProgress.hasBroken / replicantiUnlocked` が Eternity 後に正しく判定されない問題を修正した。

---

## 7. 主なファイル

| ファイル | 内容 |
|---|---|
| `src/core/nexus.js` | Nexus 本体（NP 計算・リセット・マイルストーン・アップグレード定義） |
| `src/core/reality.js` | `finishProcessReality` にマイルストーンの保持条件を追加 |
| `src/core/player.js` | `player.nexus`（points, count, bestRealTime, upgrades, achievementVersion） |
| `src/components/tabs/nexus/` | Nexus タブの画面（Upgrades / Milestones） |
| `src/core/secret-formula/tabs.js` | Reality タブ → Nexus タブ |
| `src/core/secret-formula/eternity/time-studies/dilation-time-studies.js` | Nexus スタディの条件 |
| `src/core/secret-formula/achievements/normal-achievements.js` | 14・15 行目の Nexus 実績 |
| `src/core/achievements/normal-achievement.js` | 16 行目以降の非表示・旧セーブの移行 |
| `src/core/secret-formula/multiplier-tab/` | 倍率内訳の Nexus 項目 |
| 各ゲーム処理（`game.js`, `time-dimension.js`, `infinity-dimension.js`, `antimatter-dimension.js`, `dilation.js`, `replicanti.js`, `eternity.js`, `infinity-upgrades.js`, `time-theorems.js`） | Nexus Upgrade の効果の適用箇所 |

---

## 8. 今後の予定・メモ

- 第1章以降（実績 16〜18 行目の作り直しを含む）は未着手。
- 2周目の序盤短縮（開始 IP、TS 保持の前倒しなど）は案のみで保留中。

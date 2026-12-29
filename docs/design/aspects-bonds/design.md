# 1. 概要

## 1.1 位置づけ
- Flux Dimensions（FD）の次に解禁される要素です。NP の新しい使い道と、既存の要素（AD・ID・TD・Replicanti・TT・EP・FD・DT）をまとめて少しずつ底上げする手段を加えます。
- プレイ時間の目安は、Aspect Core の購入から実績 178（Bond Upgrade 合計 100 Lv）まで約 1 週間です。
- 「章」は開発上の呼び名で、ゲーム内には出しません。

## 1.2 基本の流れ
1. Flux 1e90 以上で、NP 5e17 を払って **Aspect Core** を買う（1 回きり）。
2. 以後、Nexus するたびに、得た NP と同じ量の **Energy** が 3 つの **Aspect**（Matter・Time・Space）に、プレイヤーが決めた**重み**の比率で入る。NP は減らない。Energy は使っても減らない。
3. Aspect を 2 つずつ組んだ 3 本の **Bond** が、両側の Energy から毎秒それぞれの通貨を作る。
4. Bond 通貨で、その Bond の **Bond Upgrade**（各 3 種、レベル上限なし）を買う。

## 1.3 用語

| 用語 | 意味 |
|---|---|
| Aspect Core | 解禁のための 1 回きりの購入。NU タブの下に表示 |
| Aspect | Matter・Time・Space の 3 つ。それぞれ Energy を持つ |
| Energy | Nexus で得た NP と同じ量が、重みで分けられて入る。減らない |
| 重み（Weight） | Aspect ごとの 0〜10 の整数。Energy の配分比を決める |
| Bond | 2 つの Aspect の組。Momentum・Continuum・Gravity |
| Bond 通貨 | Bond ごとの通貨（名前は Bond と同じ）。Bond Upgrade に使う |
| Bond Upgrade | Bond ごとに 3 種、計 9 種の繰り返し購入アップグレード |

# 2. 解禁

## 2.1 条件と費用

| 項目 | 値 | 備考 |
|---|---|---|
| 表示条件 | FD 解禁済み | NU タブの FD Core の下に「Aspects」欄が出る |
| 購入条件 | Flux ≥ 1e90 | Flux は購入で減らない |
| 費用 | 5e17 NP | NP から差し引く |

- 購入すると `player.nexus.aspects.unlocked = true` にし、イベント `ASPECT_CORE_BOUGHT` を送る（実績 171 の判定用）。
- 購入後は NU タブの欄が「Aspects unlocked: they are in the Aspects tab of the Nexus tab.」の 1 行になり、Nexus タブに **Aspects** サブタブが出る。

## 2.2 値の根拠
- ユーザーの遊び方を再現したシミュレーションで、FD 解禁から約 3 日、NU が全部 Lv23 になった頃に届く値にしました。
- 実際のセーブ（Flux 1e107、NP 1.5e16、NU 全 Lv22）から流すと、約 14 時間で NU 全 Lv23、約 22.7 時間で Core 購入でした（ずっと起動して Nexus を回し続けた場合）。
- Lv23 の次の NU は 5.9e17 で Core より高いので、NU を我慢しなくても Core が先に買えます。

![Aspect Core（解禁前の表示）](d_core_c.png)

# 3. Energy

## 3.1 獲得
- Nexus のたびに、`Nexus.reset` の中で NP を加えた直後に `Aspects.addEnergy(得た NP)` を呼ぶ。
- 各 Aspect の取り分 = 得た NP × 重み ÷ 重みの合計。
- 重みが全部 0 のときは何も入らない。取り分が 0 の Aspect は変わらない。
- 自動 Nexus でも手動でも同じ。

## 3.2 重み
- 各 Aspect 0〜10 の整数（初期値は 1・1・1、つまり 33% ずつ）。画面の −／＋ で変える。
- 変更は次の Nexus から反映される。今ある Energy は動かない。

## 3.3 重みのプリセット
- 3 枠。Save で今の重みを枠に保存、Load で枠の重みを今の重みにする。
- 画面下の「Weight presets ▼」で開閉する。

# 4. Bond

## 4.1 組み合わせ

| Bond | Aspect | 色 |
|---|---|---|
| Momentum | Matter + Time | Matter の色（#ff7043） |
| Continuum | Time + Space | Time の色（#b341e0） |
| Gravity | Space + Matter | Space の色（#29b6f6） |

## 4.2 生産式
毎秒の生産量 = (E₁ × E₂)^0.25 ÷ 3e8

- E₁・E₂ はその Bond の 2 つの Aspect の Energy。どちらかが 0 なら生産も 0。
- ゲーム内時間で進むので、ゲームスピード（NU の Eternity などで上がる）の分だけ速くなる。オフライン進行でも同じ式で増える。
- 例: 3 つとも Energy 2.5e18 なら毎秒約 9.1。

## 4.3 配分の考え方
- 0.25 乗なので、Energy を 2 つの Aspect に寄せるとその Bond は伸び、残りの 2 本は弱くなる。均等にすると 3 本とも中くらいに育つ。
- Energy が減らないので、一度入れた分の生産は配分を変えても消えない。

# 5. Bond Upgrade

## 5.1 一覧

| Bond | 名前 | 基本コスト | 1 Lv ごとの効果 | Lv10 の効果 |
|---|---|---|---|---|
| Momentum | Kinetic Antimatter | 100 | AD の倍率 ^+0.0005 | ^1.005 |
| Momentum | Kinetic Infinity | 150 | ID の倍率 ^+0.0005 | ^1.005 |
| Momentum | Kinetic Time | 300 | TD の倍率 ^+0.0005 | ^1.005 |
| Continuum | Replicated Space | 100 | Replicanti の速さ ×1.5 | ×57.7 |
| Continuum | Theorem Lattice | 150 | TT の生成 ×2 | ×1024 |
| Continuum | Eternal Echo | 300 | 獲得 EP ^+0.0005 | ^1.005 |
| Gravity | Heavy Flux | 100 | FD の倍率 ×10 | ×1e10 |
| Gravity | Time Well | 150 | 獲得 DT ×2 | ×1024 |
| Gravity | Event Horizon | 300 | Flux の DT 効果の指数 +0.1 | 3 → 4 |

- 累乗系（^）は 1 + 0.0005 × Lv、倍率系（×）は 1 Lv ごとの値の Lv 乗。
- Event Horizon: DT × (1 + log10 Flux)^(3 + 0.1 × Lv)。
- Aspects が未解禁のときは、どの効果も Lv0 の値（変化なし）として扱う。

## 5.2 コスト
コスト = 基本コスト × 3^Lv（Lv は今のレベル）

※第3章の実装で変更: Lv25 から先は 1 Lv ごとに ×10（`ASPECT_CONFIG.costSoftcapLevel`）。理由は第3章の設計書の 11.1。第2章の範囲（合計 100 Lv、1 つ平均 11 Lv）には影響しない。

| 基本コスト | Lv0 | Lv1 | Lv5 | Lv10 | Lv15 | Lv20 |
|---|---|---|---|---|---|---|
| 100 | 100 | 300 | 2.43e4 | 5.90e6 | 1.43e9 | 3.49e11 |
| 150 | 150 | 450 | 3.64e4 | 8.86e6 | 2.15e9 | 5.23e11 |
| 300 | 300 | 900 | 7.29e4 | 1.77e7 | 4.30e9 | 1.05e12 |

- レベル上限はない。買うとその Bond の通貨を差し引く。

## 5.3 効果を掛ける場所

| 効果 | ファイル | 掛け方 |
|---|---|---|
| AD の倍率 | antimatter-dimension.js（applyNDPowers） | 倍率を累乗 |
| ID の倍率 | infinity-dimension.js | 倍率を累乗 |
| TD の倍率 | time-dimension.js | 倍率を累乗 |
| Replicanti | replicanti.js（totalReplicantiSpeedMult） | 掛け算 |
| TT 生成 | game.js（getTTPerSecond） | 掛け算 |
| 獲得 EP | game.js（gainedEternityPoints） | 累乗 |
| FD の倍率 | flux.js（FluxDimension.multiplier） | 掛け算 |
| 獲得 DT | dilation.js | 掛け算 |
| Flux の DT 指数 | flux.js（dtExponent） | 指数に加算 |

- 統計の倍率内訳（Multiplier タブ）に「Bond Upgrade - 名前」として、それぞれの項目に出る（鎖のアイコン、Aspect の色）。

## 5.4 自動購入
- 実績 174（全 Upgrade を Lv1 以上）で解禁。Bond ごとに ON／OFF の切り替えが出る。
- ON の Bond は毎 tick、その Bond の 3 種のうち一番安いものを買えなくなるまで買う（1 tick 最大 1000 回）。
- 全体の自動化スイッチ（Automation タブの全体 ON／OFF）が OFF のときは動かない。

# 6. Nexus での扱い
- Energy・重み・プリセット・Bond 通貨・Bond Upgrade のレベル・自動購入の設定は、Nexus でリセットされない。
- Aspect Core の購入状態もそのまま。

# 7. 実績（17 行目）
元のゲームの 17 行目（Reality 用）を置き換えました。

| ID | 名前 | 条件 | 報酬 |
|---|---|---|---|
| 171 | Aspect ratio | Aspect Core を買う | |
| 172 | Holy trinity | 3 つの Aspect すべてで Energy 1e17 | |
| 173 | Strong bonds | どれかの Bond Upgrade を Lv10 | |
| 174 | A bit of everything | 全 Bond Upgrade を Lv1 以上 | Bond ごとの自動購入 |
| 175 | Lopsided | どれかの重みが 0 のとき、別の Aspect で Energy 1e18 | |
| 176 | Bond, currency Bond | どれかの Bond 通貨を 1e9 | |
| 177 | Unbreakable | 1 本の Bond の 3 種すべてを Lv15 以上 | |
| 178 | Tightly knit | Bond Upgrade 合計 100 Lv | |

- 18 行目以降（元の Pelle 用）は表示しない。
- 17 行目までのタイルは Nexus 仕様の見た目（絵なし、名前の表示）。
- 元のゲームのコードが旧 17 行目の報酬を読んでいた箇所（tickspeed.js、multiplier-tab の helper-functions.js、game.js、alchemy.js、laitela.js、glyph-purge-handler.js）は外しました。外さないと新しい 178 を取った瞬間にエラーで止まります。
- 古いセーブに元のゲームの 17 行目の実績が残っていても、Aspects 未解禁なら読み込み時に消します。
- 175 は、重みが 0 の Aspect とは**別の** Aspect の Energy で判定する（0 にした Aspect 自身が 1e18 でも達成にならない）。

![実績 16・17 行目（iPhone 表示）](d_ach_c.png)

# 8. 画面

## 8.1 Aspects タブ（Nexus タブ内）
上から順に:

1. 説明文
2. Aspect のカード 3 枚（名前、Energy、配分 %、重みの −／＋）
3. 三角形の図。頂点が Aspect（M・T・S）、辺が Bond。辺の太さは生産量で変わり、辺の横に毎秒の生産量
4. Bond のパネル 3 枚（Bond の色の枠）。所持量と毎秒の生産量、Upgrade 3 つ（名前、1 Lv ごとの効果、今の効果、Lv、コスト）。買えるものは明るく表示。自動購入が解禁済みなら ON／OFF ボタン
5. 「Each level multiplies an upgrade's cost by 3.」
6. 重みのプリセット（開閉式）

![Aspects タブ（iPhone 表示、数値はテスト用）](d_aspects_c.png)

## 8.2 統計タブ
Nexus 欄の下に「Aspects」欄を追加（解禁後のみ）:

- 各 Aspect の Energy
- 各 Bond の毎秒の生産量（ゲームスピード込み）
- Bond Upgrade の合計レベル

## 8.3 色
| 変数 | 色 | 用途 |
|---|---|---|
| --color-aspect | #ff7043 | 見出し、Core |
| --color-aspect-matter | #ff7043 | Matter、Momentum |
| --color-aspect-time | #b341e0 | Time、Continuum |
| --color-aspect-space | #29b6f6 | Space、Gravity |

# 9. セーブデータ
`player.nexus.aspects` を追加しました。

| キー | 型・初期値 | 内容 |
|---|---|---|
| unlocked | false | Aspect Core を買ったか |
| energy | Decimal × 3（0） | 各 Aspect の Energy |
| weights | 数値 × 3（1・1・1） | 重み |
| presets | 3 枠 × 重み 3 つ（全部 1） | 重みのプリセット |
| bonds | Decimal × 3（0） | 各 Bond の通貨 |
| upgrades | 数値 × 9（0） | Bond Upgrade のレベル（ID 順） |
| auto | 真偽値 × 3（false） | Bond ごとの自動購入 |

# 10. 調整用の値
すべて `src/core/aspects.js` の `ASPECT_CONFIG` にまとめています。

| キー | 値 | 意味 |
|---|---|---|
| coreCost | 5e17 | Core の費用（NP） |
| fluxRequirement | 1e90 | Core の Flux 条件 |
| bondPow | 0.25 | 生産式の指数 |
| bondDivisor | 3e8 | 生産式の割る数 |
| costMult | 3 | 1 Lv ごとのコスト倍率 |
| maxWeight | 10 | 重みの上限 |
| presetCount | 3 | プリセットの枠数 |
| dimPowPerLevel | 0.0005 | AD・ID・TD の累乗 / Lv |
| epPowPerLevel | 0.0005 | EP の累乗 / Lv |
| replicantiPerLevel | 1.5 | Replicanti / Lv |
| ttPerLevel | 2 | TT / Lv |
| fdPerLevel | 10 | FD / Lv |
| dtPerLevel | 2 | DT / Lv |
| fluxExponentPerLevel | 0.1 | Flux の DT 指数 / Lv |

# 11. バランスと検証

## 11.1 調整の経緯
- 最初の案（累乗 ^+0.002 / Lv、生産 ÷1e6）では、Core 購入から約 4 時間で合計 99 Lv（目標は約 1 週間）。
- 原因: 累乗系が巨大な数値に掛かるので EP が大きく増え、1 回の Nexus の NP が約 1000 倍になり、それが Energy として Bond の生産に跳ね返っていた。
- 累乗系を ^+0.0005 に下げ、生産の割る数を 3 通り 1 週間ずつ比べて ÷3e8 にした。

| 案 | 生産の割る数 | 累乗 / Lv | 結果 |
|---|---|---|---|
| 最初の案 | 1e6 | 0.002 | 約 4 時間で合計 99 Lv |
| V1 | 1e7 | 0.002 | 11 時間で 93（中止） |
| V2 | 1e7 | 0.001 | 20 時間で 96（中止） |
| V3 | 1e6（コスト ×4） | 0.001 | 11 時間で 84（中止） |
| V4 | 3e7 | 0.0005 | 24 時間で 81、実績 178 は 2.2 日 |
| V6 | 1e8 | 0.0005 | 実績 173 は 1.6 日、178 は 4.2 日 |
| **V5（採用）** | **3e8** | **0.0005** | **実績 173 は 3.0 日、178 は 7.1 日** |

## 11.2 進行の目安（採用値、Core 購入から）
遊び方の想定: 基本は放置。DU の獲得 TP×3 を買ったら Dilation に入り、更新されたら抜ける。NP が頭打ちになったら Nexus し、買える NU を買う。自動 Eternity は前回の 1e1000 倍。Bond Upgrade は自動購入の解禁までは手で、以後は自動購入。

| Core 購入から | 出来事 | 合計 Lv | Flux Boost | NU |
|---|---|---|---|---|
| 0 分 | 実績 171 | 0 | 8 | 23 |
| 54 分 | 実績 174（自動購入） | | | |
| 1.3 時間 | 実績 167（Flux 1e100） | | | |
| 1.9 時間 | Boost 9 | | | |
| 5.8 時間 | 実績 172 | 36（6 時間） | 10 | 23 |
| 24 時間 | | 57 | 13 | 24 |
| 48 時間 | | 72 | 14 | 25 |
| 70.9 時間 | 実績 173 | 81 | 15 | 26 |
| 120 時間 | | 93 | 16 | 26〜27 |
| 170.8 時間（約 7.1 日） | 実績 178 | 100 | 16 | 27 |

- 実績 176・177 は 1 週間の時点では未達（その先の目標）。
- Flux Boost は Core 購入後に再び進む（9 → 16）。間隔は 0.5 → 4.7 → 6.3 → 7.5 → 16.5 → 30 → 51 時間と伸びるので、際限なく続くことはない。

## 11.3 確認したこと

| 項目 | 結果 |
|---|---|
| 各 Upgrade の効果 | 9 種とも、指定した倍率が実際に掛かることを数値で確認 |
| Core の購入 | NP が 5e17 減り、タブが出る |
| Energy | 得た NP と同じ量が重みどおりに分かれて入る |
| 生産 | 式どおりの量が増える |
| 購入・重み・プリセット | 画面のボタンで動く。セーブして読み直しても値が保たれる |
| オフライン 1 時間 | Bond 通貨が理論値どおり増える |
| 暴走 | 毎周 Dilation に入りっぱなしでも 24 時間で Boost 15 止まり（生産が 10 倍速い V4 の値で確認） |
| 全実績解禁の状態 | 全タブを開いてもエラーなし |

# 12. 関係するファイル

| ファイル | 内容 |
|---|---|
| src/core/aspects.js（新規） | 設定値、Aspect・Bond・Bond Upgrade の処理 |
| src/core/player.js | セーブデータの初期値 |
| src/core/nexus.js | Nexus 時の Energy 加算 |
| src/game.js | 毎 tick の生産、TT と EP の効果 |
| src/core/flux.js | FD の倍率、Flux の DT 指数 |
| src/core/dilation.js | DT の効果 |
| src/core/replicanti.js | Replicanti の効果 |
| src/core/dimensions/*-dimension.js | AD・ID・TD の効果 |
| src/core/secret-formula/achievements/normal-achievements.js | 実績 171〜178 |
| src/core/secret-formula/multiplier-tab/*.js | 倍率内訳の項目 |
| src/components/tabs/nexus/AspectsTab.vue（新規） | Aspects タブ |
| src/components/tabs/nexus/NexusUpgradesTab.vue | Aspect Core |
| src/components/tabs/statistics/StatisticsTab.vue | 統計の Aspects 欄 |
| public/stylesheets/styles.css | 色の変数 |

# Nexus MOD 全体構成メモ

Antimatter Dimensions の Reality 以降を、新レイヤー **Nexus** に置き換えた MOD です。
現在は **第0章**（Nexus の基本ループ）、**第1章**（Flux Dimensions）、**第2章**（Aspects と Bonds）、**第3章**（Deep Studies）、**第4章**（Nexus Trials）を実装しています。

「章」は開発上の便宜的な呼び名で、ゲーム内には表示しません。

- 公開先: https://7y5tzjpb4d-ship-it.github.io/game2/ （master へ push すると自動デプロイ）
- 主なプレイ環境: iPhone（スマホ向けレイアウト調整あり）

### 進め方の決まり
- 新しい章は、仕様の説明 → 了承 → 実装 → 検証 のあとに、**詳細設計書（PDF）** を作る。形式は第2章のもの（`docs/design/aspects-bonds/`）にそろえる。
  - 構成: 概要（位置づけ・流れ・用語）／解禁／各要素の仕組みと式／アップグレード一覧・コスト表・効果を掛ける場所／Nexus での扱い／実績／画面（iPhone の画面写真）／セーブデータ／調整用の値／バランスと検証（比べた案・進行の目安・確認したこと）／関係するファイル。
  - 中身は実装済みのコードと数値に合わせる。画面写真は今の数値で撮る。
  - `docs/design/<名前>/design.md` に書き、`python3 docs/design/build_pdf.py <名前> "<表紙タイトル>" "<副題>" "<日付など>"` で同じフォルダに `design.pdf` を作る。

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
- 上限 1e1000（NP を増やす Nexus Upgrade は現在なし）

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
| 12 時間以内 | EP 倍率（×5）アップグレードのオートバイヤー |
| 6 時間以内 | TD オートバイヤー |
| 2 時間以内 | TT オートバイヤー |
| 30 分以内 | Dilation Upgrade オートバイヤー |
| 10 分以内 | ID・TD・Replicanti Upgrade・Dilation Upgrade オートバイヤーが ×3 速（1 秒→0.33 秒） |
| 5 分以内 | 自動化の最大化：同オートバイヤーが最速（累計 ×192、0.0052 秒）、TT オートバイヤーが最大購入 |
| 1 分以内 | Nexus オートバイヤー解放（Nexus スタディも自動購入し、獲得 NP が目標以上で Nexus） |

---

## 4. Nexus Upgrades

**グリフ方式**：項目は Power・Infinity・Replicanti・Eternity・Dilation の 5 つ。1 Lv 買うごとに「そのタイプのグリフを 1 個多く装備した」扱いになり、そのタイプの効果がすべて付く。

- 基準のグリフは**レベル 1・Common（strength 1）**で固定（存在しうる最弱のグリフ）で、さらに**各効果の強化分を半分**にしている（`halveGlyphEffect`）。
  - 半分の意味：累乗系は上乗せ分を半分（+0.028→+0.014）、足し算系は値を半分、倍率系は平方根（×1e10→×1e5）。
  - strength を 1 未満にすると一部の効果（Dimension Boost 倍率、Infinity 倍率、DT 倍率）が 1 倍未満＝弱体化になるため、strength は 1 のまま。
  - Power の「Dimension Boost 倍率」だけはレベル 1 グリフだとちょうど ×1（効果なし）になるため、例外で 1 Lv あたり固定 ×1.2（累計 ×1.2^Lv）。
- 効果の重なり方は本家のグリフと同じ（累乗は指数を足し算、倍率は掛け算）。
- 実装は `getGlyphEffectValues`（`src/core/glyphs/glyph-effects.js`）に NU のレベル分の値を足しているだけ。ゲーム中の適用箇所や倍率の内訳（Glyph Effects）は本家のものをそのまま使う。
- 価格はすべて 1×3^Lv（Lv10 を超えると伸びが ×10）。Lv50 から先はもっと急になる（第4章で変更、下の表と第4章の節）。価格が約 1e308 を超える Lv（Lv88 ごろ）が実質の上限。

| Lv | 51 | 55 | 60 | 64 | 65 | 70 | 75 | 80 | 85 |
|---|---|---|---|---|---|---|---|---|---|
| 価格（NP） | 1e46 | 1e51 | 1e60 | 1e68 | 1e71 | 1e88 | 1e114 | 1e158 | 1e228 |
| 1 Lv で増える桁 | 1.2 | 1.5 | 1.9 | 2.3 | 2.5 | 4.0 | 6.4 | 10.4 | 16.8 |

| 名前 | グリフ | 1 Lv あたりの効果 |
|---|---|---|
| Power | Power | AD 累乗 +0.014、AD ×1e5、Dimension Boost 倍率 ×1.2（累計 ×1.2^Lv）、10個買いボーナス ×1.04（累計は ×(1+0.04×Lv)） |
| Infinity | Infinity | ID 累乗 +0.010、Infinity Power 変換率 +0.02、IP ×800、Infinity 回数 ×1.41 |
| Replicanti | Replication | Replicanti 速度 ×1.73、Replicanti 倍率の累乗 +0.07、Replicanti 量に応じた DT 倍率（+1.73/e10000） |
| Eternity | Time | TD 累乗 +0.012、ゲーム速度 ×1.025、Eternity 回数 ×1.87、EP ×10 |
| Dilation | Dilation | DT ×1.41、Tachyon Galaxy の閾値 ×0.995、TT 生成 0.18/時、Dilation 中の AD 累乗 +0.07 |

（以前はレベル 2 グリフ基準だったが、強すぎたためレベル 1 に下げ、さらに強化分を半分にした。）

Replication グリフの 4 つ目の効果（グリフレベルへの Replicanti 係数）は、この MOD にグリフがないため対象外。

以前の 12 項目（Eternal Echo・Resonance 系・Tachyon Lens など）は廃止した。古いセーブは読み込み時に、旧アップグレードに使った NP を全額返却する。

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
| 146 | Level grinder | Nexus Upgrade のどれかを Lv5 | — |
| 147 | Good vibrations | すべての Nexus Upgrade を Lv3 以上 | — |
| 148 | Milestone maniac | Nexus Milestone を全達成 | — |
| 151 | Under a day | 24 時間以内に Nexus（実時間） | — |
| 152 | Shift work | 6 時間以内に Nexus | — |
| 153 | Hoarder of the Nexus | NP を 100 同時所持 | — |
| 154 | Express lane | 2 時間以内に Nexus | — |
| 155 | I am speed | 30 分以内に Nexus | — |
| 156 | College Dropout | TT を買わずに Nexus | 生成 TT ×2.5 |
| 157 | Beyond the threshold | EP e6000 | — |
| 158 | Perfect harmony | すべての Nexus Upgrade を Lv15 以上 | — |

旧実績の報酬を参照していた処理は外してあります。
外した参照先はブラックホール・Glyph・Teresa 解放・V タブなどです。

---

## 6. その他の画面・表示の変更

- **Statistics**：Nexus セクションを追加した。内容は回数、NP、最速 Nexus、今周回の時間、マイルストーン達成数、アップグレード Lv 合計。
- **Past Prestige Runs**：一番上に「Last 10 Nexuses」を追加した（時間・NP・回数とその毎分レート）。記録は `player.records.recentNexuses`。
- **Multiplier breakdown**：Nexus Upgrade の効果は本家の「Glyph Effects」の行に出る（NU を 1 つでも買うと表示）。
- **Multiplier breakdown の切り替えボタン**：項目が増えて画面からはみ出すため、横にスライドできる形にした（選んだボタンは自動で見える位置にスクロール）。
  - スマホのはみ出し縮小（`public/phone-fit.js`）は、横スクロールや切り取りのある要素（overflow が visible 以外）の中身を数えない。数えていたころは、スクロールで隠れたボタンを「はみ出し」とみなして 0.5 秒ごとに縮め続け、画面が 28% まで縮んでいた（直したあとは 63%、ほかのタブの縮小率は変わらない）。
- **Multiplier breakdown の累乗表示**：1 に近い累乗（1 との差が 0.01 未満）は小数 4 桁で出す（Bond Upgrade の ^1.0005 が ^1.000 と出ていたため）。
- **Tick 分割**：1 回の Tick が 33ms より長い場合（Update rate を上げた・バックグラウンドで間引かれた等）、内部で最大 31 回の 33ms 刻みに分けて計算する（画面更新は最後の 1 回だけ）。Nexus 1 周は数万回の Infinity/Eternity を自動で繰り返すため、分割しないと Tick 1000ms で 2 分周回の NP が 0 になっていた（`src/game.js` の `MAX_SUBTICK_MS`）。
- **オフライン進行の Nexus**：オフライン中（アプリを閉じていた・端末がスリープしていた）は 1 tick が長く（1 時間を 1000 tick なら 3.6 秒）、自動 Nexus が 1 tick に 1 回しか動けないため、NP が起動中の 1/40〜1/200 まで落ちていた。自動 Nexus が ON（全体の自動化スイッチも ON）なら、オフライン計算中は自動 Nexus を止め、各 tick で「直近 10 回の Nexus の、実時間あたりの平均 NP」× その tick の時間だけ NP と Aspect の Energy を足し、Nexus 回数も平均の周回時間で割った分だけ増やす（`Nexus.startOfflineGain` など、`src/core/nexus.js`）。直近 10 回の記録は更新しない。NP 以外（Flux・DT・Bond 通貨など）は今までどおり tick で計算する。
  - 実測（自動 Nexus 3e14、起動中 4.1e15/分のセーブ）: オフライン 1 時間 4.1e15/分・Nexus +503、10 分 4.3e15/分。修正前はそれぞれ 2.2e13/分・1.1e14/分。自動 Nexus が OFF なら NP は増えない（今までどおり）。
  - 起動したままでも、tick の間が約 1 秒（33ms × 31）を超えて 1 分以下のとき（バックグラウンドでタイマーが間引かれる、スマホがときどきページを動かす等）は、オフライン計算にならず 33ms 刻みにも分けきれないため、NP がほぼ 0 になっていた（空き 30 秒の tick が続くと 5 分で 0）。この場合も同じ平均の速さで NP・Energy・Nexus 回数を足す（`src/game.js` の `nexusAtRecentRate`）。1 回分に満たない Nexus 回数は次に持ち越す。空き 5・30・59 秒で、どれも平均どおり 4.07e15/分になることを確認した。1 分を超える空きは今までどおりオフライン計算（進捗バー）になる。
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
| `src/core/achievements/normal-achievement.js` | 18 行目以降の非表示・旧セーブの移行 |
| `src/core/flux.js` | 第1章 Flux Dimensions（調整値 `FLUX_CONFIG`） |
| `src/components/tabs/flux-dimensions/` | Flux Dimensions タブの画面 |
| `src/core/aspects.js` | 第2章 Aspects と Bonds（調整値 `ASPECT_CONFIG`） |
| `src/components/tabs/nexus/AspectsTab.vue` | Aspects 画面 |
| `src/core/deep-studies.js` | 第3章 Deep Studies（調整値 `DEEP_CONFIG`、EP の自動獲得、購入上限の緩和の切り替え） |
| `src/components/tabs/time-studies/DeepStudiesTab.vue`・`DeepStudiesSection.vue`・`DeepStudyButton.vue` | Eternity タブの「Deep Studies」サブタブ |
| `src/core/nexus-trials.js` | 第4章 Nexus Trials（調整値 `TRIAL_CONFIG`・`TRIAL_CONFIGS`、制限と報酬） |
| `src/components/tabs/nexus-trials/NexusTrialsTab.vue` | Challenges タブの「Nexus Trials」サブタブ |
| `src/core/secret-formula/multiplier-tab/` | 倍率内訳の Nexus 項目 |
| `src/core/glyphs/glyph-effects.js` | Nexus Upgrade をグリフ効果として足し込む箇所 |

---

## 8. 第1章: Flux Dimensions

### 解禁
- Nexus Upgrades 画面の下にある「Flux Core」を **1e8 NP** で購入すると解禁（実績 161）。Dimensions タブに「Flux Dimensions」（Φ）が追加される。
- 根拠: 全 NU Lv11・Nexus 41 回・最速 41 秒のセーブから、1 周約 2 分で自動 Nexus を回すシミュレーション。NU を Lv13 まで上げつつ 1e8 NP を貯めると約 18 時間。

### 仕組み
- Flux Dimension（FD）は 8 段。**Dilated Time（DT）で購入**し、1 段目が Flux を、n 段目が (n-1) 段目を生産する。
- コスト（log10, DT）: 基本 37 / 38 / 39.5 / 41 / 42.5 / 44 / 45.5 / 47、1 回ごとの上昇 0.5 / 0.6 / 0.7 / 0.8 / 0.9 / 1.0 / 1.1 / 1.1、さらに購入回数ごとに上昇幅が +0.15 ずつ増える（二次的に重くなる）。
- 購入 1 回ごとにその FD が ×2。
- **Flux Boost**: Flux と FD をリセットして、
  - 1〜4 回目: 5・6・7・8 段目を順に解禁（必要: 4 段目を 5 回 → 5 段目 5 回 → 6 段目 6 回 → 7 段目 7 回）。
  - 5 回目以降: 8 段目を 8, 9, 10, … 回購入で実行でき、全 FD ×5 ずつ。
- 効果:
  - DT 獲得 ×(1 + log10(Flux))^3（Flux 1e50 で約 ×1.3e5、1e100 で約 ×1e6）
  - NP 獲得 ×(1 + log10(Flux))^1.5（Flux 1e50 で約 ×360、1e90 で約 ×870）
  - TP への効果はなし（下記の暴走対策で削除）
- 各 FD と Flux Boost に自動購入あり（Flux Boost の自動はタブ内のトグル）。
- **Flux・FD・Flux Boost は Nexus で保持**される（毎回の Nexus で DT が 0 に戻るため、保持しないと 2 分周回では育たない）。当初案（Nexus でリセット）からの変更点。
- 倍率内訳（統計）の Dilated Time に「Flux」項目を追加。
- 倍率内訳に「Flux Dimensions」タブ（購入・Flux Boost の内訳、段ごとの表示あり）と「Nexus Points」タブ（基本 NP・Flux の内訳）を追加。
- 調整値は `src/core/flux.js` の `FLUX_CONFIG` にまとめてある。

### 実績（16 行目を置き換え）
| ID | 名前 | 条件 |
|---|---|---|
| 161 | Flux capacitor | Flux Core を購入 |
| 162 | Going with the flow | Flux 1e10 |
| 163 | Boost to the future | Flux Boost を 1 回 |
| 164 | Hold your horses | 最上位の解禁済み FD を 1 つも買わずに Flux 1e30（Boost ごとにやり直せる） |
| 165 | Eight is enough | 8 段目を解禁 |
| 166 | Time is relative | DT 1e50 |
| 167 | Fluxing hard | Flux 1e100 |
| 168 | Supercharged | Flux Boost を 8 回 |

- 旧 16 行目（Reality 用）の達成状況はセーブ読み込み時に消去（`achievementVersion` 2）。17 行目以降は非表示のまま。

### 暴走バグと修正（2026-12）
- 旧仕様（DT ×Flux^0.2、TP ×Flux^0.05）では、**Dilation 中**に「Flux → DT・TP 増加 → FD を買う → Flux 増加」のループが止まらず、ユーザーのセーブで Flux Core 購入から約 5 分で Boost 37、約 9 分で Boost 50（Flux 1e400、DT 1e300）まで暴走した。Dilation に入らない検証しかしていなかったため見逃していた。
- 修正: DT への効果を Flux の対数ベース（×(1+log10 Flux)^3）に変え、TP への効果は削除。代わりに FD の基本コストを 1e6 倍に上げた。
- 修正前のセーブは読み込み時に 1 回だけ、第1章を Flux Core 購入直後の状態に戻す（`player.nexus.flux.version` 1）。対象: Flux・FD・Flux Boost を 0 に、16 行目の実績は 161 以外を消去、TP は 1e18 を上限に切り下げ、DT は 0。Flux Core・NP・NU・FD の自動購入設定はそのまま。

### 検証（修正後、ユーザーのセーブ: 全 NU Lv13・NP 3e7 に +1e8 NP して Flux Core 購入）
| 条件 | 結果 |
|---|---|
| 毎周 Dilation に入り続ける（33ms 刻み、2 時間） | Boost 2、Flux 1e35、DT 最大 1e50。暴走なし |
| 上記を 26 時間進めた状態から同じく 2 時間 | Boost 3→4、Flux 1e52、DT 最大 1e56。暴走なし |
| 実ブラウザ・iPhone 表示で 10 分放置（Dilation なし） | FD1 を 2 個のみ。DT 1e37〜38 |
| 2 分プレイ後にアプリを 1 時間閉じる（オフライン 1000 tick） | FD1 4 個・FD2 2 個。暴走なし |

### 進行の目安（ユーザーの実際の遊び方を再現したシミュレーション）
FD 解禁直後のセーブ（全 NU Lv13）から、33ms 刻みで次の手順を再現（`userplay2.js`）:

- FD・Flux Boost の自動購入 ON、自動 Nexus OFF、自動 Eternity は「前回の 1e1000 倍」
- DU「TP 獲得 ×3」が買われたら Dilation に入り、TP がもらえる状態になったらすぐ抜ける
- 獲得 NP の伸びが 30 秒で 1% 未満になったら Nexus、買える NU を安い順に購入

| FD 解禁から | 出来事 |
|---|---|
| 約 31 分 | Boost 1 |
| 約 44 分 | Boost 2 |
| 約 1 時間 | Boost 3 |
| 約 1.5 時間 | Boost 4（8 段目解禁） |
| 約 3.7 時間 | Boost 5 |
| 約 7.4 時間 | Boost 6 |
| 約 9.6 時間 | Boost 7 |
| 約 38 時間 | Boost 8（実績 168） |
| 72 時間時点 | Flux 1e94、NU Lv23（Flux 1e100・実績 167 は未達、数日後の見込み） |

- Boost 8 の後も 72 時間まで暴走なし。修正前の暴走条件（毎周 Dilation に入り続ける 2 時間）でも Boost 2 止まり。1 時間のオフライン（1000 tick）も問題なし。
- 調整の経緯: 修正直後の値（NP ×(1+log10 Flux/20)）では Boost 4 の後に DT が 1e57 前後で頭打ちになり、29 時間でも Boost 5 に届かなかった。「Boost ごとに DT ×10」は TP ×3 のまとめ買いを通じて Boost 25 まで暴走したため不採用。NP 倍率を強めて NU が伸び続けるようにし、8 段目のコスト上昇を 1.2 → 1.1 に下げた。
- 以前の「80 秒ごとに Nexus」のシミュレーションは実際の遊び方と合っていなかった（Boost 2 が実際より約 2 倍遅く出た）。

## 9. 第2章: Aspects と Bonds

詳細設計書: `docs/design/aspects-bonds/design.pdf`

### 解禁
- **Flux 1e90 以上**のとき、NU 画面の下の「Aspect Core」を **5e17 NP** で購入（NP は消費）。Nexus タブに「Aspects」画面が出る。
- 時期の目安: FD 解禁から約 74 時間（NU が Lv23 で止まった後、NP が毎時約 1.8e16 ずつ貯まって 5e17 に届く）。

### 仕組み
- **Aspect Energy**: Nexus のたびに、獲得 NP と同量の Energy が Matter／Time／Space に重みの比率で入る。NP は減らない。Energy は使っても減らず、Nexus でもリセットされない。
- **重み**: 各 0〜10（初期 1:1:1）。割合 = 重み ÷ 合計。変更は次の Nexus から。プリセット 3 つ（保存・呼び出し）。
- **Bond**: Momentum（Matter+Time）、Continuum（Time+Space）、Gravity（Space+Matter）。毎秒 (Energy₁ × Energy₂)^0.25 ÷ 3e8 の通貨を生む（ゲームスピードの影響あり、オフライン中も増える）。
- **Bond アップグレード**（9 種、上限なし、コスト = 基本 × 3^Lv。第3章の調整で Lv25 から先は 1 Lv ごとに ×10）

| Bond | 名前 | 1 Lv ごとの効果 | 基本コスト |
|---|---|---|---|
| Momentum | Kinetic Antimatter | AD 倍率 ^+0.0005 | 100 |
| Momentum | Kinetic Infinity | ID 倍率 ^+0.0005 | 150 |
| Momentum | Kinetic Time | TD 倍率 ^+0.0005 | 300 |
| Continuum | Replicated Space | Replicanti 速度 ×1.5 | 100 |
| Continuum | Theorem Lattice | TT 生成 ×2 | 150 |
| Continuum | Eternal Echo | EP 獲得 ^+0.0005 | 300 |
| Gravity | Heavy Flux | FD ×10 | 100 |
| Gravity | Time Well | DT 獲得 ×2 | 150 |
| Gravity | Event Horizon | Flux の DT 効果の指数 +0.1 | 300 |

- 効果は倍率内訳の AD・ID・TD・EP・Replicanti・DT・FD に「Bond Upgrade - 名前」として出る。統計画面に Aspects 欄（Energy・各 Bond の毎秒生産・合計 Lv）。
- 自動購入: 実績 174 で解禁。Bond ごとに ON/OFF、安いものから買う。

### 実績（17 行目を置き換え）

| ID | 条件 |
|---|---|
| 171 | Aspect Core を購入 |
| 172 | 3 つすべての Aspect で Energy 1e17 |
| 173 | どれかの Bond アップグレードを Lv10 |
| 174 | 9 種すべてを Lv1 以上（報酬: 自動購入） |
| 175 | ある Aspect の重みが 0 のとき、別の Aspect で Energy 1e18 |
| 176 | どれかの Bond 通貨を 1e9 |
| 177 | 1 本の Bond の 3 つすべてを Lv15 |
| 178 | Bond アップグレード合計 100 Lv |

- 175 は仕様案の「1 つの Aspect が 0 のまま」から変更した。Energy は減らないので、一度でも 3 つに配分すると達成できなくなるため。判定は重みが 0 の Aspect とは別の Aspect の Energy で見る（0 にした Aspect 自身が 1e18 でも達成にならない）。
- 元の 17 行目の実績（Reality 系）の報酬を参照していたコード（銀河の強化 ×1.01 など）は外した。新しい実績 178 を取った瞬間にエラーで止まる不具合があった。
- 17 行目のビットが旧セーブに残っている場合は、Aspect Core 未購入なら読み込み時に消す。

### 調整（仕様案からの変更）
- 仕様案の値（累乗系 ^+0.002、生産 ÷1e6）だと、Core 購入から約 4 時間で合計 99 Lv（目標は約 1 週間）。累乗系の効果が巨大な数値に掛かるため、EP → NP が大きく増え、Energy → Bond 生産に跳ね返っていた（1 回の Nexus の NP が約 1000 倍）。
- まず 4 案を 24 時間ずつ比べて累乗系を ^+0.0005 にし、次に生産の割る数を 3 通り 1 週間ずつ比べて ÷3e8 にした。

| 案 | 生産の割る数 | 累乗系 / Lv | 結果 |
|---|---|---|---|
| 仕様案 | 1e6 | 0.002 | 約 4 時間で合計 99 Lv |
| V1 | 1e7 | 0.002 | 11 時間で 93（中止） |
| V2 | 1e7 | 0.001 | 20 時間で 96（中止） |
| V3 | 1e6（コスト ×4） | 0.001 | 11 時間で 84（中止） |
| V4 | 3e7 | 0.0005 | 24 時間で 81、実績 178 は 2.2 日 |
| V6 | 1e8 | 0.0005 | 実績 173 は 1.6 日、178 は 4.2 日 |
| **V5（採用）** | **3e8** | **0.0005** | **実績 173 は 3.0 日、178 は 7.1 日** |

### 進行の目安（ユーザーの遊び方の再現、採用値、Core 購入から）

| Core 購入から | 出来事 | 合計 Lv | Flux Boost | NU |
|---|---|---|---|---|
| 0 分 | 実績 171 | 0 | 8 | 23 |
| 54 分 | 実績 174（自動購入） | | | |
| 1.3 時間 | 実績 167（Flux 1e100） | | | |
| 1.9 時間 | Boost 9 | | | |
| 5.8 時間 | 実績 172 | 36（6 時間） | 10 | 23 |
| 24 時間 | | 57 | 13 | 24 |
| 48 時間 | | 72 | 14 | 25 |
| 70.9 時間 | 実績 173（Lv10） | 81 | 15 | 26 |
| 120 時間 | | 93 | 16 | 26〜27 |
| 170.8 時間（約 7.1 日） | 実績 178（合計 100 Lv） | 100 | 16 | 27 |

- 実績 176（通貨 1e9）・177（1 本の Bond を全部 Lv15）は 1 週間の時点では未達（その先のやり込み用）。
- Flux Boost は Core 購入後に再び進む（9 → 16）。間隔は 0.5 → 4.7 → 6.3 → 7.5 → 16.5 → 30 → 51 時間と伸びるので、際限なく続くことはない。
- 暴走チェック: 毎周 Dilation に入りっぱなしでも、24 時間で Boost 15 止まり（生産が 10 倍速い V4 の値で確認。採用値ではさらに穏やか）。
- オフライン 1 時間（1000 tick）: Bond 通貨は理論値どおり増える。
- 最初に公開した版（fd074c1）は生産 ÷3e7 だった。その版で Core を買ったセーブは、今の版では Bond 通貨の増え方が 10 分の 1 になる（買ったレベルはそのまま）。

## 10. 第3章: Deep Studies

詳細設計書: `docs/design/deep-studies/design.pdf`

### 解禁
- **Bond アップグレード合計 100 Lv 以上**のとき、NU 画面の下の「Depth Core」を **5e21 NP** で購入（NP は消費）。Eternity タブに「Deep Studies」サブタブ（Time Dilation の右）が出る。

### 仕組み
- **Deep Studies**: TT で買う 10 個のスタディ。専用のサブタブに 4 段で並ぶ（最初は Time Studies のツリーの下に置いたが、ユーザーの要望で別タブにした）。
  - 1 段目（1e40 TT・Depth 1）と 2 段目（1e42 TT・Depth 1）。2 段目は同じ列の 1 段目が要る。
  - 3 段目（1e45 TT・Depth 2）は同じ列の 2 段目が要り、3 つのうち 1 つしか持てない。
  - Abyss（1e50 TT・Depth 3）は 3 段目のどれかが要る。
- **Depth**: 同時に持てるスタディの枠。最初は 3、実績 182 で +1。NP で 7 回まで買える（最大 11 で、全部のスタディを持てる）。振り直しても戻らない。

| 何回目 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Depth | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| 費用（NP） | 2e21 | 2e23 | 2e26 | 2e30 | 2e33 | 1e35 | 1e36 |

- **振り直し**: 「Respec Deep Studies on next Nexus」を ON にすると、次の Nexus で全部外れて、使った TT が全額戻る。Depth はそのまま。
- **プリセット**: Time Studies のプリセット（6 枠）に Deep Studies も一緒に保存される。文字列では `11,21|0 deep:M1,T1` のように `deep:` の後ろに書く（読み込み・書き出し・編集画面も対応）。

| ID | 名前 | 効果 |
|---|---|---|
| M1 | Matter Depth | 獲得 NP ×(log10 TT)^0.5 |
| T1 | Time Depth | 獲得 TP ×3 |
| S1 | Space Depth | Bond の生産 ×3 |
| M2 | Nexus Discount | NU のコスト ÷10 |
| T2 | Dilated Flux | FD の倍率 ×DT^0.1 |
| S2 | Resonant Energy | Nexus で得る Energy ×3 |
| M3 | Nexus Path | 獲得 NP ×5 |
| T3 | Tachyon Path | 獲得 TP ×10、獲得 DT ×100 |
| S3 | Aspect Path | Bond の生産 ×300 |
| Abyss | Abyss | Bond アップグレードのコスト ÷1000 |

- 効果は倍率内訳に「Deep Study」として出る（NP・TP・DT・FD）。統計画面に Deep Studies 欄（Depth・持っているスタディ）。

### EP の自動獲得（実績 184 の報酬）
- 毎秒、今 Eternity したときに得られる EP の 1% を得る（TS181 の EP 版）。ゲームスピードが掛かり、オフライン中・Dilation 中・EC 中も動く。Eternity タブと上部の EP 表示に「(+x EP/s)」を出す。
- 自動獲得した EP は「今の Nexus での最大 EP」（`records.thisReality.maxEP`）を上げない。上げると、自動 Eternity の「前回の 1e1000 倍」（X_HIGHEST）の基準が毎秒上がって、自動 Eternity が二度と動かなくなるため。

### 購入上限の緩和（Depth Core の購入で解禁）
- **IP ×2**: e6,000,000 の上限の先も買える。上限の先は 1 回ごとに費用 ×1e20（本家の ×1e10 の 2 乗）。
- **DU「Tachyon Galaxy の閾値を下げる」**: 39 回目から先も買える。閾値の残りの 0.35 の部分が 1 回ごとに ×0.99、下限 0.25（72 回目で届く）。費用は 39 回目 1e82 から 1 回ごとに ×1e5。39 回目から先は DT と Tachyon Galaxy をリセットしない。
- **ID の購入上限**: 第4章以降に回した（コードは入っていて、`DEEP_CONFIG.liftIDCap` を true にすると有効）。シミュレーションで、これだけで 20 分以内に暴走したため。

### 第2章の Bond アップグレードへの変更
- **Lv25 から先は、1 Lv ごとのコストの伸びが ×3 → ×10**（`ASPECT_CONFIG.costSoftcapLevel`・`costMultPastSoftcap`）。Aspects 画面の注記にも出る。
- 理由: Bond アップグレードは、効果が掛かる数（AD の倍率、EP、Flux など）が大きくなるほど 1 Lv の価値が上がる。そのため Lv が増えると NP → Energy → Bond → NP の跳ね返りが強くなり、Lv27 ほどで Lv が一気に増えると（Abyss の購入）、1 回の Nexus の NP が 1 時間に約 10 倍ずつ伸び続ける暴走になった（緩和前は 12 時間に約 10 倍）。
- 第2章の範囲（合計 100 Lv、1 つ平均 11 Lv）には影響しない。

### 実績（18 行目を置き換え）

| ID | 名前 | 条件 | 報酬 |
|---|---|---|---|
| 181 | Deeper and deeper | Depth Core を買う | |
| 182 | Three-dimensional thinking | Deep Studies を 3 つ同時に持つ | Depth +1 |
| 183 | Second layer | 2 段目を 3 つとも持つ | |
| 184 | Eight fathoms | Depth 8 | EP の自動獲得 |
| 185 | Pathfinder | 3 段目の 3 つを、それぞれ一度は持ったことがある | |
| 186 | Into the Abyss | Abyss を買う | |
| 187 | Theorem hoarder | TT 1e50 | |
| 188 | Overflowing Nexus | NP 1e25 | |

- 元の 18 行目（Pelle 用）の報酬を参照していたコードは外した。19 行目は第4章で追加。

### 調整（仕様案からの変更）
- 仕様案の値では約 20 分で全部のスタディが揃い、1 時間ほどで NP が e999 になった（暴走）。Depth の費用を表にして急にし、3・4 段目の TT を 1e45・1e50 にした。
- ID の購入上限の緩和は、それだけで 20 分ほどで暴走したので第4章以降に回した。Tachyon Galaxy の閾値は ×0.98・費用 ×100 では加速が大きく、×0.99・費用 ×1e5 にした。
- Abyss は仕様案の「1 Lv ごとの伸び ×3 → ×2.5」だと、買った後に 1 回の Nexus の NP が 1 時間に約 10 倍ずつ伸びる暴走になった。÷1000 にしても同じだったので、Bond アップグレードの Lv25 から先のコストの伸びを ×10 にした（上の節）。これで Abyss の後も 6〜7 時間に約 10 倍に落ち着く。
- 3 本の道の差を詰めるため、M3 を NP ×3 → ×5、S3 を Bond ×10 → ×300 にした（Lv25 から先は生産 ×x が log10(x) Lv 分にしかならないため大きい値）。

### 進行の目安（ユーザーの遊び方の再現、採用値、Depth Core の購入から）

| Core 購入から | 出来事 |
|---|---|
| 0 分 | 実績 181・182（M1・T1・S1・T2 をすぐ買える） |
| 42 分 | Depth 5（M2） |
| 4.9 時間 | Depth 6（S2）、実績 183 |
| 14.3 時間 | 実績 188（NP 1e25） |
| 17.9 時間 | 実績 187（TT 1e50） |
| 23.0 時間 | Depth 7 |
| 95.4 時間（4.0 日） | Depth 8、3 段目、実績 184（EP の自動獲得） |

| 道 | Depth 9 | Depth 10 | Depth 11・Abyss |
|---|---|---|---|
| T | 5.2 日 | 6.4 日 | 7.2 日 |
| M | 5.0 日 | 6.1 日 | 6.8 日 |
| S | 4.9 日 | 6.2 日 | 7.1 日 |

- T の道の 7 日目: NP 2.9e34、NU 42〜43、Bond アップグレード合計 237、DU「TG の閾値」53 回、Tachyon Galaxy 2,097、Flux Boost 29。
- 常に Dilation に入ったままだと、Eternity も Nexus も起きずに進まない（暴走はしない）。
- 動作確認: 各効果の倍率、ツリーの決まり、Depth の最大、振り直し、プリセット、文字列の読み込み、セーブの読み直し、オフライン 1 時間、EP の自動獲得（ゲームスピード込みで毎秒 1%、自動 Eternity が止まらない）、IP ×2 と DU の上限の先、Bond アップグレードのコスト（Lv25 から ×10）、iPhone の画面。

## 11. 第4章: Nexus Trials

詳細設計書: `docs/design/nexus-trials/design.pdf`（実装版、2027-01-02）

### 解禁
- **Abyss を持っている**とき、NU 画面の下の「Trial Core」を **1e40 NP** で購入（NP は消費）。Challenges タブに「Nexus Trials」サブタブが出る。

### 仕組み
- **Trial**: 制限付きの Nexus の周回。「Start」で Nexus が 1 回起き、次の周回が制限付きになる。同時に 1 つ。
- **達成**: 100% になると Nexus ボタンが「Other trials await... Complete the Trial」に変わり、押すと Nexus して達成（EC のときの Eternity ボタンと同じ）。自動では達成しない。
- 目標に届いたら、すぐ Nexus ボタンで達成できる。以前あった「目標に届いてから進み具合を 2 / 4 / 8 時間溜める」仕組みは、分かりにくいというユーザーの指摘でなくした（2027-01-02）。残り時間・かかる時間は画面に出さない（ユーザーの要望）。
- Trial 中は自動 Nexus が動かない。オフラインの「直近 10 回の Nexus の平均で NP を足す」処理も使わない。
- やめる: Trials タブの「Exit」か画面上部の「Exit Trial」（リセットなし）。
- 1 つの Trial は 3 回まで。達成回数・報酬・Trial Core は Nexus で消えない。

| # | 名前 | 制限 | 解禁（合計回数） | 目標（1 / 2 / 3 回目） | 報酬（c = 達成回数） |
|---|---|---|---|---|---|
| 1 | Lone Dimension | 2〜8 番目の AD の生産 ^0.97 | 0 | 1e37 / 1e46 / 1e55 | AD の倍率 ^(1+0.01c) |
| 2 | Shallow Waters | Deep Studies と Flux の効果がない | 0 | 1e39 / 1e48 / 1e57 | Depth +2 と 3 段目を 2 つ / Depth +4 と 3 段目を 3 つ / Deep Studies の効果 ^1.1 |
| 3 | Forgotten Challenges | EC と IC の報酬がない | 2 | 1e38 / 1e47 / 1e56 | IC 1・3・6・8 の報酬の倍率 ^(1+0.1c) |
| 4 | Narrow Path | TS 121〜143 と 201〜234 の効果がない | 4 | 1e43 / 1e52 / 1e61 | 得られる NP ×10^c |
| 5 | Galaxy Collapse | Tachyon Galaxy と Replicanti Galaxy を 0 個 | 6 | 1e40 / 1e47 / 1e54 | 両方の Galaxy ×(1+0.05c) |
| 6 | Fading Eternity | 得られる EP ^0.7 / ^0.5 / ^0.3（回数ごとに強く） | 8 | 1e41 / 1e34 / 1e24 | 得られる EP ^(1+0.01c) |

- 画面: Nexus Trials タブ（6 つの欄、最高値・今の報酬と次の報酬・目標に届いたか）、Nexus ボタンの 2 つの表示、画面上部の「the Trial "名前" (回数/3)」、統計（Trial completions）、倍率内訳（NP に「Nexus Trials」）。色は赤系 `--color-trial`。

### 実績（19 行目を追加）

| ID | 名前 | 条件 | 報酬 |
|---|---|---|---|
| 191 | Put to the test | Trial を 1 回達成 | |
| 192 | Six of a kind | 6 種類をそれぞれ 1 回以上 | 得られる NP ×10 |
| 193 | Third time lucky | どれか 1 つを 3 回 | |
| 194 | Double depth | 3 段目の Deep Study を 2 つ同時に持つ | |
| 195 | Halfway down | 合計 9 回 | |
| 196 | Trial and triumph | 合計 18 回 | Bond の生産 ×10 |
| 197 | Deeper still | NP 1e50 | |
| 198 | Overpowered | 2 回目以降の達成を、始めてから 5 分以内 | |

### NU の価格の変更（Lv50 から先）
- Lv51 から、1 Lv ごとの価格の伸びを ×10^1.2 から始めて、その桁数を 1 Lv ごとに +5%（Lv64 から先は +10%）大きくする（`src/core/nexus.js`、表は 4 章）。
- 理由: NU は 1 Lv ごとに EP の指数を約 2.5% 上げるので、Lv が上がるほど 1 Lv で増える NP も大きい（Lv50 で約 1.5 桁、Lv80 で約 4.5 桁）。Trial の報酬が重なると NU の Lv が一気に増える暴走になった。
- 試したもの: 指数 ×1.04（Lv53 で何日も止まる）、+5% のまま（Lv64〜78 で 1.5 日に NP 1e66 → 1e111）、+7% のまま（Lv57〜58 で 1 日 1 桁未満）。

### Dilated Time が 0 になる不具合の修正
- Replicanti の NU が Lv78 を超えると DT の獲得と Tachyon Galaxy が 0 になった。グリフ効果「Replicanti 量に応じた DT 倍率」のまとめ方 0.0001^(1−n) が効果 77 個を超えると無限大になり、Decimal × 無限大 = 0 になっていた。比を 1 つずつ掛ける式に直した（`src/core/secret-formula/reality/glyph-effects.js`）。公開中の版にもあるが、Lv78 未満では起きない。

### 調整（仕様案からの変更）
- Lone Dimension: 仕様案の「生産 0」は普段より 31 桁低く重すぎたので ^0.97（約 5 桁）。
- Forgotten Challenges の報酬: 仕様案の「EC の報酬を 5+2c 回分」は NP が 1e61 → 1e92 に跳ねたので、IC の報酬の強化に変えた（ユーザーの判断）。
- Shallow Waters の報酬: 1 回目の Depth +2 だけでは使い道がなかった（ユーザーの指摘）ので、1 段ずつ前に出し、3 回目を Deep Studies の効果 ^1.1 にした（未シミュレーション）。
- Galaxy Collapse の目標: 1e41 / 1e50 / 1e59 → 1e40 / 1e47 / 1e54（NU が Lv75 で止まって 3 回目が届かなかったため、ユーザーの判断）。
- 6 つ目は Fading Boosts から Fading Eternity に（ユーザーの判断）。場所は Challenges タブ（ユーザーの判断）。

### 進行の目安（ユーザーの遊び方の再現、第3章の終わりのセーブから）
Trial は日中（16 時間）に 30 分ごとに見て、届きそうなものに入り、見るたびに買えるものを買う想定。

| 日 | 出来事 |
|---|---|
| 0.56 | Trial Core |
| 2.62 / 3.10 | Lone 1/3（実績 191）/ Shallow 1/3 |
| 9.45 / 9.64 | Lone 2/3 / Shallow 2/3（実績 194） |
| 10.14 / 11.14 | Forgotten 1/3 / Narrow 1/3 |
| 12.01〜12.60 | Lone 3/3（193）、Shallow 3/3、Fading 1/3（195）・2/3、Forgotten 2/3 |
| 13.01〜13.64 | Galaxy 1/3（192）、Narrow 2/3（198）、Forgotten 3/3、Fading 3/3、Galaxy 2/3 |
| 14.01 / 15.01 | Narrow 3/3 / Galaxy 3/3（196、18/18） |

- 1 回の Trial は 30 分〜13.5 時間（ほとんど数時間以内、進み具合の溜まる時間を含む）。Trial Core から全部で約 14.5 日。
- NU（全部）: 0 日 Lv45 → 7.8 日 Lv58 → 11.8 日 Lv64 → 13.8 日 Lv73 → 15 日 Lv75（ここでほぼ止まる。Lv76 は約 1e121 NP、1 回の Nexus は約 1e108）。
- 7.8 日目までは 1 つ前の価格（+7%）で流した分を使ったので、実際はそこまでが少し早い。
- 上の表は進み具合の仕組みがあった版のシミュレーション。目標に届いたらすぐ達成できる今の版では、まだ流し直していない（各 Trial が表の「Trial 中の時間」の分ほど早まる見込み）。
- 動作確認: 上のシミュレーションで開始・進み具合・達成・やめる・夜の間のオフライン・実績・自動 Nexus の停止が動いた。DT の不具合の修正（全 NU Lv79・Lv99）。iPhone 13 の画面（Trials タブ・Nexus ボタン・画面上部）。

## 12. 今後の予定・メモ

- 第4章「Nexus Trials」は実装済み（2027-01-02）。NU は実質 Lv75 で止まる。第5章以降の候補（ユーザーに概要を説明済み、仕様はまだ）: TS の分岐の全購入、ID の購入上限の緩和（費用を重く）、NU の上限の先の新しい要素。
- 第4章以降でやりたいこと（ユーザーの要望、2026-12-28）: Time Studies の「どれか 1 つしか選べない」分岐を、段階的に全部買えるようにする。
  - 最初は Active / Passive / Idle の分岐（121〜123 とその下の 131〜143）を全部買えるようにする。
  - 次に 200 番台（221〜234 の左右の組）も全部買えるようにする。
  - Antimatter / Infinity / Time の分岐（71〜73）は対象外。Nexus Milestone「keepDilationUpgrades」で買い切りの DU が全部購入済みになり、その中の DU「timeStudySplit」で 3 つとも買えるため（ユーザー指摘）。
  - どの章のどこで解禁するか、順番の入れ替えは、その章の仕様を作るときに決める。
  - 本家にも同じ仕組みがある（V の Space Theorem で分岐の制限を超えて買える `requiresST`）。これを Space Theorem なしの形で使う想定。
- ID の購入上限の緩和は第4章以降に回した（第3章のシミュレーションで、これだけで Core 購入から約 20 分で暴走したため）。コードは入っていて、`DEEP_CONFIG.liftIDCap` を true にすると有効になる。第4章で入れるなら、上限の先の費用をもっと重くするか、解禁を後ろにする。
- 第4章の調整では、Bond アップグレードの Lv が増えたときの跳ね返り（第3章の節の「第2章の Bond アップグレードへの変更」）に気をつける。第3章の終わり（Abyss の後）で 1 つ平均 Lv30 ほど。
- 2周目の序盤短縮（開始 IP、TS 保持の前倒しなど）は案のみで保留中。

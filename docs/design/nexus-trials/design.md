# 1. 概要

## 1.1 この資料について
- 第4章「Nexus Trials」の**実装版**の設計書です（2027-01-02）。仕様案（2026-12-30）から、シミュレーションで調整した値に置き換えています。仕様案から変えた点は 10 章にまとめました。
- 6 つの Trial の中身・解禁の順番・重さ（制限と目標を重くして報酬を強くする）・達成のしかた（Nexus ボタンで達成）・長さ（1 週間以上でよい）は、ユーザーと相談して決めました。
- 「章」は開発上の呼び名で、ゲーム内には出しません。

## 1.2 位置づけ
- Deep Studies（第3章）の次に解禁される要素です。
- これまでの要素（Deep Studies・Flux、元のゲームの Time Studies・EC・IC・AD・Galaxy など）を**止めた状態で Nexus を 1 周する「Trial」**を 6 種類作りました。
- 制限が強く、目標が高く、目標に届いてからも数時間続ける必要があります（Lai'tela の Entropy に近い形）。その代わり報酬を強くしています。
- 縛りは本家の Celestial と NG+++ の Quantum Challenge を参考にしました。EC と同じになる縛り（TD 無効＝EC1 など）は使っていません。
- Time Studies の分岐の全購入と ID の購入上限の緩和は、第5章以降に回しました（ユーザーの判断）。

## 1.3 基本の流れ
1. Abyss を持っている状態で、NP 1e40 を払って **Trial Core** を買う（1 回きり、NU タブの Depth Core の下）。
2. Challenges タブに **Nexus Trials** のサブタブが出る。
3. Trial を選んで始めると Nexus が 1 回起き、その周回はその Trial の**制限付き**になる。
4. 周回中に「この周回で得られる NP」が**目標**以上になると、Nexus ボタンが達成のボタンに変わる。
5. 押すと Nexus して達成（EC のときの Eternity ボタンと同じ）。
6. 1 つの Trial は 3 回まで達成できる。回数ごとに目標と必要な時間が上がり、報酬が強くなる。

# 2. 解禁

| 項目 | 値 |
|---|---|
| 表示条件 | Deep Studies 解禁済み（NU タブの Depth Core の下に Trial Core の欄） |
| 購入条件 | Abyss を持っている |
| 費用 | 1e40 NP（NP から差し引く） |

- シミュレーションでは、第3章の終わり（Depth Core の購入から約 7.8 日）から 0.56 日後に買えた。

# 3. Trial の進め方

## 3.1 始める
- Nexus Trials タブで「Start (does a Nexus)」を押す。確認の画面は「Confirmation on start」で消せる。
- 押すと Nexus が 1 回起き（NP は普段どおり入る）、次の周回がその Trial の制限付きになる。同時に入れる Trial は 1 つ。

## 3.2 周回中
- 画面上部の「You are currently in ...」の行に「the Trial "名前" (回数/3)」と出て、「Exit Trial」ボタンが付く。
- **自動 Nexus は動かない**。自動 Eternity などはそのまま動く。Dilation には普段どおり入れる。
- オフライン中の「直近 10 回の Nexus の平均で NP を足す」処理は、Trial 中は使わない（周回をそのまま計算する）。

## 3.3 達成（目標に届いたらすぐ）
- 得られる NP が目標以上になった時点で、Nexus ボタンで達成できる。
- 以前は、目標に届いてから「進み具合」が実時間で溜まる（目標ちょうどで 2 / 4 / 8 時間）仕組みだった。目標に届いてもクリアにならないのが分かりにくいというユーザーの指摘で、なくした（2027-01-02、ユーザーの判断）。
- 残り時間や、かかる時間は画面に出さない（ユーザーの要望）。

## 3.4 Nexus ボタン

| 状態 | Nexus ボタンの文 |
|---|---|
| 目標に届いていない | Reach 1e55 Nexus Points to complete the Trial "名前"（と得られる NP） |
| 目標に届いた | Other trials await... / Complete the Trial "名前" / Nexus Points gained |

- 押すと Nexus して達成回数 +1、通知が出て Trial は終わる。自動では達成しない。
- Trials タブの欄には「Not at the goal yet」か「Goal reached: complete it with the Nexus button」と出る。

## 3.5 やめる
- Trials タブの「Exit (no reset)」か、画面上部の「Exit Trial」。リセットはせず、制限が外れる。

![Trial 中の Nexus Trials タブ（iPhone 13、シミュレーションのセーブ。進み具合のあった版の画面）](trial_running.png)

# 4. Trial

## 4.1 一覧

| # | 名前 | 制限 | 解禁（合計回数） | 目標（1 / 2 / 3 回目） |
|---|---|---|---|---|
| 1 | Lone Dimension | 2〜8 番目の AD の生産を ^0.97 | 0 | 1e37 / 1e46 / 1e55 |
| 2 | Shallow Waters | Deep Studies と Flux の効果がない | 0 | 1e39 / 1e48 / 1e57 |
| 3 | Forgotten Challenges | EC と IC の報酬がない | 2 | 1e38 / 1e47 / 1e56 |
| 4 | Narrow Path | TS 121〜143 と 201〜234 の効果がない | 4 | 1e43 / 1e52 / 1e61 |
| 5 | Galaxy Collapse | Tachyon Galaxy と Replicanti Galaxy を 0 個として扱う | 6 | 1e40 / 1e47 / 1e54 |
| 6 | Fading Eternity | 得られる EP を ^0.7 / ^0.5 / ^0.3（回数ごとに強くなる） | 8 | 1e41 / 1e34 / 1e24 |

- 目標は「その周回で得られる NP」。Fading Eternity は制限が強くなるほど目標を下げる（EP^p では周回の伸びが p 倍になるため）。
- 持っているスタディ・Depth・Flux・達成の記録などは制限中もそのまま（効果だけが止まる）。

## 4.2 報酬（達成回数 c = 0〜3）

| # | Trial | 報酬 | c=1 / 2 / 3 |
|---|---|---|---|
| 1 | Lone Dimension | AD の倍率 ^(1+0.01c) | ^1.01 / ^1.02 / ^1.03 |
| 2 | Shallow Waters | Depth と 3 段目、Deep Studies の効果 | Depth +2 と 3 段目を 2 つ / Depth +4 と 3 段目を 3 つ / 前の報酬と Deep Studies の効果 ^1.1 |
| 3 | Forgotten Challenges | IC 1・3・6・8 の報酬の倍率 ^(1+0.1c) | ^1.1 / ^1.2 / ^1.3 |
| 4 | Narrow Path | 得られる NP ×10^c | ×10 / ×100 / ×1000 |
| 5 | Galaxy Collapse | Tachyon Galaxy と Replicanti Galaxy ×(1+0.05c) | ×1.05 / ×1.10 / ×1.15 |
| 6 | Fading Eternity | 得られる EP ^(1+0.01c) | ^1.01 / ^1.02 / ^1.03 |

- 報酬は達成した時点から効き、Nexus で消えない。
- Shallow Waters の報酬は、以前は 1 回目が Depth +2 だけで、3 段目を 2 つ持てるのは 2 回目からだった。Depth 11 で全部持っている状態では、1 回目の +2 の使い道がなかった（ユーザーの指摘、2027-01-02）。そのため報酬を 1 段ずつ前に出し、3 回目は Deep Studies の効果 ^1.1（倍率・割る数のどちらも）にした。この変更はまだシミュレーションしていない。
- 倍率の内訳（NP）に「Nexus Trials」として出る。

![全部達成した後の Nexus Trials タブ（iPhone 13、シミュレーションの最後のセーブ）](trial_done.png)

# 5. 実績（19 行目を新しく追加）

| ID | 名前 | 条件 | 報酬 |
|---|---|---|---|
| 191 | Put to the test | Trial を 1 回達成 | |
| 192 | Six of a kind | 6 種類をそれぞれ 1 回以上達成 | 得られる NP ×10 |
| 193 | Third time lucky | どれか 1 つを 3 回達成 | |
| 194 | Double depth | 3 段目の Deep Study を 2 つ同時に持つ | |
| 195 | Halfway down | 達成回数の合計 9 | |
| 196 | Trial and triumph | 達成回数の合計 18 | Bond の生産 ×10 |
| 197 | Deeper still | NP 1e50 | |
| 198 | Overpowered | 2 回目以降の達成を、Trial を始めてから 5 分以内にする | |

# 6. ほかの画面
- **NU タブ**: Depth Core の下に Trial Core の欄。NU の価格の説明文に、Lv50 から先の伸び方（8 章）を書いた。
- **統計タブ**: 「Nexus Trials」の欄に「Trial completions: 7 / 18」。
- **色**: Trial は赤系（`--color-trial`）。

# 7. セーブデータ
`player.nexus.trials`（Nexus で消えない）。古いセーブには初期値を足す。

| キー | 初期値 | 内容 |
|---|---|---|
| unlocked | false | Trial Core を買ったか |
| current | 0 | 入っている Trial（0 は入っていない） |
| completions | [0,0,0,0,0,0] | Trial ごとの達成回数 |
| best | [0,…]（Decimal） | Trial ごとの、得られる NP の最高値 |
| confirm | true | 始めるときの確認 |

- 調整用の値は `src/core/nexus-trials.js` の `TRIAL_CONFIG` と `TRIAL_CONFIGS` にまとめた。

# 8. NU の価格の変更（Lv50 から先）
Trial の報酬で NP の伸びが速くなり、NU の Lv が一気に増える暴走が起きたため、Lv50 から先の価格の伸びを変えました（`src/core/nexus.js`）。

- Lv50 までは今までどおり。Lv51 からは、1 Lv ごとに価格 ×10^1.2 から始めて、その「何桁増えるか」を 1 Lv ごとに **+5%**（Lv64 から先は **+10%**）ずつ大きくする。

| Lv | 51 | 55 | 60 | 64 | 65 | 70 | 75 | 80 | 85 |
|---|---|---|---|---|---|---|---|---|---|
| 価格（NP） | 1e46 | 1e51 | 1e60 | 1e68 | 1e71 | 1e88 | 1e114 | 1e158 | 1e228 |
| 1 Lv で増える桁 | 1.2 | 1.5 | 1.9 | 2.3 | 2.5 | 4.0 | 6.4 | 10.4 | 16.8 |

- 理由: NU は 1 Lv ごとに EP の指数を約 2.5% 上げるので、Lv が上がるほど 1 Lv で増える NP も大きくなる（Lv50 で約 1.5 桁、Lv65 で 2.5 桁、Lv80 で 4.5 桁）。価格の伸びが一定だといずれ追いつかれて暴走する。
- 試したもの（シミュレーション）:
  - 指数を 1 Lv ごとに ×1.04: Lv51 でいきなり ×60 になり、Lv53 で何日も止まった。
  - +5% のまま: Lv64〜78 で 1 Lv の伸びが価格に追いつき、NP が 1.5 日で 1e66 → 1e111 になった。
  - +7% のまま: Lv57〜58 で 1 日 1 桁未満しか伸びなくなった。
  - 採用: Lv64 まで +5%、その先 +10%。

# 9. Dilated Time が 0 になる不具合の修正
- Replicanti の NU が Lv78 を超えると、DT の獲得が 0 になり、Tachyon Galaxy も 0 になった（シミュレーションで発見）。
- 原因: グリフ効果「Replicanti 量に応じた DT 倍率」のまとめ方（元のゲームの式 0.0001^(1−n)）が、効果が 77 個を超えると無限大になり、Decimal × 無限大 = 0 になっていた。
- 直し方: 比を 1 つずつ掛け合わせる式に変えた（`src/core/secret-formula/reality/glyph-effects.js`）。全 NU Lv79・Lv99 で DT の獲得が有限の値になることを確かめた。
- 元の MOD（公開中）にもある不具合だが、Replicanti の NU が Lv78 以上でないと起きない。

# 10. 仕様案から変えたこと

| 項目 | 仕様案 | 実装 | 理由 |
|---|---|---|---|
| Lone Dimension の制限 | 2〜8 番目の AD の生産 0 | 生産 ^0.97 | 0 は普段より 31 桁低く重すぎた（^0.97 で約 5 桁） |
| Forgotten Challenges の報酬 | EC の報酬を 5+2c 回分として計算 | IC 1・3・6・8 の報酬の倍率 ^(1+0.1c) | シミュレーションで NP が 1e61 → 1e92 に一気に跳ねた（ユーザーの判断で IC の報酬の強化に変更） |
| Forgotten Challenges の目標 | 1e39 / 1e48 / 1e57 | 1e38 / 1e47 / 1e56 | 制限の重さに合わせた |
| Galaxy Collapse の目標 | 1e41 / 1e50 / 1e59 | 1e40 / 1e47 / 1e54 | NU が Lv75 で止まり、3 回目が届かなかった（ユーザーの判断で目標を下げた） |
| 6 つ目の Trial | Fading Boosts（Dimension Boost を 70 / 50 / 30%） | Fading Eternity（EP ^0.7 / 0.5 / 0.3） | ユーザーの判断 |
| 場所 | Nexus タブのサブタブ | Challenges タブのサブタブ | チャレンジ扱いのため（ユーザーの判断） |
| NU の価格 | 変更なし | Lv50 から先を急に（8 章） | 報酬で NU が一気に増える暴走を止めるため（ユーザーの判断） |

# 11. シミュレーションの結果

## 11.1 やり方
- **注意**: このシミュレーションは、目標に届いてから進み具合を溜める仕組み（2 / 4 / 8 時間）があった版で流したもの。目標に届いたらすぐ達成できる今の版では、まだ流し直していない。各 Trial は、下の表の日付から「Trial 中の時間」の分ほど早く達成できる見込み（目標に届いた日付はほぼ変わらない）。
- 第3章の終わりのセーブ（Depth Core の購入から約 7.8 日、NP 3.3e38、NU 全部 Lv45）から流した。
- 普段の遊び方（放置、DU「TP ×3」を買ったら Dilation に入って TP が増えたら抜ける、NP が頭打ちで Nexus して買える NU を買う、自動 Eternity は前回の 1e1000 倍）。
- Trial: 日中（16 時間）は 30 分ごとに画面を見る。届きそうな Trial に入り、見るたびに買えるものを買い、100% なら達成ボタンを押す。届かなければやめる。夜は入らない（夜の間に 100% になったら朝に押す）。
- 7.8 日目までは、1 つ前の調整（Lv50 から先 +7%）のままの流れを使った。採用した価格（Lv64 まで +5%）はこれより安いので、実際は 7.8 日目までがこれより少し早い（+5% で流したときは Lone Dimension の 2 回目が 7.4 日目、今回は 9.5 日目）。
- 7.8 日目から先は採用した価格で、Galaxy Collapse の目標の変更は 14 日目のセーブから流し直した。

## 11.2 進み方（シミュレーション開始からの日数）

| 日 | 出来事 | Trial 中の時間 |
|---|---|---|
| 0.56 | Trial Core を購入 | |
| 2.62 | Lone Dimension 1/3、実績 191 | 120 分 |
| 3.10 | Shallow Waters 1/3 | 120 分 |
| 3.76 | 実績 197（NP 1e50） | |
| 9.45 | Lone Dimension 2/3 | 270 分 |
| 9.64 | Shallow Waters 2/3、実績 194 | 240 分 |
| 10.14 | Forgotten Challenges 1/3 | 90 分 |
| 11.14 | Narrow Path 1/3 | 120 分 |
| 12.01 | Lone Dimension 3/3、実績 193 | 810 分 |
| 12.22 | Shallow Waters 3/3 | 270 分 |
| 12.26 | Fading Eternity 1/3、実績 195 | 30 分 |
| 12.47 | Fading Eternity 2/3 | 210 分 |
| 12.60 | Forgotten Challenges 2/3 | 150 分 |
| 13.01 | Galaxy Collapse 1/3、実績 192 | 570 分 |
| 13.08 | Narrow Path 2/3、実績 198 | 60 分 |
| 13.31 | Forgotten Challenges 3/3 | 300 分 |
| 13.45 | Fading Eternity 3/3 | 180 分 |
| 13.64 | Galaxy Collapse 2/3 | 180 分 |
| 14.01 | Narrow Path 3/3 | 510 分 |
| 15.01 | Galaxy Collapse 3/3、実績 196（18/18） | 570 分 |

- 全 18 回を、Trial Core の購入から約 14.5 日で達成。実績 191〜198 もすべて解禁。
- 1 回の Trial の長さは 30 分〜13.5 時間（ほとんどは数時間以内、進み具合の溜まる時間を含む）。

## 11.3 NP と NU

| 日 | 0 | 1 | 2 | 4 | 6 | 7.8 | 9.8 | 10.8 | 11.8 | 12.8 | 13.8 | 15.0 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| NP | 3.3e38 | 4.6e41 | 1e43 | 4.3e50 | 3.9e53 | 1.4e54 | 9.4e56 | 5.7e62 | 5.4e66 | 1.1e78 | 9.6e100 | 6.1e108 |
| NU（全部） | 45 | 48 | 51 | 55 | 57 | 58 | 59 | 62 | 64 | 68 | 73 | 75 |

- 暴走も止まりもなし。11〜14 日目（Lv62〜73）は報酬が重なって伸びが速くなるが、Lv73 から先は価格が追いつき、Lv75 でほぼ止まる（Lv76 は約 1e121 NP、1 回の Nexus は約 1e108）。
- 第4章の終わりの NU は実質 Lv75 が上限。この先は第5章で扱う。

## 11.4 確かめたこと
- 上のシミュレーション（ゲームを実際に動かして、ユーザーの遊び方を再現）で、6 つの Trial の開始・進み具合・達成・やめる・夜の間のオフライン、実績 191〜198、自動 Nexus が止まることが動いた。
- DT の不具合の修正（9 章）。
- iPhone 13 の画面で、Nexus Trials タブ・Nexus ボタン・画面上部の表示（3 章・4 章の画像）。

# 12. 関係するファイル

| ファイル | 内容 |
|---|---|
| src/core/nexus-trials.js（新規） | 調整値、開始・達成・やめる、制限と報酬 |
| src/core/player.js | セーブデータ |
| src/core/nexus.js | Trial 中の Nexus ボタン、NU の価格（8 章） |
| src/core/autobuyers/nexus-autobuyer.js | Trial 中は自動 Nexus を止める |
| src/game.js | tick で Trial ごとの最高値を記録する |
| src/core/dimensions/antimatter-dimension.js | Lone Dimension |
| src/core/deep-studies.js、src/core/flux.js | Shallow Waters |
| src/core/eternity-challenge.js、src/core/infinity-challenges.js、secret-formula/challenges/infinity-challenges.js、src/core/tickspeed.js、src/core/dimboost.js | Forgotten Challenges |
| src/core/time-studies/normal-time-study.js | Narrow Path |
| src/core/galaxy.js、src/core/replicanti.js | Galaxy Collapse |
| src/core/secret-formula/reality/glyph-effects.js | DT の不具合の修正 |
| src/core/secret-formula/achievements/normal-achievements.js、NormalAchievement.vue | 実績 191〜198 |
| src/core/secret-formula/tabs.js、src/components/tabs/nexus-trials/NexusTrialsTab.vue（新規） | Nexus Trials タブ |
| src/components/ui-modes/prestige-header/RealityButton.vue、HeaderChallengeDisplay.vue | Nexus ボタン、画面上部 |
| src/components/tabs/nexus/NexusUpgradesTab.vue | Trial Core の欄、NU の価格の説明 |
| src/components/tabs/statistics/StatisticsTab.vue | 統計 |

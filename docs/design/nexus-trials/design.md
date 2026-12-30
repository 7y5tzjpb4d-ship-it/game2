# 1. 概要

## 1.1 この資料について
- 第4章「Nexus Trials」の**仕様案**です。まだ実装していません。
- 数値はすべて仮の値です。実装するときに、第2・3章と同じくユーザーの遊び方を再現したシミュレーションで 1 週間分流して調整します。調整した結果は、実装後の版の設計書に反映します。
- 「章」は開発上の呼び名で、ゲーム内には出しません。
- 6 つの Trial の中身、解禁の順番、目標の考え方は、ユーザーと相談して決めた（2026-12-30）。最後の「12. 決めてほしいこと」に、残りの決めてほしい点をまとめています。

## 1.2 位置づけ
- Deep Studies（第3章）の次に解禁される要素です。
- これまでの要素（第3章の Deep Studies のほか、元のゲームの Time Studies・EC・AD・Tachyon Galaxy・Dimension Boost）は、どれも「持っているほど強い」ものでした。第4章では、そのどれかを**止めた状態で Nexus を 1 周する「Trial（試練）」**を 6 種類作ります。達成すると、止めた要素に関係する報酬がもらえます。
- 縛りは、本家の Celestial（Ra の Dimension Boost の制限、Lai'tela の「達成するたびに難しくなる」）と NG+++ の Quantum Challenge（QC1 の Dimension の停止、QC2 の Galaxy 無効）を参考にした。EC と同じになる縛り（TD 無効＝EC1、AD 5〜8＝EC3、ID 無効＝EC2）は使わない。
- 達成回数の合計で、ユーザーの要望だった **Time Studies の分岐の全購入**（Active / Passive / Idle、そのあと 200 番台）と **ID の購入上限の緩和**が順に解禁されます。
- 目標の長さは、Trial Core の購入から約 1 週間で、全部の Trial を 3 回ずつ（合計 18 回）達成することです。

## 1.3 前提にした状態（第3章の終わり、Depth Core の購入から約 7.8 日）
第3章の最終シミュレーション（T の道、Abyss の約 15 時間後）のセーブです。

| 項目 | 値 |
|---|---|
| NP | 2.8e38（1 回の Nexus で 7.6e36、193 秒） |
| NU | 全部 Lv45 |
| Bond Upgrade 合計 | 273 Lv（1 つ平均 30） |
| Deep Studies | Depth 11、全部（T の道）＋ Abyss |
| TT | 1.1e77 |
| EP | e46194 |
| TP / DT | e67.3 / e165.9 |
| Tachyon Galaxy | 2,276（DU「TG の閾値」55 回） |
| ID の購入数 | ID1〜3 が上限の 2,000,000、ID4〜8 は 65 万〜197 万 |
| IP ×2 | 394 万回 |
| EC | 全部 5 回 |
| Time Studies | 123・133・143（Idle）、200 番台は右側（222・224・226・228・232・234） |
| ゲーム速度 | ×3.0 |

## 1.4 基本の流れ
1. Abyss を持っている状態で、NP 1e40 を払って **Trial Core** を買う（1 回きり）。
2. Nexus タブに **Trials** のサブタブが出る。
3. Trial を選んで始めると Nexus が 1 回起き、その周回はその Trial の**制限付き**になる。
4. 周回中に「この周回で得られる NP」が**目標**に届くと達成。制限はその場で外れ、周回はそのまま普通に続く（リセットなし）。
5. 1 つの Trial は 3 回まで達成できる。回数ごとに目標が上がり、報酬が強くなる。
6. 6 種類の達成回数の**合計**（最大 18）で、TS の分岐の全購入などが解禁される。

## 1.5 用語

| 用語 | 意味 |
|---|---|
| Trial Core | 解禁のための 1 回きりの購入。NU タブの Depth Core の下に表示 |
| Trial | 制限付きの Nexus の周回。全 6 種 |
| 達成回数 | Trial ごとに 0〜3。合計は 0〜18 |
| 目標 | 周回中の「Nexus で得られる NP」がこの値以上になると達成 |

## 1.6 制限の重さ（試算）
1.3 のセーブから、制限を付けて Nexus を 1 周したときの数字です。ゲーム内で効果を止めて実際に動かして測りました（自動 Nexus なし、30 分）。周回の中では、得られる NP は 3 分で 30 分のときの約 7 割に届き、その後はほぼ頭打ちになります。

**採用したもの**

| 止めたもの | EP（30 分） | 得られる NP（30 分） | 普段との差 |
|---|---|---|---|
| なし（普段） | e46531 | 1.2e37 | — |
| Deep Studies の効果 | e46525 | 1.3e36 | 1 桁 |
| TS 121〜143 の効果 | e43703 | 8.8e34 | 2 桁 |
| EC の報酬 | e40038 | 1.6e32 | 5 桁 |
| AD は 1 つ目だけ（2〜8 は 0） | e39226 | 3.9e31 | 5.5 桁 |
| Tachyon Galaxy | e32200 | 2.1e26 | 11 桁 |
| Dimension Boost を 90% / 70% / 50% で頭打ち | e40284 / e32559 / e19967 | 2.4e32 / 3.9e26 / 1.4e17 | 4.7 / 10.5 / 20 桁 |

**検討して外したもの**

| 止めたもの | 得られる NP（30 分） | 外した理由 |
|---|---|---|
| Bond Upgrade の効果 | 1.2e34（3 桁） | 効き方のイメージが湧きにくい（ユーザーの判断） |
| Bond と Flux の効果 | 2.7e29（7.6 桁） | 同上。EC の報酬なしを採用 |
| Flux の効果 | 6.8e31（5 桁） | 6 つに入らなかった |
| Replicanti / Replicanti Galaxy | 5.0e35 / 3.5e30 | Galaxy 系が 2 つになる |
| TS 200 番台 | 1.5e28（9 桁） | 6 つに入らなかった |
| DU の繰り返し購入 3 つ | 6.5e25（11 桁） | 6 つに入らなかった |
| TD から得るチックスピード | 2.2e19（18 桁） | EC1（TD 無効）とほぼ同じ |
| NU のレベル半分 / 全部 | 2.1e17 / 1.9e13 | 重すぎる |
| Eternity Upgrade | 1.8e36（0.8 桁） | 軽すぎる |
| Antimatter Galaxy を 0 / 半分、Dimension Boost を 0、TS 全部、常に Dilation | 0 | NP が出ない |
| ID、TD 5〜8、Sacrifice、買ったチックスピード、IP ×2、10 個買いのボーナス | 普段とほぼ同じ | 今は効いていない |
| AD を 4〜8 / 3〜8 だけ止める | 4.0e31（2〜8 と同じ） | 段階を付けても差が出ない |

- Deep Studies の効果はほとんど NP の倍率なので、EP では差が出ない。そのため目標は EP ではなく**得られる NP**で決める。
- 第3章の終わりの普段の 1 回の Nexus の NP は、**1 日に約 3 桁**伸びている（180 時間 7.4e35 → 188 時間 7.1e36）。制限付きの周回も同じ速さで伸びると仮定して目標を置いた（未確認。実装後のシミュレーションで確かめる一番大事な点）。

# 2. 解禁

| 項目 | 値 | 備考 |
|---|---|---|
| 表示条件 | Deep Studies 解禁済み | NU タブの Depth Core の下に「Trial Core」欄が出る |
| 購入条件 | Abyss を持っている | 実績 186 と同じ条件 |
| 費用 | 1e40 NP | NP から差し引く |

- 時期の目安は、Abyss の 1 日ほど後（Depth Core の購入から約 8 日）。
- 購入画面は Aspect Core・Depth Core と同じ形（条件の進み具合のバー 2 本）にする。
- 購入後は欄が「Nexus Trials unlocked: they are in the Trials tab of the Nexus tab.」の 1 行になる。

# 3. Trial の進め方

## 3.1 始める
- Trials タブで Trial の「Start」を押す。確認の画面を出す（オプションで省略できる）。
- 押すと Nexus が 1 回起きる（得られる NP は普段どおり入る）。そのあとの周回が、その Trial の制限付きになる。
- 同時に入れる Trial は 1 つ。3 回達成した Trial は始められない。
- 目標に届く力がついていれば、得られる NP は 3 分ほどで目標近くまで上がるので、数分で達成できる。届かないときも数分で分かるので、やめればよい（3.4）。

## 3.2 周回中
- 制限が掛かる（4.2）。画面上部の「You are currently in ...」の行に Trial の名前と目標を出す。
- **自動 Nexus は動かない**（目標の前に Nexus して Trial が終わるのを防ぐ）。自動 Eternity・自動 Dilation の購入などはそのまま動く。
- Dilation には普段どおり入れる。

## 3.3 達成
- 「この周回で得られる NP」（Nexus ボタンに出る値）が、今の達成回数に対応する目標以上になった時点で達成。
- 達成回数 +1、通知を出し、**Trial はその場で終わる**。制限が外れるだけで、リセットはしない。周回はそのまま普通に続き、自動 Nexus も動き出す。
- 寝ている間・オフライン中でも、tick の計算の中で判定するので達成できる。

## 3.4 やめる
- 「Exit」ボタンで Trial をやめる。リセットはしない（制限が外れるだけ）。達成回数は増えない。
- 始めるときに必ず Nexus が起きるので、やめて入り直しても制限なしで貯めた分は持ち込めない。

## 3.5 オフライン
- 以前に作った「オフライン中は直近 10 回の Nexus の平均の速さで NP を足す」処理は、普段の周回の速さを使うので、**Trial 中は使わない**。Trial 中のオフラインは、ほかの要素と同じく tick で計算する。
- Trial が達成されると、その後は自動 Nexus が動くので、平均の速さで足す処理に戻る。

# 4. Trial

## 4.1 一覧

| # | 名前 | 制限 | 解禁 | 目標（1 / 2 / 3 回目、得られる NP） |
|---|---|---|---|---|
| 1 | Shallow Waters | Deep Studies の効果がすべて無効 | 最初から | 1e39 / 1e45 / 1e51 |
| 2 | Narrow Path | Time Study 121〜143（Active / Passive / Idle）の効果がすべて無効 | 最初から | 1e39 / 1e45 / 1e51 |
| 3 | Forgotten Challenges | Eternity Challenge の報酬がすべて無効 | 合計 2 回 | 1e38 / 1e44 / 1e50 |
| 4 | Lone Dimension | 1 つ目以外の AD は生産しない | 合計 4 回 | 1e40 / 1e46 / 1e52 |
| 5 | Galaxy Collapse | Tachyon Galaxy が 0 個として扱われる | 合計 6 回 | 1e38 / 1e44 / 1e50 |
| 6 | Fading Boosts | Dimension Boost の回数を 90% / 70% / 50% として数える（回数ごとに強くなる） | 合計 8 回 | 1e41（3 回とも同じ） |

- 番号順は軽い順。軽いものから合計 2・4・6・8 回で 1 つずつ解禁する。
- 1〜5 は縛りが同じで、目標が回数ごとに 100 万倍（約 2 日分）上がる。6 は目標が同じで、縛りが強くなる（Lai'tela の形）。
- 解禁の日（0 日目）の値は、1.6 の値を 1 日分（約 3 桁）伸ばした推定。

| # | 0 日目の値（推定） | 届く目安（1 / 2 / 3 回目） |
|---|---|---|
| 1 | 1.3e39 | 0 / 2 / 4 日目 |
| 2 | 8.8e37 | 0.4 / 2.4 / 4.4 日目 |
| 3 | 1.6e35 | 1 / 3 / 5 日目 |
| 4 | 3.9e34 | 2 / 4 / 6 日目 |
| 5 | 2.1e29 | 3 / 5 / 7 日目 |
| 6 | 90%: 2.4e35、70%: 3.9e29、50%: 1.4e20 | 3 / 4 / 7 日目 |

## 4.2 制限の詳細
- **Shallow Waters**：Deep Studies の効果（M1〜Abyss）をすべて「持っていない」扱いにする。持っているスタディ・Depth・TT はそのまま。
- **Narrow Path**：Time Study 121〜143 を、持っていても効果がないものとして扱う。TT は戻らない。持っているかどうかの判定（下の段のスタディを買う条件など）は変えない。
- **Forgotten Challenges**：12 個の EC の報酬を、達成回数 0 の値で計算する。達成回数そのものは残る。
- **Lone Dimension**：2〜8 番目の AD の生産を 0 にする（購入はできる）。QC1（3〜8 番目）より 1 つ厳しい。EC3（5〜8 番目）とは別。
- **Galaxy Collapse**：Tachyon Galaxy を 0 個として計算する。DU の購入や TG の閾値はそのまま。QC2 の Galaxy 無効を Tachyon Galaxy にしたもの（Antimatter Galaxy を止めると NP が出ないため）。
- **Fading Boosts**：Dimension Boost の効果を、回数 × 0.9（2 回目は × 0.7、3 回目は × 0.5）で計算する。Boost の購入はできる。Ra の「Boost は 4 回だけ」をゆるめた形。

## 4.3 報酬（達成回数 c = 0〜3 で決まる）

| # | Trial | 報酬 | c=1 / 2 / 3 |
|---|---|---|---|
| 1 | Shallow Waters | Depth を増やし、最後に 3 段目を 2 つ持てる | Depth +1 / Depth +2 / 3 段目を 2 つまで |
| 2 | Narrow Path | TT の生成 ×10^c | ×10 / ×100 / ×1000 |
| 3 | Forgotten Challenges | EC の報酬を、達成回数が 5+c 回あるものとして計算する | 6 回 / 7 回 / 8 回分 |
| 4 | Lone Dimension | AD の倍率 ^(1+0.005c) | ^1.005 / ^1.01 / ^1.015 |
| 5 | Galaxy Collapse | Tachyon Galaxy の数 ×(1+0.02c) | ×1.02 / ×1.04 / ×1.06 |
| 6 | Fading Boosts | Dimension Boost の回数 ×(1+0.01c) として計算 | ×1.01 / ×1.02 / ×1.03 |

- **Shallow Waters**：3 段目を 2 つ持つには Depth が 2 多く要る（11 → 13）ので、先に Depth +2 が付く。2 つ目の 3 段目の Depth と TT は普段どおり払う。
- **Forgotten Challenges**：EC の報酬の式に 5 より大きい回数を入れたときに、おかしな値にならないか（上限や段階の決め打ちがないか）を、実装のときに 12 個すべて確かめる。おかしくなる EC は、その EC だけ別の報酬にする。
- **Lone Dimension・Galaxy Collapse・Fading Boosts**：1.6 のとおり、元の要素の効き方がとても大きいので、報酬は小さめにした。暴走しないかを一番気をつけて見る。
- 報酬はどれも、達成した時点から効く（Nexus を待たない）。

# 5. 達成回数の合計で解禁されるもの

| 合計 | 解禁 |
|---|---|
| 3 | Time Studies の Active / Passive / Idle（121〜123、131〜133、141〜143）を全部買える |
| 9 | 200 番台の 221〜228 の左右の組を全部買える |
| 15 | 200 番台の 231〜234 の左右の組を全部買える |
| 18 | ID の購入上限の緩和（第3章で入れて止めてある `liftIDCap`） |

## 5.1 Time Studies の分岐
- 元のゲームでは、同時に買えない組のスタディは、別の通貨（Space Theorem）を払えば一緒に買える仕組み（`requiresST`）になっている。この MOD では、解禁されたら**その組は Space Theorem なしで、TT だけで買える**ようにする。
- 対象は 121〜143（3 つから 1 つの組が 3 段）と、221〜234（左右 2 つから 1 つの組が 6 組）。
- Antimatter / Infinity / Time の分岐（71〜73）は対象外（DU「timeStudySplit」ですでに全部買えるため）。Triad Studies（301〜304）も対象外。
- プリセット・文字列の読み込み・オートメーションの購入も、同じ判定を使う（`TimeStudyTree` の中の Space Theorem の計算で、解禁済みの組は 0 として扱う）。
- 一緒に買ったときの効果は、元のスタディの効果をそのまま足す（121 と 123 を両方持てば、両方の EP 倍率が掛かる）。

## 5.2 ID の購入上限の緩和
- 第3章で作って止めてある設定（上限 2,000,000 回を超えて買えるが、超えた分は 1 回ごとに費用が大きく伸びる）をそのまま使う。
- 第3章のシミュレーションでは、これだけで Core 購入から約 20 分で暴走した。第4章の最後なら全体が伸びているので影響は相対的に小さいはずだが、暴走する場合は超えた分の費用をもっと重くするか、第5章に回す（11. 決めてほしいこと）。

# 6. Nexus での扱い
- 達成回数、Trial Core、報酬は Nexus で消えない（永続）。
- Trial 中に（ボタンで）Nexus すると、Trial は達成なしで終わる。
- Deep Studies の振り直しで、Shallow Waters の報酬の「3 段目を 2 つ」も普段どおり外れる（持てる数の上限が 2 になるだけ）。

# 7. 実績（19 行目、新しく追加）

| ID | 名前（仮） | 条件 | 報酬 |
|---|---|---|---|
| 191 | Put to the test | Trial を初めて達成 | |
| 192 | Six of a kind | 6 種類の Trial をそれぞれ 1 回以上達成 | 得られる NP ×10 |
| 193 | Third time lucky | どれか 1 つの Trial を 3 回達成 | |
| 194 | Undecided | 121・122・123 を同時に持つ | |
| 195 | Halfway down | 達成回数の合計 9 | |
| 196 | Trial and triumph | 達成回数の合計 18 | Bond の生産 ×10 |
| 197 | Deeper still | NP を 1e45 持つ | |
| 198 | Speedrunner's trial | Trial を始めてから実時間 30 分以内に達成（1 回目以外） | |

- 今の実績は 18 行目まで（16〜18 行目が第1〜3章）。19 行目は元のゲームにないので、行を 1 つ増やす。画像はないので、14〜18 行目と同じく名前の文字を表示する。
- 元のゲームには「最後の行の文字を崩して出す」処理がある（Pelle 用）。19 行目が最後の行になるので、この MOD では崩さないようにする。

# 8. 画面

## 8.1 Trials タブ
- Nexus タブの新しいサブタブ「Trials」（Aspects の右、Trial Core を買うと出る）。
- 上から順に:
  - 達成回数の合計（例: 7 / 18）と、5 の解禁の一覧（済みのものに印、次の 1 つは条件を強調）。
  - 6 つの Trial の欄（スマホでは縦 1 列、広い画面では 2〜3 列）。それぞれに名前、制限、達成回数（○○●）、次の目標、**この Trial で得られた NP の最高値**、今の報酬と次の報酬、「Start」または「Exit」ボタン。まだ解禁されていない Trial は、解禁の条件（合計 ○ 回）だけを出す。
  - 最高値は、目標までどれくらいかを見て「届きそうなときだけ入る」ためのもの。
  - Trial 中の欄は枠の色を変え、目標までの進み具合のバー（得られる NP の桁で測る）を出す。
- 3 回達成した Trial は「Completed」と出し、ボタンを出さない。

## 8.2 ほかの画面
- **画面上部**：Trial 中は「You are in the Trial "Lone Dimension" (goal: 1e40 NP)」のように出す。
- **Nexus ボタン**：Trial 中は「Exit the Trial and Nexus」と出す。
- **NU タブ**：Depth Core の下に Trial Core の欄。
- **統計タブ**：Nexus の欄に「Trial completions: 7 / 18」。
- **倍率の内訳タブ**：Trial の報酬を「Nexus Trials」として出す（Bond の生産、NU のコスト以外の倍率）。
- **Time Studies タブ**：分岐が解禁されたら、ツリーの上に 1 行「Active, Passive and Idle studies can all be bought (Nexus Trials).」のように出す。

## 8.3 色
- 第3章の Deep Studies（青紫）と分けて、Trial は赤系（`--color-trial: #e05a5a` など）にする。

# 9. セーブデータ（予定）
`player.nexus.trials` を追加する。

| キー | 型・初期値 | 内容 |
|---|---|---|
| unlocked | false | Trial Core を買ったか |
| current | 0 | 入っている Trial の番号（0 は入っていない） |
| completions | [0,0,0,0,0,0] | Trial ごとの達成回数 |
| best | [0,0,0,0,0,0]（Decimal） | Trial ごとの、得られる NP の最高値 |
| startRealTime | 0 | 今の Trial を始めたときの実時間（実績 198 用） |
| confirm | true | 始めるときの確認を出すか |

- 古いセーブを読み込んだときは、上の初期値を足す（第2・3章と同じ）。

# 10. 調整用の値（予定）
`src/core/nexus-trials.js` の `TRIAL_CONFIG` にまとめる。

| キー | 仮の値 | 内容 |
|---|---|---|
| coreCost | 1e40 | Trial Core の費用（NP） |
| goals | 4.1 の表 | Trial ごと・回数ごとの目標（得られる NP） |
| maxCompletions | 3 | 1 つの Trial の達成回数の上限 |
| unlockAt | 0 / 0 / 2 / 4 / 6 / 8 | Trial ごとの解禁に要る合計回数 |
| ttReward | 10 | Narrow Path の報酬（回数ごとに掛ける） |
| ecExtraCompletions | 1 | Forgotten Challenges の報酬（回数ごとに足す EC の回数） |
| adPowerReward | 0.005 | Lone Dimension の報酬 |
| galaxyReward | 0.02 | Galaxy Collapse の報酬 |
| boostReward | 0.01 | Fading Boosts の報酬 |
| boostFactors | 0.9 / 0.7 / 0.5 | Fading Boosts の制限（回数ごと） |
| branchMilestones | 3 / 9 / 15 | TS の分岐の解禁に要る合計 |
| idCapMilestone | 18 | ID の購入上限の緩和に要る合計 |

# 11. バランスと検証の計画

## 11.1 目標
- Trial Core の購入から約 1 週間で 18 回。
- 1 回目の達成（実績 191）は、解禁してすぐ（1 時間以内）。合計 3 回（Active / Passive / Idle の解禁）は 1 日ほど。
- 4.1 の「届く目安」に近い進み方になること（1 日に 1〜4 回の達成）。
- 18 回の解禁（ID の緩和）で暴走しないこと。

## 11.2 気をつけること
- **Trial 中は普段の NP が止まる**。Trial に長く入るほど、その間の普段の伸びを失う。Trial に入るのは寝る前など、目を離す時間に向いた作り（達成すると自動で普段に戻るため）。
- **報酬の跳ね返り**：AD の倍率・Tachyon Galaxy・Dimension Boost・EC の報酬は元の要素の中で特に効き方が大きく、Depth（3 段目 2 つ）は NP に直接効く。第3章で暴走の原因になった Bond Upgrade の Lv の跳ね返りも含めて、報酬を取った前後で NP の伸びを比べる。
- **TS の分岐**：121〜123 は EP の倍率なので、NP にも効く。221〜234 の左側（TD・Replicanti・Galaxy 系）の効果の大きさは未確認。解禁の前後で NP の伸びを比べる。
- **ID の緩和**：第3章では 20 分で暴走した。第4章の最後でも暴走するなら、超えた分の費用を重くする。

## 11.3 検証の手順（第2・3章と同じ）
1. 第3章の最終シミュレーションのセーブ（1.3）から、普段の遊び方（放置、DU「TP ×3」で Dilation の出入り、NP が頭打ちで Nexus して NU を買う、自動 Eternity は前回の 1e1000 倍）で 1 週間分流す。
2. Trial の入り方は「12. 決めてほしいこと」の 1 の答えに合わせる。仮に「解禁済みの Trial の最高値が目標に届きそうなら入り、数分で届かなければやめる」を 1 時間ごとに試すとする。
3. 各 Trial の効果を、止めた状態と止めない状態の比で確認する（制限・報酬とも）。
4. Trial の開始・達成・やめる・オフライン中の達成・セーブの読み直し・自動 Nexus が止まること。
5. TS の分岐：解禁前は今までどおり買えない、解禁後は TT だけで買える、プリセットと文字列の読み込み。
6. iPhone 13 の画面サイズで、Trials タブと各画面の表示。

# 12. 決めてほしいこと
決まったこと（2026-12-30）: 6 つの Trial の中身（4.1）、Trial ごとの解禁（合計 2・4・6・8 回）、目標の考え方（回数ごとに約 2 日分）、1 つの Trial は 3 回まで。

残り:
1. **Trial に入る遊び方**：「届きそうなら入って数分で達成、届かなければやめる」という想定でよいか。寝る前に入れておく遊び方なども考えられる。シミュレーションをこれに合わせる。
2. **達成したときの扱い**：案は「その場で制限が外れ、周回はそのまま続く（リセットなし）」。別案は「達成したら自動で Nexus して終わる」。
3. **200 番台の全購入を第4章に入れるか**：案は合計 9 回と 15 回で 2 段階に入れる。第5章に回す選択もある。
4. **ID の購入上限の緩和**：案は合計 18 回（第4章の最後）。暴走しやすいので、第5章に回す選択もある。
5. **長さ**：約 1 週間でよいか。
6. **Paired Trials**（NG+++ の Paired Challenges から）：6 つをそれぞれ 1 回以上達成すると、2 つを同時に掛けた組み合わせの Trial が出る案。入れるなら 18 回とは別枠の追加の目標にする。

# 13. 関係するファイル（予定）

| ファイル | 内容 |
|---|---|
| src/core/nexus-trials.js（新規） | 調整値、Trial の開始・達成・やめる、報酬、解禁の判定 |
| src/core/player.js | セーブデータの初期値と古いセーブの補完 |
| src/core/nexus.js | Trial 中の Nexus、自動 Nexus を止める、オフラインの平均の処理を止める |
| src/game.js | tick の中で達成の判定 |
| src/core/deep-studies.js | Shallow Waters の制限と報酬（Depth、3 段目 2 つ） |
| src/core/time-studies/normal-time-study.js | Narrow Path の制限 |
| src/core/eternity-challenge.js | Forgotten Challenges の制限と報酬 |
| src/core/dimensions/antimatter-dimension.js | Lone Dimension の制限と報酬 |
| src/core/dilation.js | Galaxy Collapse の制限と報酬 |
| src/core/dimboost.js | Fading Boosts の制限と報酬 |
| src/core/time-theorems.js | Narrow Path の報酬 |
| src/core/time-studies/normal-time-study.js、time-study-tree.js | 分岐の全購入 |
| src/core/dimensions/infinity-dimension.js | ID の購入上限の緩和（`liftIDCap`） |
| src/core/secret-formula/achievements/normal-achievements.js、NormalAchievement.vue | 実績 191〜198、19 行目 |
| src/core/secret-formula/tabs.js | Trials のサブタブ |
| src/components/tabs/nexus/TrialsTab.vue ほか（新規） | Trials タブ |
| src/components/tabs/nexus/NexusUpgradesTab.vue | Trial Core の欄 |
| 統計・倍率の内訳・画面上部のファイル | 表示の追加 |

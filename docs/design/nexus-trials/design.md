# 1. 概要

## 1.1 この資料について
- 第4章「Nexus Trials」の**仕様案**です。まだ実装していません。
- 6 つの Trial の中身、解禁の順番、重さ（制限・目標を重くして報酬を強くする）、達成のしかた（Nexus ボタンを押して達成）、長さ（1 週間以上でよい）は、ユーザーと相談して決めました（2026-12-30）。
- 数値は仮の値です。実装するときに、第2・3章と同じくユーザーの遊び方を再現したシミュレーションで流して調整します。調整した結果は、実装後の版の設計書に反映します。
- 「章」は開発上の呼び名で、ゲーム内には出しません。

## 1.2 位置づけ
- Deep Studies（第3章）の次に解禁される要素です。
- これまでの要素（Deep Studies・Flux のほか、元のゲームの Time Studies・EC・IC・AD・Galaxy・Dimension Boost）は、どれも「持っているほど強い」ものでした。第4章では、それを**止めた状態で Nexus を 1 周する「Trial（試練）」**を 6 種類作ります。
- Trial は**重い**作りにします。制限が強く、目標が高く、目標に届いてからも数時間続ける必要があります（Lai'tela の Entropy に近い形）。その代わり、報酬を強くします。
- 縛りは、本家の Celestial（Ra の Dimension Boost の制限、Lai'tela の「達成するたびに難しくなる」）と NG+++ の Quantum Challenge（QC1 の Dimension の停止、QC2 の Galaxy 無効）を参考にしました。EC と同じになる縛り（TD 無効＝EC1、AD 5〜8＝EC3、ID 無効＝EC2）は使いません。
- Time Studies の分岐の全購入と ID の購入上限の緩和は、第5章以降に回しました（ユーザーの判断）。
- 長さの目安は、Trial Core の購入から約 2 週間で全部（6 種類 × 3 回）です。1 週間以上でよいことになっています。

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
4. 周回中に「この周回で得られる NP」が**目標**以上になると、**Trial の進み具合**が溜まり始める。
5. 進み具合が 100% になると、Nexus ボタンが「Trial を達成する」ボタンに変わる。押すと Nexus して達成（EC のときの Eternity ボタンと同じ）。
6. 1 つの Trial は 3 回まで達成できる。回数ごとに目標と必要な時間が上がり、報酬が強くなる。

## 1.5 用語

| 用語 | 意味 |
|---|---|
| Trial Core | 解禁のための 1 回きりの購入。NU タブの Depth Core の下に表示 |
| Trial | 制限付きの Nexus の周回。全 6 種 |
| 達成回数 | Trial ごとに 0〜3。合計は 0〜18 |
| 目標 | この周回で得られる NP がこの値以上の間だけ、進み具合が溜まる |
| 進み具合 | 0〜100%。100% で達成できる |

## 1.6 制限の重さ（試算）
1.3 のセーブから、制限を付けて Nexus を 1 周したときの数字です。ゲーム内で効果を止めて実際に動かして測りました（自動 Nexus なし、30 分）。

**採用したもの**

| 止めたもの | EP（30 分） | 得られる NP（30 分） | 普段との差 |
|---|---|---|---|
| なし（普段） | e46531 | 1.2e37 | — |
| AD は 1 つ目だけ（2〜8 は 0） | e39226 | 3.9e31 | 5.5 桁 |
| Deep Studies と Flux の効果 | e45183 | 7.8e30 | 6.2 桁 |
| EC と IC の報酬 | e33495 | 2.0e27 | 9.8 桁 |
| TS 121〜143 と 201〜234 の効果 | e32941 | 7.5e26 | 10.2 桁 |
| Tachyon Galaxy と Replicanti Galaxy | e24906 | 7.0e20 | 16.2 桁 |
| Dimension Boost を 70% / 50% / 30% で頭打ち | e32559 / e19967 / e7159 | 3.9e26 / 1.4e17 / 3.5e7 | 10.5 / 20 / 29.5 桁 |

**検討して外したもの・軽い版**

| 止めたもの | 得られる NP（30 分） | 備考 |
|---|---|---|
| Deep Studies だけ | 1.3e36（1 桁） | 軽いので Flux と組にした |
| TS 121〜143 だけ / 201〜234 だけ | 8.8e34 / 1.5e28 | 両方を組にした |
| EC の報酬だけ | 1.6e32（5 桁） | IC と組にした |
| Tachyon Galaxy だけ / Replicanti Galaxy だけ | 2.1e26 / 3.5e30 | 両方を組にした |
| Dimension Boost を 90% で頭打ち | 2.4e32（4.7 桁） | 軽いので 70% から始める |
| Bond Upgrade / Bond と Flux | 1.2e34 / 2.7e29 | 効き方のイメージが湧きにくい（ユーザーの判断） |
| DU の繰り返し購入 3 つ | 6.5e25（11 桁） | 6 つに入らなかった |
| TD から得るチックスピード | 2.2e19（18 桁） | EC1（TD 無効）とほぼ同じ |
| NU のレベル半分 / 全部 | 2.1e17 / 1.9e13 | 重すぎる |
| Antimatter Galaxy を 0 / 半分、Dimension Boost を 0、TS 全部、常に Dilation | 0 | NP が出ない |
| ID、TD 5〜8、Sacrifice、買ったチックスピード、IP ×2、10 個買いのボーナス | 普段とほぼ同じ | 今は効いていない |

**周回の中での伸び**（普段、自動 Nexus なし）

| 経過 | 3 分 | 10 分 | 30 分 | 60 分 |
|---|---|---|---|---|
| 得られる NP | 7.6e36 | 8.4e36 | 1.2e37 | 1.3e37 |

- 周回の中では、長く続けても得られる NP はほとんど増えない（1 時間で 1.7 倍）。そのため「目標に届くかどうか」だけでは、届けば数分、届かなければ何時間待っても届かない、のどちらかになる。重くするために、目標に届いてから**進み具合を溜める時間**を設ける（3.3）。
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

## 3.2 周回中
- 制限が掛かる（4.2）。画面上部の「You are currently in ...」の行に Trial の名前を出す。
- **自動 Nexus は動かない**。自動 Eternity・自動 Dilation の購入などはそのまま動く。
- Dilation には普段どおり入れる。

## 3.3 進み具合
- 「この周回で得られる NP」（普段の Nexus ボタンに出る値）が目標以上の間だけ、進み具合が溜まる。目標を下回っている間は止まる（減らない）。
- 溜まる速さ（1 時間あたり）= 100% ÷ 基準の時間 × (得られる NP ÷ 目標)^0.1

| 回数 | 基準の時間（目標ちょうどのとき） | 目標の 1e10 倍のとき | 1e20 倍のとき |
|---|---|---|---|
| 1 回目 | 2 時間 | 12 分 | 1.2 分 |
| 2 回目 | 4 時間 | 24 分 | 2.4 分 |
| 3 回目 | 8 時間 | 48 分 | 4.8 分 |

- 時間は実時間で数える（オフライン中も溜まる）。ゲーム速度では変わらない。
- 目標に届いた直後は数時間かかり、日がたって力がつくほど短くなる。日中にときどき画面を見て、アップグレードを買いながら挑戦し、1 回が数十分〜数時間で終わる、という遊び方を想定（ユーザーの想定、2026-12-30）。
- 進み具合は周回ごとにリセットされる（やめる・入り直すと 0 から）。

## 3.4 達成（Nexus ボタン）
EC のときの Eternity ボタンと同じ形にする。

| 状態 | Nexus ボタンの文 | 押したとき |
|---|---|---|
| 目標に届いていない | 「Reach 1e46 Nexus Points to start the Trial」と、今の得られる NP | 押せない |
| 進み具合が溜まっている | 「Trial progress: 37% (2h 31m left)」 | 押せない |
| 100% | 「Other trials await... Complete the Trial」 | Nexus して達成（得られる NP も普段どおり入る） |

- 達成すると達成回数 +1、通知を出し、Trial は終わる。次の周回は普段どおり。
- 100% になっても自動では達成しない（ボタンを押したときに達成）。

## 3.5 やめる
- Trials タブの「Exit」ボタンで Trial をやめる。リセットはしない（制限が外れ、進み具合は 0 に戻る）。達成回数は増えない。
- 始めるときに必ず Nexus が起きるので、やめて入り直しても制限なしで貯めた分は持ち込めない。

## 3.6 オフライン
- 以前に作った「オフライン中は直近 10 回の Nexus の平均の速さで NP を足す」処理は、普段の周回の速さを使うので、**Trial 中は使わない**。Trial 中のオフラインは、ほかの要素と同じく tick で計算し、進み具合も tick ごとに溜める。

# 4. Trial

## 4.1 一覧

| # | 名前 | 制限 | 解禁 | 目標（1 / 2 / 3 回目、得られる NP） |
|---|---|---|---|---|
| 1 | Lone Dimension | 1 つ目以外の AD は生産しない | 最初から | 1e37 / 1e46 / 1e55 |
| 2 | Shallow Waters | Deep Studies と Flux の効果がすべて無効 | 最初から | 1e39 / 1e48 / 1e57 |
| 3 | Forgotten Challenges | Eternity Challenge と Infinity Challenge の報酬がすべて無効 | 合計 2 回 | 1e39 / 1e48 / 1e57 |
| 4 | Narrow Path | Time Study 121〜143 と 201〜234（分岐のスタディ）の効果がすべて無効 | 合計 4 回 | 1e43 / 1e52 / 1e61 |
| 5 | Galaxy Collapse | Tachyon Galaxy と Replicanti Galaxy が 0 個として扱われる | 合計 6 回 | 1e41 / 1e50 / 1e59 |
| 6 | Fading Boosts | Dimension Boost の回数を 70% / 50% / 30% として数える（回数ごとに強くなる） | 合計 8 回 | 1e52（3 回とも同じ） |

- 番号順は軽い順。1・2 は最初から、ほかは合計 2・4・6・8 回で 1 つずつ解禁する。
- 1〜5 は縛りが同じで、目標が回数ごとに 1e9 倍（約 3 日分）上がる。6 は目標が同じで、縛りが強くなる（Lai'tela の形）。
- 解禁の日（0 日目）の値は、1.6 の値を 1 日分（約 3 桁）伸ばした推定。

| # | 0 日目の値（推定） | 目標に届く目安（1 / 2 / 3 回目） |
|---|---|---|
| 1 | 3.9e34 | 1 / 4 / 7 日目 |
| 2 | 7.8e33 | 1.7 / 4.7 / 7.7 日目 |
| 3 | 2.0e30 | 3 / 6 / 9 日目 |
| 4 | 7.5e29 | 4.4 / 7.4 / 10.4 日目 |
| 5 | 7.0e23 | 5.7 / 8.7 / 11.7 日目 |
| 6 | 70%: 3.9e29、50%: 1.4e20、30%: 3.5e10 | 7.5 / 10.6 / 13.8 日目 |

- 目標に届いた日に入ると、3.3 の基準の時間（2 / 4 / 8 時間）がかかる。全部で約 2 週間の見込み。報酬で伸びが速くなるので、後半はこれより早まる可能性がある。

## 4.2 制限の詳細
- **Lone Dimension**：2〜8 番目の AD の生産を 0 にする（購入はできる）。QC1（3〜8 番目）より 1 つ厳しい。EC3（5〜8 番目）とは別。
- **Shallow Waters**：Deep Studies の効果（M1〜Abyss）を「持っていない」扱いにし、Flux の DT 効果と NP 効果を ×1 にする。持っているスタディ・Depth・Flux はそのまま。
- **Forgotten Challenges**：12 個の EC の報酬を達成回数 0 の値で計算し、8 個の IC の報酬を無効にする。達成の記録そのものは残る。
- **Narrow Path**：Time Study 121〜143（Active / Passive / Idle）と 201〜234（200 番台の左右の組）を、持っていても効果がないものとして扱う。TT は戻らない。持っているかどうかの判定（下の段を買う条件など）は変えない。
- **Galaxy Collapse**：Tachyon Galaxy と Replicanti Galaxy を 0 個として計算する。DU の購入や TG の閾値、Replicanti はそのまま。QC2 の Galaxy 無効を、Antimatter Galaxy 以外にしたもの（Antimatter Galaxy を止めると NP が出ないため）。
- **Fading Boosts**：Dimension Boost の効果を、回数 × 0.7（2 回目は × 0.5、3 回目は × 0.3）で計算する。Boost の購入はできる。Ra の「Boost は 4 回だけ」をゆるめた形。

## 4.3 報酬（達成回数 c = 0〜3 で決まる）
重い代わりに強くする。

| # | Trial | 報酬 | c=1 / 2 / 3 |
|---|---|---|---|
| 1 | Lone Dimension | AD の倍率 ^(1+0.01c) | ^1.01 / ^1.02 / ^1.03 |
| 2 | Shallow Waters | Depth と 3 段目 | Depth +2 / 3 段目を 2 つ持てる / Depth +2 と 3 段目を 3 つとも持てる |
| 3 | Forgotten Challenges | EC の報酬を、達成回数が 5+2c 回あるものとして計算する | 7 回 / 9 回 / 11 回分 |
| 4 | Narrow Path | 得られる NP ×10^c | ×10 / ×100 / ×1000 |
| 5 | Galaxy Collapse | Tachyon Galaxy と Replicanti Galaxy の数 ×(1+0.05c) | ×1.05 / ×1.10 / ×1.15 |
| 6 | Fading Boosts | Dimension Boost の回数 ×(1+0.03c) として計算 | ×1.03 / ×1.06 / ×1.09 |

- **Shallow Waters**：3 段目を 2 つ持つには Depth が 2 多く（13）、3 つとも持つにはさらに 2 多く（15）要るので、先に Depth が付く。2・3 つ目の 3 段目の Depth と TT は普段どおり払う。
- **Forgotten Challenges**：EC の報酬の式に 5 より大きい回数を入れたときに、おかしな値にならないか（上限や段階の決め打ちがないか）を、実装のときに 12 個すべて確かめる。おかしくなる EC は、その EC だけ別の報酬にする。
- **Lone Dimension・Galaxy Collapse・Fading Boosts**：1.6 のとおり元の要素の効き方がとても大きいので、少しの倍率でも大きく効く。暴走しないかを一番気をつけて見て、必要なら下げる。
- 報酬はどれも、達成した時点から効く（Nexus を待たない）。

# 5. 合計回数で解禁されるもの
- なし。合計回数は、Trial の解禁（合計 2・4・6・8 回）と実績にだけ使う。
- Time Studies の分岐の全購入と ID の購入上限の緩和は、第5章以降で入れる（ユーザーの判断）。そのとき、Trial の合計回数を条件に使うこともできる。

# 6. Nexus での扱い
- 達成回数、Trial Core、報酬は Nexus で消えない（永続）。
- Trial 中は、達成のとき（3.4）以外は Nexus できない。
- Deep Studies の振り直しで、Shallow Waters の報酬で持っていた 2・3 つ目の 3 段目も普段どおり外れる（持てる数の上限が変わるだけ）。

# 7. 実績（19 行目、新しく追加）

| ID | 名前（仮） | 条件 | 報酬 |
|---|---|---|---|
| 191 | Put to the test | Trial を初めて達成 | |
| 192 | Six of a kind | 6 種類の Trial をそれぞれ 1 回以上達成 | 得られる NP ×10 |
| 193 | Third time lucky | どれか 1 つの Trial を 3 回達成 | |
| 194 | Double depth | 3 段目の Deep Study を 2 つ同時に持つ | |
| 195 | Halfway down | 達成回数の合計 9 | |
| 196 | Trial and triumph | 達成回数の合計 18 | Bond の生産 ×10 |
| 197 | Deeper still | NP を 1e50 持つ | |
| 198 | Overpowered | 進み具合を 1 時間以内に 100% にする（2 回目以降） | |

- 今の実績は 18 行目まで（16〜18 行目が第1〜3章）。19 行目は元のゲームにないので、行を 1 つ増やす。画像はないので、14〜18 行目と同じく名前の文字を表示する。
- 18 行目の文字崩しは直したが（2026-12-29）、19 行目が最後の行になっても崩れないことを確かめる。

# 8. 画面

## 8.1 Trials タブ
- Nexus タブの新しいサブタブ「Trials」（Aspects の右、Trial Core を買うと出る）。
- 6 つの Trial の欄（スマホでは縦 1 列、広い画面では 2〜3 列）。それぞれに次を出す:
  - 名前、制限、達成回数（○○●）
  - 次の目標と必要な時間（基準）
  - **この Trial で得られた NP の最高値**（届きそうかを見るため）
  - 今の報酬と次の報酬
  - 「Start」または「Exit」ボタン
- まだ解禁されていない Trial は、解禁の条件（合計 ○ 回）だけを出す。3 回達成した Trial は「Completed」と出し、ボタンを出さない。
- Trial 中の欄は枠の色を変え、進み具合のバーと残り時間を出す。

## 8.2 ほかの画面
- **Nexus ボタン**：3.4 のとおり。
- **画面上部**：Trial 中は「You are in the Trial "Lone Dimension"」のように出す。
- **NU タブ**：Depth Core の下に Trial Core の欄。
- **統計タブ**：Nexus の欄に「Trial completions: 7 / 18」。
- **倍率の内訳タブ**：Trial の報酬を「Nexus Trials」として出す。

## 8.3 色
- 第3章の Deep Studies（青紫）と分けて、Trial は赤系（`--color-trial: #e05a5a` など）にする。

# 9. セーブデータ（予定）
`player.nexus.trials` を追加する。

| キー | 型・初期値 | 内容 |
|---|---|---|
| unlocked | false | Trial Core を買ったか |
| current | 0 | 入っている Trial の番号（0 は入っていない） |
| progress | 0 | 今の Trial の進み具合（0〜1） |
| completions | [0,0,0,0,0,0] | Trial ごとの達成回数 |
| best | [0,0,0,0,0,0]（Decimal） | Trial ごとの、得られる NP の最高値 |
| confirm | true | 始めるときの確認を出すか |

- 古いセーブを読み込んだときは、上の初期値を足す（第2・3章と同じ）。

# 10. 調整用の値（予定）
`src/core/nexus-trials.js` の `TRIAL_CONFIG` にまとめる。

| キー | 仮の値 | 内容 |
|---|---|---|
| coreCost | 1e40 | Trial Core の費用（NP） |
| goals | 4.1 の表 | Trial ごと・回数ごとの目標（得られる NP） |
| unlockAt | 0 / 0 / 2 / 4 / 6 / 8 | Trial ごとの解禁に要る合計回数 |
| maxCompletions | 3 | 1 つの Trial の達成回数の上限 |
| progressHours | 2 / 4 / 8 | 目標ちょうどのときに 100% までかかる実時間（回数ごと） |
| progressPow | 0.1 | 目標を超えた分で速くなる度合い |
| adPowerReward | 0.01 | Lone Dimension の報酬 |
| ecExtraCompletions | 2 | Forgotten Challenges の報酬（回数ごとに足す EC の回数） |
| npReward | 10 | Narrow Path の報酬（回数ごとに掛ける） |
| galaxyReward | 0.05 | Galaxy Collapse の報酬 |
| boostReward | 0.03 | Fading Boosts の報酬 |
| boostFactors | 0.7 / 0.5 / 0.3 | Fading Boosts の制限（回数ごと） |

# 11. バランスと検証の計画

## 11.1 目標
- Trial Core の購入から約 2 週間で 18 回（1 週間以上ならよい）。
- 1 回目の達成（実績 191）は、解禁から 1 日ほど。
- 4.1 の「目標に届く目安」に近い進み方になること。

## 11.2 気をつけること
- **Trial 中は普段の NP が止まる**。進み具合を溜める数時間は普段の伸びを失う。寝ている間に入れておく使い方を想定した重さ。
- **報酬の跳ね返り**：AD の倍率・Galaxy の数・Dimension Boost・EC の報酬は元の要素の中で特に効き方が大きく、Depth と 3 段目は NP に直接効く。第3章で暴走の原因になった Bond Upgrade の Lv の跳ね返りも含めて、報酬を取った前後で NP の伸びを比べる。
- **Forgotten Challenges の報酬**：EC の報酬の式が 5 回を超えても成り立つか。

## 11.3 検証の手順（第2・3章と同じ）
1. 第3章の最終シミュレーションのセーブ（1.3）から、普段の遊び方（放置、DU「TP ×3」で Dilation の出入り、NP が頭打ちで Nexus して NU を買う、自動 Eternity は前回の 1e1000 倍）で約 2 週間分流す。
2. Trial の入り方はユーザーの想定に合わせる: 日中（16 時間）は 30 分ごとに画面を見る。
   - Trial に入っていなければ、解禁済みで達成回数が残っている Trial のうち、届きそうなもの（最高値が目標以上、または 1 度入って数分で目標に届くもの）に入る。
   - Trial 中は、見るたびに買えるアップグレード（NU は手持ちの NP で、Bond Upgrade、Deep Studies、Flux など）を買い、100% なら達成ボタンを押す。
   - 夜（8 時間）は Trial に入らず、普段どおり放置（自動 Nexus）。夜の間に Trial 中のままになった場合は、そのまま続ける。
   - 1 回が数十分〜数時間で終わっているかを確かめる。
3. 各 Trial の制限・報酬の効果を、止めた状態と止めない状態の比で確認する。
4. Trial の開始・進み具合・Nexus ボタンの 3 つの表示と達成・やめる・オフライン中の進み具合・セーブの読み直し・自動 Nexus が止まること。
5. iPhone 13 の画面サイズで、Trials タブと各画面の表示。

# 12. 決めてほしいこと
決まったこと（2026-12-30）:
- 6 つの Trial の中身、解禁の順番、目標の考え方
- 重さ: 制限と目標を重くし、報酬を強くする。目標に届いてからも数時間続ける（3.3）
- 達成: Nexus ボタンの文が変わり、押すと達成（EC のときの Eternity ボタンと同じ）
- 1 つの Trial は 3 回まで
- Time Studies の分岐の全購入と ID の購入上限の緩和は第5章以降
- 長さは 1 週間以上でよい
- Paired Trials は入れない

- 進み具合の時間: 目標ちょうどで 2 / 4 / 8 時間、力がつくほど短くなる
- Trial の入り方: 日中にときどき見て、アップグレードを買いながら挑戦する。1 回が数十分〜数時間（11.3 の 2）

残り: なし（この版で実装してよいかの確認のみ）

# 13. 関係するファイル（予定）

| ファイル | 内容 |
|---|---|
| src/core/nexus-trials.js（新規） | 調整値、Trial の開始・進み具合・達成・やめる、報酬、解禁の判定 |
| src/core/player.js | セーブデータの初期値と古いセーブの補完 |
| src/core/nexus.js | Trial 中の Nexus（達成のときだけ）、自動 Nexus を止める、オフラインの平均の処理を止める |
| src/game.js | tick の中で進み具合を溜める |
| src/core/dimensions/antimatter-dimension.js | Lone Dimension の制限と報酬 |
| src/core/deep-studies.js、src/core/flux.js | Shallow Waters の制限と報酬（Depth、3 段目の数） |
| src/core/eternity-challenge.js、src/core/infinity-challenges.js | Forgotten Challenges の制限と報酬 |
| src/core/time-studies/normal-time-study.js | Narrow Path の制限 |
| src/core/dilation.js、src/core/replicanti.js | Galaxy Collapse の制限と報酬 |
| src/core/dimboost.js | Fading Boosts の制限と報酬 |
| src/core/secret-formula/achievements/normal-achievements.js、NormalAchievement.vue | 実績 191〜198、19 行目 |
| src/core/secret-formula/tabs.js | Trials のサブタブ |
| src/components/tabs/nexus/TrialsTab.vue ほか（新規） | Trials タブ |
| src/components/ui-modes/prestige-header/RealityButton.vue | Nexus ボタンの 3 つの表示 |
| src/components/tabs/nexus/NexusUpgradesTab.vue | Trial Core の欄 |
| 統計・倍率の内訳・画面上部のファイル | 表示の追加 |

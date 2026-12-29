# 1. 概要

## 1.1 この資料について
- 第4章「Nexus Trials」の**仕様案**です。まだ実装していません。
- 数値はすべて仮の値です。実装するときに、第2・3章と同じくユーザーの遊び方を再現したシミュレーションで 1 週間分流して調整します。調整した結果は、実装後の版の設計書に反映します。
- 「章」は開発上の呼び名で、ゲーム内には出しません。
- 最後の「11. 決めてほしいこと」に、実装の前に決めてほしい点をまとめています。

## 1.2 位置づけ
- Deep Studies（第3章）の次に解禁される要素です。
- 第3章までの要素（Flux、Bond、Deep Studies、NU、Tachyon Galaxy など）は、どれも「持っているほど強い」ものでした。第4章では、そのどれか 1 つを**止めた状態で Nexus を 1 周する「Trial（試練）」**を 6 種類作ります。達成すると、止めた要素に関係する報酬がもらえます。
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
1.3 のセーブから、制限を付けて Nexus を 1 周したときの数字です。ゲーム内で効果を止めて実際に動かして測りました（自動 Nexus なし、30 分）。周回の中では、得られる NP は 3 分から 30 分で 1.5 倍ほどにしかならず、ほぼ頭打ちになります。

| 止めたもの | EP（30 分） | 得られる NP（30 分） | 普段との差 |
|---|---|---|---|
| なし（普段） | e46531 | 1.2e37 | — |
| Deep Studies の効果 | e46525 | 1.3e36 | 1 桁 |
| Bond Upgrade の効果 | e42559 | 1.2e34 | 3 桁 |
| Flux の効果 | e45183 | 6.8e31 | 5 桁 |
| Tachyon Galaxy | e32200 | 2.1e26 | 11 桁 |
| NU のレベルを半分 | e20198 | 2.1e17 | 20 桁 |
| NU の効果を全部 | e14813 | 1.9e13 | 24 桁 |
| 常に Dilation の中 | e864 | 0 | NP が出ない |

- 「常に Dilation の中」は NP が出ないので Trial にしない。NU の全停止は重すぎるので、Trial では「レベルを半分」にする。
- Deep Studies の効果はほとんど NP の倍率なので、EP では差が出ない。そのため目標は EP ではなく**得られる NP**で決める。
- 普段の 1 回の Nexus の NP は、第3章の終わりには 6〜7 時間で約 10 倍に伸びています。制限付きの周回も、ほかの要素が伸びるのに合わせて伸びるので、届かない目標も日がたつと届くようになります。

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

| # | 名前 | 制限 | 目標（1 / 2 / 3 回目、得られる NP） |
|---|---|---|---|
| 1 | Shallow Waters | Deep Studies の効果がすべて無効 | 1e37 / 1e40 / 1e43 |
| 2 | Broken Bonds | Bond Upgrade の効果がすべて Lv0 の値 | 1e35 / 1e38 / 1e41 |
| 3 | Still Flux | Flux の効果（DT の倍率、NP の倍率）が ×1 | 1e33 / 1e36 / 1e39 |
| 4 | Dampened Eternity | 得られる EP が ^0.9 | 1e30 / 1e33 / 1e36 |
| 5 | Galaxy Collapse | Tachyon Galaxy が 0 個として扱われる | 1e27 / 1e30 / 1e33 |
| 6 | Bare Nexus | NU のレベルが半分（切り捨て）として扱われる | 1e18 / 1e21 / 1e24 |

- 目標は 1.6 の試算から、1 回目は解禁してすぐ〜1 日、3 回目は 1 週間の終わりごろに届く想定で置いた仮の値。Trial ごとに重さが違いすぎるので、Trial ごとに別の目標にした。
- Dampened Eternity だけは試算していない（EP の計算式の中なので、外から止めて測れない）。計算上は EP の桁が 1 割減り、NP は少なくとも 4 桁ほど下がる見込み。実装後に測って決める。
- 番号順は軽い順（の見込み）。

## 4.2 制限の詳細
- **Shallow Waters**：Deep Studies の効果（M1〜Abyss）をすべて「持っていない」扱いにする。持っているスタディ・Depth・TT はそのまま。
- **Broken Bonds**：9 つの Bond Upgrade の効果を Lv0 の値にする。Bond の生産と Upgrade の購入は続く。
- **Still Flux**：Flux の DT 効果と NP 効果を ×1 にする。Flux Dimension の生産・Flux Boost は続く。
- **Dampened Eternity**：Eternity で得る EP を ^0.9 にする（EP の自動獲得も同じ値を元にするので一緒に下がる）。
- **Galaxy Collapse**：Tachyon Galaxy を 0 個として計算する。DU の購入や TG の閾値はそのまま。
- **Bare Nexus**：NU の 5 つの効果を、レベルを半分（切り捨て）にした値で計算する。NU の購入はできる。

## 4.3 報酬（達成回数 c = 0〜3 で決まる）

| # | Trial | 報酬 | c=1 / 2 / 3 |
|---|---|---|---|
| 1 | Shallow Waters | Depth を増やし、最後に 3 段目を 2 つ持てる | Depth +1 / Depth +2 / 3 段目を 2 つまで |
| 2 | Broken Bonds | Bond の生産 ×10^c | ×10 / ×100 / ×1000 |
| 3 | Still Flux | Flux の DT 効果の指数 +0.1×c | +0.1 / +0.2 / +0.3 |
| 4 | Dampened Eternity | EP の自動獲得 1% → (1+c)% | 2% / 3% / 4% |
| 5 | Galaxy Collapse | Tachyon Galaxy の数 ×(1+0.02c) | ×1.02 / ×1.04 / ×1.06 |
| 6 | Bare Nexus | NU のコスト ÷10^c | ÷10 / ÷100 / ÷1000 |

- **Shallow Waters**：3 段目を 2 つ持つには Depth が 2 多く要る（11 → 13）ので、先に Depth +2 が付く。2 つ目の 3 段目の Depth と TT は普段どおり払う。
- **Still Flux**：第2章の Bond Upgrade「Event Horizon」（1 Lv で +0.1）と同じ指数に足す。
- **Galaxy Collapse**：1.6 のとおり Tachyon Galaxy は NP に強く効く（11 桁）ので、倍率は小さめにした。暴走しないかを一番気をつけて見る。
- **Bare Nexus**：第3章の M2（÷10）と掛け算。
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
  - 6 つの Trial の欄（スマホでは縦 1 列、広い画面では 2〜3 列）。それぞれに名前、制限、達成回数（○○●）、次の目標、今の報酬と次の報酬、「Start」または「Exit」ボタン。
  - Trial 中の欄は枠の色を変え、目標までの進み具合のバー（得られる NP の桁で測る）を出す。
- 3 回達成した Trial は「Completed」と出し、ボタンを出さない。

## 8.2 ほかの画面
- **画面上部**：Trial 中は「You are in the Trial "Broken Bonds" (goal: 1e38 NP)」のように出す。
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
| bondReward | 10 | Broken Bonds の報酬（回数ごとに掛ける） |
| fluxExponentReward | 0.1 | Still Flux の報酬 |
| passiveEPReward | 0.01 | Dampened Eternity の報酬 |
| galaxyReward | 0.02 | Galaxy Collapse の報酬 |
| nuCostReward | 10 | Bare Nexus の報酬 |
| epPower | 0.9 | Dampened Eternity の制限 |
| nuLevelFactor | 0.5 | Bare Nexus の制限 |
| branchMilestones | 3 / 9 / 15 | TS の分岐の解禁に要る合計 |
| idCapMilestone | 18 | ID の購入上限の緩和に要る合計 |

# 11. バランスと検証の計画

## 11.1 目標
- Trial Core の購入から約 1 週間で 18 回。
- 1 回目の達成（実績 191）は、解禁してすぐ（1 時間以内）。合計 3 回（Active / Passive / Idle の解禁）は 1 日以内。
- 18 回の解禁（ID の緩和）で暴走しないこと。

## 11.2 気をつけること
- **Trial 中は普段の NP が止まる**。Trial に長く入るほど、その間の普段の伸びを失う。Trial に入るのは寝る前など、目を離す時間に向いた作り（達成すると自動で普段に戻るため）。
- **報酬の跳ね返り**：Bond の生産・Tachyon Galaxy・Depth（3 段目 2 つ）は、第3章で暴走の原因になった Bond Upgrade の Lv の跳ね返りに関係する。Bond Upgrade の Lv25 から先のコスト ×10 のまま足りるかを見る。
- **TS の分岐**：121〜123 は EP の倍率なので、NP にも効く。221〜234 の左側（TD・Replicanti・Galaxy 系）の効果の大きさは未確認。解禁の前後で NP の伸びを比べる。
- **ID の緩和**：第3章では 20 分で暴走した。第4章の最後でも暴走するなら、超えた分の費用を重くする。

## 11.3 検証の手順（第2・3章と同じ）
1. 第3章の最終シミュレーションのセーブ（1.3）から、普段の遊び方（放置、DU「TP ×3」で Dilation の出入り、NP が頭打ちで Nexus して NU を買う、自動 Eternity は前回の 1e1000 倍）で 1 週間分流す。
2. Trial の入り方は「11. 決めてほしいこと」の 1 の答えに合わせる。仮に「1 日 1 回、8 時間（寝ている間）、目標に一番近い Trial に入る」とする。
3. 各 Trial の効果を、止めた状態と止めない状態の比で確認する（制限・報酬とも）。
4. Trial の開始・達成・やめる・オフライン中の達成・セーブの読み直し・自動 Nexus が止まること。
5. TS の分岐：解禁前は今までどおり買えない、解禁後は TT だけで買える、プリセットと文字列の読み込み。
6. iPhone 13 の画面サイズで、Trials タブと各画面の表示。

# 12. 決めてほしいこと
1. **Trial に入る遊び方**：寝る前に 1 つ入れておく、という想定でよいか。ほかに「放置中ずっと入っている」「気が向いたとき」などがあれば、シミュレーションをそれに合わせる。
2. **達成したときの扱い**：案は「その場で制限が外れ、周回はそのまま続く（リセットなし）」。別案は「達成したら自動で Nexus して終わる」。
3. **200 番台の全購入を第4章に入れるか**：案は合計 9 回と 15 回で 2 段階に入れる。第5章に回す選択もある。
4. **ID の購入上限の緩和**：案は合計 18 回（第4章の最後）。暴走しやすいので、第5章に回す選択もある。
5. **長さ**：約 1 週間でよいか。
6. **Trial の数と中身**：6 種類（Deep Studies、Bond、Flux、EP、Tachyon Galaxy、NU）でよいか。入れたい・外したいものがあれば。

# 13. 関係するファイル（予定）

| ファイル | 内容 |
|---|---|
| src/core/nexus-trials.js（新規） | 調整値、Trial の開始・達成・やめる、報酬、解禁の判定 |
| src/core/player.js | セーブデータの初期値と古いセーブの補完 |
| src/core/nexus.js | Trial 中の Nexus、自動 Nexus を止める、オフラインの平均の処理を止める |
| src/game.js | tick の中で達成の判定 |
| src/core/deep-studies.js | Shallow Waters の制限と報酬（Depth、3 段目 2 つ） |
| src/core/aspects.js | Broken Bonds の制限と報酬 |
| src/core/flux.js | Still Flux の制限と報酬 |
| src/core/eternity.js（EP の計算） | Dampened Eternity の制限、EP の自動獲得の報酬 |
| src/core/dilation.js | Galaxy Collapse の制限と報酬 |
| src/core/glyphs/glyph-effects.js、src/core/nexus.js | Bare Nexus の制限と報酬 |
| src/core/time-studies/normal-time-study.js、time-study-tree.js | 分岐の全購入 |
| src/core/dimensions/infinity-dimension.js | ID の購入上限の緩和（`liftIDCap`） |
| src/core/secret-formula/achievements/normal-achievements.js、NormalAchievement.vue | 実績 191〜198、19 行目 |
| src/core/secret-formula/tabs.js | Trials のサブタブ |
| src/components/tabs/nexus/TrialsTab.vue ほか（新規） | Trials タブ |
| src/components/tabs/nexus/NexusUpgradesTab.vue | Trial Core の欄 |
| 統計・倍率の内訳・画面上部のファイル | 表示の追加 |

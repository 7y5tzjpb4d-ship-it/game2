# 1. 概要

## 1.1 この資料について
- 第3章「Deep Studies」の**仕様案**です。まだ実装していません。
- 数値はすべて仮の値です。実装するときに、第2章と同じくユーザーの遊び方を再現したシミュレーションで 1 週間分流して調整します。調整した結果は、実装後の版の設計書に反映します。
- 「章」は開発上の呼び名で、ゲーム内には出しません。

## 1.2 位置づけ
- Aspects と Bonds（第2章）の次に解禁される要素です。
- 第2章の終わりには、TT が使い道のないまま大量に貯まり、NP も NU が高くなって使いにくくなっています。第3章では、この **TT と NP の使い道**を作ります。
- 目標の長さは、Depth Core の購入から約 1 週間で、全部のスタディ（Depth 11 と Abyss）まで届くことです。

## 1.3 前提にした状態（第2章の終わり、Aspect Core の購入から約 7 日）

| 項目 | 値 |
|---|---|
| TT | 9.6e42（毎秒 3e37 増える） |
| NP | 4.4e21（1 回の Nexus で 5.65e18、163 秒） |
| 次の NU | 5.9e21（全部 Lv27） |
| Bond Upgrade 合計 | 100 Lv |
| Flux Boost | 16 |
| Time Studies | Dilation のスタディまで全部購入済み |
| EC | 全部 5 回クリア |

## 1.4 基本の流れ
1. Bond Upgrade 合計 100 Lv で、NP 5e21 を払って **Depth Core** を買う（1 回きり）。
2. Time Studies のツリーの一番下（Dilation のスタディの下）に、続けて **Deep Studies** が出る。
3. スタディを **TT** で買う。同時に持てる数は **Depth** の枠で決まる。
4. Depth は **NP** で買って増やす（永続）。
5. 振り直し（次の Nexus で全部外して TT を戻す）とプリセットで、遊び方に合わせて構成を変える。
6. 中盤の終わりに Depth 8 で実績 184 を取ると、**EP の自動獲得**が始まる（4.5）。
7. Depth Core と同時に、第2章の終わりに当たる 3 つの購入上限が緩む（5 章）。

## 1.5 用語

| 用語 | 意味 |
|---|---|
| Depth Core | 解禁のための 1 回きりの購入。NU タブの Aspect Core の下に表示 |
| Deep Study | このツリーのスタディ。全 10 種 |
| Depth | 同時に持てるスタディの枠。スタディごとに 1〜3 使う |
| 振り直し（Respec） | 次の Nexus で、持っているスタディを全部外して TT を戻す |

# 2. 解禁

| 項目 | 値 | 備考 |
|---|---|---|
| 表示条件 | Aspects 解禁済み | NU タブの Aspect Core の下に「Deep Studies」欄が出る |
| 購入条件 | Bond Upgrade 合計 100 Lv | 実績 178 と同じ条件 |
| 費用 | 5e21 NP | NP から差し引く |

- 時期の目安は、実績 178 の 1〜2 日後（Aspect Core の購入から約 8〜9 日）。
- 購入画面は第2章の Aspect Core と同じ形（条件の進み具合のバー 2 本）にする。
- 購入後は欄が「Deep Studies unlocked: they are at the bottom of the Time Studies tree.」の 1 行になる。

# 3. TT と Depth

## 3.1 役割

| | TT | Depth |
|---|---|---|
| 役割 | 各スタディの代金 | 同時に持てるスタディの枠 |
| 増やし方 | 今までどおり自動で貯まる | NP で買う。最初は 3 |
| 振り直しで | 全額戻る | 戻らない（永続） |

## 3.2 Depth の費用
費用 = 2e21 NP × 4^(買った数)

| 何回目 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| 費用（NP） | 2e21 | 8e21 | 3.2e22 | 1.28e23 | 5.12e23 | 2.05e24 | 8.19e24 |

- 全部のスタディを持つには Depth 11 が要る。最初の 3 と実績 182 の +1 に、7 回の購入（合計 1.1e25 NP）を足す計算。
- 第2章の終わりの NP の増え方（1 時間に約 1.2e20）のままでは足りない。M1・M3 などで NP が伸びる前提の値なので、シミュレーションで必ず見直す。

## 3.3 振り直し
- ボタンで ON にすると、次の Nexus のときに持っているスタディを全部外し、使った TT を全額戻す（元の Time Studies の振り直しと同じ）。
- Depth は戻らない。

## 3.4 プリセット
- 専用の枠は作らず、元の Time Studies のプリセット（6 枠）に含める。保存すると Deep Studies も一緒に記録され、読み込むと TT と Depth の許す範囲で一緒に買い直す。
- 文字列での書き出し・読み込みにも含める（Deep Studies は「D」で始まる ID にする。例：DM1、DAbyss）。

# 4. スタディ

## 4.1 ツリー

```
   [M1]     [T1]     [S1]      1 段目  TT 1e40  Depth 1
    |        |        |
   [M2]     [T2]     [S2]      2 段目  TT 1e42  Depth 1
     \       |       /
   [M3]  or [T3] or [S3]       3 段目  TT 1e44  Depth 2（3 つのうち 1 つだけ）
             |
          [Abyss]              4 段目  TT 1e46  Depth 3
```

- 下の段は、すぐ上のスタディを持っているときだけ買える（M2 は M1、T2 は T1、S2 は S1）。
- 3 段目は、同じ列の 2 段目を持っていれば買える。3 つのうち 1 つだけ持てる（元の Time Studies の 71〜73 と同じ）。
- Abyss は 3 段目のどれか 1 つが必要。

## 4.2 一覧

| ID | 名前 | TT | Depth | 効果 |
|---|---|---|---|---|
| M1 | Matter Depth | 1e40 | 1 | 獲得 NP ×(log10 TT)^0.5 |
| T1 | Time Depth | 1e40 | 1 | 獲得 TP ×3 |
| S1 | Space Depth | 1e40 | 1 | Bond の生産 ×3 |
| M2 | Nexus Discount | 1e42 | 1 | NU のコスト ÷10 |
| T2 | Dilated Flux | 1e42 | 1 | FD の倍率 ×DT^0.1 |
| S2 | Resonant Energy | 1e42 | 1 | Nexus で得る Energy ×3 |
| M3 | Nexus Path | 1e44 | 2 | 獲得 NP ×3 |
| T3 | Tachyon Path | 1e44 | 2 | 獲得 TP ×10、獲得 DT ×100 |
| S3 | Aspect Path | 1e44 | 2 | Bond の生産 ×10 |
| Abyss | Abyss | 1e46 | 3 | Bond Upgrade のコストの伸びを 1 Lv ごとに ×3 → ×2.5 |

## 4.3 効果の補足
- **M1**：今持っている TT で決まる（TT 1e42 なら ×6.5、1e46 なら ×6.8）。TT をスタディに使うほど弱くなるので、どこまで使うかの駆け引きになる。TT が 10 未満なら ×1。
- **T1・T3**：TT の生成は TP に比例するので、TT の増え方も同じ倍率で伸びる。DT も TP を通して伸びる。
- **T2**：DT 1e92 なら ×1e9。Flux の DT 効果（第1章）とは別に掛かる。
- **S2**：Energy だけ 3 倍にする。NP は増えない。
- **Abyss**：Lv10 の基本コスト 100 の Upgrade は、5.9e6 → 9.5e5 になる。
- 3 列の性格:

| 列 | 向いている遊び方 |
|---|---|
| M（Matter） | Nexus を回して NP を稼ぐ |
| T（Time） | Dilation に入って TP・DT・Flux を伸ばす |
| S（Space） | Aspects と Bonds を育てる |

## 4.4 効果を掛ける場所（予定）

| 効果 | ファイル | 掛け方 |
|---|---|---|
| 獲得 NP（M1・M3） | src/core/nexus.js（baseGainedPoints） | 掛け算 |
| 獲得 TP（T1・T3） | src/core/dilation.js | 掛け算 |
| 獲得 DT（T3） | src/core/dilation.js | 掛け算 |
| NU のコスト（M2） | src/core/nexus.js（NexusUpgrade の cost） | 割り算 |
| FD の倍率（T2） | src/core/flux.js | 掛け算 |
| Energy（S2） | src/core/aspects.js（addEnergy） | 掛け算 |
| Bond の生産（S1・S3） | src/core/aspects.js（productionPerSecond） | 掛け算 |
| Bond Upgrade のコスト（Abyss） | src/core/aspects.js（costMult） | 置き換え |

- 倍率内訳（Multiplier タブ）に「Deep Study - 名前」として出す。

## 4.5 EP の自動獲得（実績 184 の報酬）
元の Time Study 181（IP の自動獲得）の EP 版です。

| 項目 | 内容 |
|---|---|
| 効果 | 毎秒、今 Eternity したときに得られる EP の 1% を得る |
| 解禁 | 実績 184（Depth 8）。Depth を 4 回買ったところで、Depth Core から 3〜4 日目の想定 |
| 時間の扱い | ゲーム内時間で進む（ゲームスピードが掛かる）。オフライン中も進む |
| Dilation・EC 中 | どちらでも動く。そのとき Eternity して得られる EP の 1% |
| 計算 | `gainedEternityPoints() × 経過秒数 / 100`（TS181 の `gainedInfinityPoints()` を EP に置き換えた形） |
| 表示 | Eternity タブの EP の下に「x EP/s」を出す |

- 置き場所は、Depth を半分ほど買ったあとの「中終盤」に当たる実績 184 にした。スタディにすると Depth の枠を取り合うため、実績の報酬にして常に効くようにする。
- 遊び方への影響：Eternity せずに Dilation に入ったまま放置していても EP が増えるようになる。自動 Eternity（前回の 1e1000 倍）は今までどおり使える。
- 自動 Eternity をしている間は、1 回の Eternity で得る EP に比べて自動獲得はわずかなので、主に Dilation や EC の中にいる時間を埋める効果になる。

# 5. 購入上限の緩和
第3章以降の要望として受けたもの。第2章の終わり（Aspect Core から約 7 日、シミュレーション）で、次の 3 つが本家の上限に当たって止まる。第3章で上限を緩める。

| 項目 | 本家の上限 | 今のセーブ（12月28日） | 第2章の終わり |
|---|---|---|---|
| Infinity Dimensions の購入回数（1〜7） | 200 万回 | ID1 が 115 万回 | ID1 が上限（ID2 は 170 万回） |
| IP ×2 の Infinity Upgrade | 費用 e6,000,000 で終わり（330 万回） | 303 万回 | 上限 |
| DU「Tachyon Galaxy の閾値を下げる」 | 38 回 | 34 回 | 上限 |

この時点で IP は e9,800,000 あり、上限の先にも使える量がある。

## 5.1 共通の考え方
Tesseract のような別の購入物は作らない。本家の上限の回数を超えても**そのまま買い続けられる**ようにし、その代わり、上限より先は費用の伸びを重くする。費用は仮の値で、後で調整する前提。

- 解禁は Depth Core の購入。それまでは本家どおりの上限で止まる。
- 自動購入（ID の Autobuyer、IP ×2 の自動購入、Buy Max）も、上限より先まで買う。
- 上限より先の費用は、1 回ごとの費用の倍率を `overCapCostPow`（仮に 2）乗したものにする。指数で見ると、1 回ごとの伸びが本家の 2 倍になる。

## 5.2 Infinity Dimensions の購入上限
| 項目 | 内容 |
|---|---|
| 本家の上限 | ID1〜7 は 200 万回（ID8 は上限なし） |
| 緩和後 | 上限なし。200 万回より先は費用の伸びが重くなる |
| 費用の伸び | 200 万回目までは今のまま（ID1 は 1 回ごとに約 ×1e2.88）。その先は 1 回ごとに約 ×1e5.76（2 乗） |
| 見込み | 第2章の終わりの IP（e9.8e6）なら、ID1 は上限（e5.76e6）の先へ約 70 万回買える |

- この項目は第3章で必須ではない。実装時のシミュレーションで、上限のままでも第3章の進み方に困らなければ、第4章以降に回す（ユーザー了承済み）。

## 5.3 IP ×2 の上限
| 項目 | 内容 |
|---|---|
| 本家の上限 | 費用が e6,000,000 に届くと買えなくなる（330 万回） |
| 緩和後 | 上限なし。e6e6 より先は費用の伸びが重くなる |
| 費用の伸び | e3e6 から e6e6 までは今のまま（1 回ごとに ×1e10）。その先は 1 回ごとに ×1e20（2 乗） |
| 見込み | IP e9.8e6 なら、上限の先へ約 19 万回買えて、IP が ×2^190000（約 e57,000）になる |

## 5.4 Tachyon Galaxy の閾値（DU）
本家では 38 回買うと、閾値のうち DU で下がる部分が 0 になり、残りの「0.35」の部分だけが残る（今の倍率は約 ×1.306）。39 回目から先を買えるようにして、この 0.35 の部分を下げる。

| 項目 | 内容 |
|---|---|
| 39 回目から | 0.35 の部分が 1 回ごとに ×0.98 |
| 下限 | 0.25（55 回目で届く）。ここで止まる |
| 費用 | 本家と同じく 1 回ごとに ×100（39 回目 1e82、55 回目 1e114） |
| 倍率の見込み | ×1.306 → 約 ×1.218 |
| リセット | 39 回目から先は、DT と Tachyon Galaxy をリセット**しない**（放置で買えるように） |

- 倍率が ×1.306 から ×1.218 になると、同じ DT で得られる Tachyon Galaxy は約 1.35 倍になる（第2章の終わりの 1,276 個なら約 1,720 個）。Antimatter Dimensions への効き目が大きいので、下限は検証で決める。
- 下限を設けないと倍率が ×1 に近づき、Tachyon Galaxy が際限なく増えるため、必ず下限を置く。

# 6. Nexus での扱い
- スタディ・Depth・プリセット・振り直しの設定は Nexus でリセットされない。
- 振り直しを ON にしていたときだけ、Nexus のときにスタディが外れて TT が戻る。
- TT は今までどおり Nexus で消えない（Nexus Milestone「keepTimeStudies」）。
- 上限より先の購入回数も、上限までの回数と同じ扱い（Nexus での扱いは今までどおり）。

# 7. 実績（18 行目）
元のゲームの 18 行目（Pelle 用、今は非表示）を置き換える。19 行目以降は引き続き非表示。

| ID | 条件 | 報酬 |
|---|---|---|
| 181 | Depth Core を買う | |
| 182 | Deep Studies を 3 つ同時に持つ | Depth +1 |
| 183 | 2 段目を 3 つとも持つ | |
| 184 | Depth 8 | EP の自動獲得（4.5） |
| 185 | 3 段目の 3 種類を、それぞれ一度は持ったことがある | |
| 186 | Abyss を買う | |
| 187 | TT 1e50 | |
| 188 | NP 1e25 | |

- 185 は、持ったことのある 3 段目をセーブデータに記録して判定する。
- 名前は実装のときに決める。

# 8. 画面

## 8.1 Time Studies のツリーの下
- 新しいタブは作らず、Time Studies のツリーの一番下（Dilation と Time Dimension 5〜8 のスタディの下）に続けて置く（ユーザーの希望）。
- 元のツリーと同じく、上の段とのつながりを線で描く。
- スマホでは、ツリーが今より 4 段ぶん縦に長くなる。画面幅に合わせる縮小（phone-fit）は横幅で決まるので、文字の大きさは変わらない。
- 並びは上から順に:

1. 見出しと、Depth（使用中 / 上限）、Depth の購入ボタン（次の費用）
2. ツリー（4 段、3 列）。持っているもの・買えるもの・買えないものを色分けする。スタディには名前、効果、今の倍率（M1・T2 のように値が変わるもの）、費用（TT と Depth）を出す
3. 振り直しボタン（ON／OFF。元の Time Studies の振り直しとは別で、次の Nexus で働く）

- TT の所持量は、タブ上部の元の表示を使う。プリセットは元の Time Studies のプリセットを使う（3.4）。

![ツリーの下に続けた形のイメージ（iPhone 幅、実装前の図）](mock_tab.png)

## 8.2 統計タブ
Aspects 欄の下に「Deep Studies」欄を追加する（解禁後のみ）:

- Depth（使用中 / 上限）
- 持っているスタディ

## 8.3 色

| 変数 | 色 | 用途 |
|---|---|---|
| --color-deep | #5c6bc0 | 見出し、Core、枠 |
| --color-deep-owned | #3f51b5 | 持っているスタディ |

# 9. セーブデータ（予定）
`player.nexus.deep` を追加する。

| キー | 型・初期値 | 内容 |
|---|---|---|
| unlocked | false | Depth Core を買ったか |
| studies | 配列（空） | 持っているスタディの ID |
| spentTT | Decimal（0） | スタディに使った TT（振り直しで戻す量） |
| depthBought | 数値（0） | Depth を買った回数 |
| respec | false | 次の Nexus で振り直すか |
| pathsTried | 配列（空） | 持ったことのある 3 段目（実績 185 用） |

- 上限より先の購入回数は、本家と同じ場所（ID の `purchases`、`player.IPMultPurchases`、`player.dilation.rebuyables[2]`）に足していく。新しいセーブデータは要らない。

# 10. 調整用の値（予定）
`src/core/deep-studies.js` の `DEEP_CONFIG` にまとめる。

| キー | 仮の値 | 意味 |
|---|---|---|
| coreCost | 5e21 | Depth Core の費用（NP） |
| coreBondLevels | 100 | Depth Core の条件（Bond Upgrade 合計） |
| baseDepth | 3 | 最初の Depth |
| depthBaseCost | 2e21 | Depth の最初の費用（NP） |
| depthCostMult | 4 | Depth を 1 つ買うごとの費用の倍率 |
| tierCosts | 1e40・1e42・1e44・1e46 | 段ごとの TT |
| tierDepth | 1・1・2・3 | 段ごとの Depth |
| 各効果の値 | 4.2 の表のとおり | |
| passiveEPPercent | 0.01 | EP の自動獲得の割合（毎秒） |
| overCapCostPow | 2 | ID と IP ×2 で、上限より先の 1 回ごとの費用の倍率を何乗するか |
| tgThresholdStep | 0.98 | 39 回目から先の 1 回ごとの倍率 |
| tgThresholdFloor | 0.25 | 39 回目から先の下限 |

# 11. バランスと検証の計画

## 11.1 目標
- Depth Core の購入から約 1 週間で、Depth 11 と Abyss まで届く。
- 3 段目の 3 本の道は、どれを選んでもそれぞれの遊び方で役に立つ。

## 11.2 気をつけること
- **跳ね返り**：第2章では、効果が EP → NP → Energy → Bond に跳ね返って、予定の数十倍の速さで進んだ。第3章では M1・M3（NP）、M2（NU が増えて EP が伸びる）、S2（Energy）で同じことが起こりうる。累乗の効果は入れず掛け算だけにしたが、それでも速すぎれば値を下げる。
- **EP の自動獲得**：EP が NP に、NP が Energy に跳ね返る。自動 Eternity ありとなしの両方で、NP の伸びが変わりすぎないか確かめる。速すぎれば割合を下げるか、解禁を後ろ（実績 186 など）にずらす。
- **上限の緩和**：ID の購入上限と IP ×2 は IP を、Tachyon Galaxy は Antimatter Dimensions を通して EP と NP に跳ね返る。特に Tachyon Galaxy が約 1.35 倍になる効き目は大きいので、緩和あり・なしで NP の伸びを比べる。
- **Abyss**：Bond Upgrade が一気に安くなるので、第2章の実績 176・177 がすぐ取れるようになる。それでよいか検証で確かめる。
- **TT の量**：第2章の終わりで TT は 1 日に約 2.6e42 増える。T1・T3 を取らないと、1e46 の Abyss に届くまで長くかかる。M 列や S 列を選んだときに届く時期も確かめる。

## 11.3 検証の手順（第2章と同じ）
1. 各効果を Lv0 と比べて、数値が指定どおりに掛かるか確かめる。
2. 振り直し・プリセット・セーブして読み直したときの値を確かめる。
3. ユーザーの遊び方の再現で、Depth Core の購入から 1 週間流す。3 段目は M・T・S のそれぞれで流して比べる。
4. 毎周 Dilation に入りっぱなしでも暴走しないか確かめる。
5. オフライン 1 時間でも進むか確かめる（EP の自動獲得を含む）。
6. iPhone の画面サイズで表示を確かめる。

# 12. 決まったこと

| 項目 | 案 |
|---|---|
| 章の長さ | 決定：第2章と同じ約 1 週間 |
| 置き場所 | 決定：元の Time Studies のツリーの下に続けて置く |
| 効果と構成 | 決定：4.2 の表を出発点にし、実装時のテストで判断して変える |
| EP の自動獲得 | 実績 184（Depth 8）の報酬、毎秒 1%（4.5） |
| 「IP の購入上限」が指すもの | 決定：ID の購入上限（5.2）と IP ×2（5.3）の両方 |
| ID の購入上限の時期 | 決定：実装時に調整し、第3章で要らなければ第4章以降に回す |
| 上限より先の費用 | 1 回ごとの倍率を 2 乗（後で調整） |
| Tachyon Galaxy の閾値 | 39 回目から下限 0.25 まで、リセットなし |

# 13. 関係するファイル（予定）

| ファイル | 内容 |
|---|---|
| src/core/deep-studies.js（新規） | 設定値、スタディ・Depth・振り直し・プリセットの処理 |
| src/core/player.js | セーブデータの初期値 |
| src/core/nexus.js | 獲得 NP、NU のコスト、振り直しの実行 |
| src/game.js | EP の自動獲得（applyAutoprestige） |
| src/core/dimensions/infinity-dimension.js | ID の購入上限と、その先の費用 |
| src/core/infinity-upgrades.js、src/core/secret-formula/infinity/infinity-upgrades.js | IP ×2 の上限 |
| src/core/secret-formula/eternity/dilation-upgrades.js、src/core/dilation.js | Tachyon Galaxy の閾値 |
| src/core/dilation.js | TP と DT の効果 |
| src/core/flux.js | FD の効果 |
| src/core/aspects.js | Energy・Bond の生産・Bond Upgrade のコスト |
| src/core/secret-formula/achievements/normal-achievements.js | 実績 181〜188 |
| src/core/secret-formula/multiplier-tab/*.js | 倍率内訳の項目 |
| src/components/tabs/time-studies/time-study-tree-layout.js | ツリーに Deep Studies の段を足す |
| src/components/tabs/time-studies/DeepTimeStudy.vue（新規） | Deep Studies のボタン |
| src/components/tabs/time-studies/TimeStudiesTab.vue | Depth の表示と購入、振り直しボタン |
| src/core/time-studies/ 以下 | プリセットと文字列の書き出し・読み込みに Deep Studies を含める |
| src/components/tabs/nexus/NexusUpgradesTab.vue | Depth Core |
| src/components/tabs/statistics/StatisticsTab.vue | 統計の Deep Studies 欄 |
| public/stylesheets/styles.css | 色の変数 |

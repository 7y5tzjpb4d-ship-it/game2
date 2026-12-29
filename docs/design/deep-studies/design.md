# 1. 概要

## 1.1 この資料について
- 第3章「Deep Studies」の**実装後の版**です。仕様案（2026年12月26日・28日版）から、実装とシミュレーションの結果で変えたところを反映しています。変えたところと理由は 11 章にまとめています。
- 数値は、第2章と同じくユーザーの遊び方を再現したシミュレーションで、Depth Core の購入から 1 週間分以上流して決めました。
- 「章」は開発上の呼び名で、ゲーム内には出しません。

## 1.2 位置づけ
- Aspects と Bonds（第2章）の次に解禁される要素です。
- 第2章の終わりには、TT が使い道のないまま大量に貯まり、NP も NU が高くなって使いにくくなっています。第3章では、この **TT と NP の使い道**を作ります。
- 長さは、Depth Core の購入から約 1 週間で、全部のスタディ（Depth 11 と Abyss）まで届くようにしました（11.2）。

## 1.3 前提にした状態（第2章の終わり、Aspect Core の購入から約 7 日）

| 項目 | 値 |
|---|---|
| TT | 9.6e42（毎秒 3e37 増える） |
| NP | 4.4e21（1 回の Nexus で 5.65e18、163 秒） |
| 次の NU | 5.9e21（全部 Lv27） |
| Bond Upgrade 合計 | 102 Lv |
| Flux Boost | 16 |
| Time Studies | Dilation のスタディまで全部購入済み |
| EC | 全部 5 回クリア |

## 1.4 基本の流れ
1. Bond Upgrade 合計 100 Lv で、NP 5e21 を払って **Depth Core** を買う（1 回きり）。
2. Eternity タブに **Deep Studies** のサブタブが出る。
3. スタディを **TT** で買う。同時に持てる数は **Depth** の枠で決まる。
4. Depth は **NP** で買って増やす（永続、最大 11）。
5. 振り直し（次の Nexus で全部外して TT を戻す）とプリセットで、遊び方に合わせて構成を変える。
6. Depth 8 で実績 184 を取ると、**EP の自動獲得**が始まる（4.5）。
7. Depth Core と同時に、IP ×2 と Tachyon Galaxy の閾値（DU）の購入上限が緩む（5 章）。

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

- 購入画面は第2章の Aspect Core と同じ形（条件の進み具合のバー 2 本）。
- 購入後は欄が「Deep Studies unlocked: they are at the bottom of the Time Studies tree.」の 1 行になる。

# 3. TT と Depth

## 3.1 役割

| | TT | Depth |
|---|---|---|
| 役割 | 各スタディの代金 | 同時に持てるスタディの枠 |
| 増やし方 | 今までどおり自動で貯まる | NP で買う。最初は 3、実績 182 で +1 |
| 振り直しで | 全額戻る | 戻らない（永続） |

## 3.2 Depth の費用
決まった値の表にした（7 回で終わり）。

| 何回目 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Depth | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| 費用（NP） | 2e21 | 2e23 | 2e26 | 2e30 | 2e33 | 1e35 | 1e36 |

- 全部のスタディ（Depth 合計 11）を持つには 7 回の購入が要る。7 回買うとボタンは「Depth is at its maximum」になる。
- 仕様案の「2e21 × 4^n」（7 回で合計 1.1e25）では、Core 購入から 1 時間ほどで全部買えてしまった（11.1）。

## 3.3 振り直し
- ボタン「Respec Deep Studies on next Nexus」を ON にすると、次の Nexus のときに持っているスタディを全部外し、使った TT を全額戻す（元の Time Studies の振り直しと同じ）。
- Depth は戻らない。

## 3.4 プリセット
- 専用の枠は作らず、元の Time Studies のプリセット（6 枠）に含める。保存すると Deep Studies も一緒に記録され、読み込むと TT と Depth の許す範囲で一緒に買い直す。
- 文字列では、元の文字列の後ろに `deep:` を付けて ID を並べる。例：`11,21,31|0 deep:M1,T1,T2`。`deep:` だけの文字列も読み込める。読み込み画面に「Deep Studies: …」の行が出る。

# 4. スタディ

## 4.1 ツリー

```
   [M1]     [T1]     [S1]      1 段目  TT 1e40  Depth 1
    |        |        |
   [M2]     [T2]     [S2]      2 段目  TT 1e42  Depth 1
    |        |        |
   [M3]  or [T3] or [S3]       3 段目  TT 1e45  Depth 2（3 つのうち 1 つだけ）
     \       |       /
          [Abyss]              4 段目  TT 1e50  Depth 3
```

- 2 段目は、同じ列の 1 段目を持っているときだけ買える（M2 は M1、T2 は T1、S2 は S1）。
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
| M3 | Nexus Path | 1e45 | 2 | 獲得 NP ×5 |
| T3 | Tachyon Path | 1e45 | 2 | 獲得 TP ×10、獲得 DT ×100 |
| S3 | Aspect Path | 1e45 | 2 | Bond の生産 ×300 |
| Abyss | Abyss | 1e50 | 3 | Bond Upgrade のコスト ÷1000 |

## 4.3 効果の補足
- **M1**：今持っている TT で決まる（TT 1e43 なら ×6.56）。TT が 10 未満なら ×1。
- **T1・T3**：TT の生成は TP に比例するので、TT の増え方も同じ倍率で伸びる。DT も TP を通して伸びる。
- **T2**：DT 1e92.8 で ×1.9e9。Flux の DT 効果（第1章）とは別に掛かる。
- **S2**：Energy だけ 3 倍にする。NP は増えない。
- **S3**：Bond Upgrade の Lv25 から先はコストの伸びが ×10 なので、生産 ×300 は 1 つの Upgrade あたり約 2.5 Lv 分になる。
- **Abyss**：コストを一律に 1000 分の 1 にする（Lv25 から先なら 1 つの Upgrade あたり 3 Lv 分）。仕様案の「1 Lv ごとの伸びを ×3 → ×2.5」は暴走したのでやめた（11.1）。
- 3 列の性格:

| 列 | 向いている遊び方 |
|---|---|
| M（Matter） | Nexus を回して NP を稼ぐ |
| T（Time） | Dilation に入って TP・DT・Flux を伸ばす |
| S（Space） | Aspects と Bonds を育てる |

## 4.4 効果を掛ける場所

| 効果 | ファイル | 掛け方 |
|---|---|---|
| 獲得 NP（M1・M3） | src/core/nexus.js | 掛け算 |
| 獲得 TP（T1・T3） | src/core/dilation.js | 掛け算 |
| 獲得 DT（T3） | src/core/dilation.js | 掛け算 |
| NU のコスト（M2） | src/core/nexus.js | 割り算 |
| FD の倍率（T2） | src/core/flux.js | 掛け算 |
| Energy（S2） | src/core/aspects.js | 掛け算 |
| Bond の生産（S1・S3） | src/core/aspects.js | 掛け算 |
| Bond Upgrade のコスト（Abyss） | src/core/aspects.js | 割り算 |

- 倍率内訳（Multiplier タブ）の NP・TP・DT・FD に「Deep Study」として出る。

## 4.5 EP の自動獲得（実績 184 の報酬）
元の Time Study 181（IP の自動獲得）の EP 版です。

| 項目 | 内容 |
|---|---|
| 効果 | 毎秒、今 Eternity したときに得られる EP の 1% を得る |
| 解禁 | 実績 184（Depth 8、Depth の 4 回目の購入）。シミュレーションでは Core 購入から 4.0 日 |
| 時間の扱い | ゲーム内時間で進む（ゲームスピードが掛かる）。オフライン中も進む |
| Dilation・EC 中 | どちらでも動く。そのとき Eternity して得られる EP の 1% |
| 表示 | Eternity タブと画面上部の EP の横に「(+x EP/s)」 |

- 自動獲得した EP は、「今の Nexus での最大 EP」（`player.records.thisReality.maxEP`）を上げない。上げてしまうと、自動 Eternity の「前回の 1e1000 倍」（X_HIGHEST）の基準が毎秒上がり、自動 Eternity が二度と動かなくなるため（実装時に見つけて直した）。

# 5. 購入上限の緩和

| 項目 | 本家の上限 | 第3章で |
|---|---|---|
| IP ×2 の Infinity Upgrade | 費用 e6,000,000 で終わり（330 万回） | 緩和した（5.2） |
| DU「Tachyon Galaxy の閾値を下げる」 | 38 回 | 緩和した（5.3） |
| Infinity Dimensions の購入回数（1〜7） | 200 万回 | **第4章以降に回した**（5.4） |

## 5.1 共通の考え方
- Tesseract のような別の購入物は作らない。本家の上限の回数を超えても**そのまま買い続けられる**ようにし、その代わり上限より先は費用の伸びを重くする。
- 解禁は Depth Core の購入。それまでは本家どおりの上限で止まる。
- 自動購入（IP ×2 の自動購入、Buy Max）も、上限より先まで買う。

## 5.2 IP ×2
| 項目 | 内容 |
|---|---|
| 緩和後 | 上限なし。e6e6 より先は 1 回ごとに費用 ×1e20（本家の ×1e10 の 2 乗） |
| 画面 | ボタンに「(Past the old cap: cost ×1e20 per purchase)」 |
| 確認 | 上限の先で費用 ×1e20・効果 ×2 が正確に掛かる。Buy Max で 19 万回買って、費用と効果が計算どおり |

## 5.3 Tachyon Galaxy の閾値（DU）
本家では 38 回買うと、閾値のうち DU で下がる部分が 0 になり、残りの「0.35」の部分だけが残る（倍率は約 ×1.306）。39 回目から先を買えるようにして、この 0.35 の部分を下げる。

| 項目 | 内容 |
|---|---|
| 39 回目から | 0.35 の部分が 1 回ごとに ×0.99 |
| 下限 | 0.25（72 回目で届く）。ここで買えなくなる |
| 費用 | 39 回目 1e82、そこから 1 回ごとに ×1e5 |
| リセット | 39 回目から先は、DT と Tachyon Galaxy をリセット**しない**（放置で買えるように） |
| 画面 | 説明が「Lower the Tachyon Galaxy threshold further」になり、次の倍率を出す |

- 仕様案（1 回ごとに ×0.98、費用 ×100）では、Tachyon Galaxy の増え方が速すぎて大きな加速になった（11.1）。
- シミュレーションの 1 週間では 53〜55 回ほど。

## 5.4 Infinity Dimensions の購入上限（第4章以降に回した）
- コードは入れてある（`DEEP_CONFIG.liftIDCap` を true にすると有効）。200 万回より先は 1 回ごとの費用の倍率を 2 乗する。
- シミュレーションで、これだけを緩めても Core 購入から 20 分ほどで NP が暴走した。IP がこの時点で e9.8e6 あり、上限の先へ一気に大量に買えるため。ユーザーの了承どおり第4章以降に回す。

# 6. Nexus での扱い
- スタディ・Depth・プリセット・振り直しの設定は Nexus でリセットされない。
- 振り直しを ON にしていたときだけ、Nexus のときにスタディが外れて TT が戻る。
- TT は今までどおり Nexus で消えない（Nexus Milestone「keepTimeStudies」）。
- 上限より先の購入回数も、上限までの回数と同じ扱い。

# 7. 実績（18 行目）
元のゲームの 18 行目（Pelle 用、今は非表示）を置き換えた。19 行目以降は引き続き非表示。

| ID | 名前 | 条件 | 報酬 |
|---|---|---|---|
| 181 | Deeper and deeper | Depth Core を買う | |
| 182 | Three-dimensional thinking | Deep Studies を 3 つ同時に持つ | Depth +1 |
| 183 | Second layer | 2 段目を 3 つとも持つ | |
| 184 | Eight fathoms | Depth 8 | EP の自動獲得（4.5） |
| 185 | Pathfinder | 3 段目の 3 つを、それぞれ一度は持ったことがある | |
| 186 | Into the Abyss | Abyss を買う | |
| 187 | Theorem hoarder | TT 1e50 | |
| 188 | Overflowing Nexus | NP 1e25 | |

- 185 は、持ったことのある 3 段目をセーブデータに記録して判定する。
- 元の 18 行目の報酬を参照していたコードは外した。

# 8. 画面

## 8.1 Deep Studies タブ
- Eternity タブのサブタブ「Deep Studies」（Time Dilation の右、Depth Core を買うと出る）。最初は Time Studies のツリーの一番下に続けて置いたが、ユーザーの要望で別タブにした。
- 上から順に、TT の所持量、見出し「Deep Studies」、Depth（使用中 / 上限）と説明、Depth の購入ボタン（次の費用）、ツリー（4 段 3 列、上の段とのつながりを線で描く）、振り直しボタン。
- スタディには名前、効果、今の倍率（M1・T2）、費用（TT と Depth）を出す。持っているもの・買えるもの・買えないもので色を変える。
- タブ下部の TT の購入欄（プリセットのボタンを含む）を、Time Studies タブと同じく出す。プリセットは元の Time Studies のプリセットを使う（3.4）。

![Deep Studies（iPhone 13 の画面、Depth 11・T の道と Abyss を持っている状態）](shot_tree.png)

## 8.2 NU タブ
- Aspect Core の下に Depth Core の欄（条件のバー 2 本：Bond Upgrade 合計 Lv と NP）。購入後は 1 行の案内になる。

## 8.3 統計タブ
Aspects 欄の下に「Deep Studies」欄（解禁後のみ）: Depth（使用中 / 上限）、持っているスタディ。

## 8.4 色

| 変数 | 色 | 用途 |
|---|---|---|
| --color-deep | #5c6bc0 | 見出し、Core、枠 |
| --color-deep-owned | #3f51b5 | 持っているスタディ |

# 9. セーブデータ
`player.nexus.deep` を追加した。

| キー | 型・初期値 | 内容 |
|---|---|---|
| unlocked | false | Depth Core を買ったか |
| studies | 配列（空） | 持っているスタディの ID |
| spentTT | Decimal（0） | スタディに使った TT（振り直しで戻す量） |
| depthBought | 数値（0） | Depth を買った回数 |
| respec | false | 次の Nexus で振り直すか |
| pathsTried | 配列（空） | 持ったことのある 3 段目（実績 185 用） |

- 上限より先の購入回数は、本家と同じ場所（`player.IPMultPurchases`、`player.dilation.rebuyables[2]`）に足していく。

# 10. 調整用の値
`src/core/deep-studies.js` の `DEEP_CONFIG` にまとめた。

| キー | 値 | 意味 |
|---|---|---|
| coreCost | 5e21 | Depth Core の費用（NP） |
| coreBondLevels | 100 | Depth Core の条件（Bond Upgrade 合計） |
| baseDepth | 3 | 最初の Depth |
| depthCosts | 2e21・2e23・2e26・2e30・2e33・1e35・1e36 | Depth の費用（NP） |
| tierCosts | 1e40・1e42・1e45・1e50 | 段ごとの TT |
| tierDepth | 1・1・2・3 | 段ごとの Depth |
| matterDepthPow 〜 abyssCostDivisor | 4.2 の表のとおり | 各効果の値 |
| passiveEPPercent | 0.01 | EP の自動獲得の割合（毎秒） |
| overCapCostPow | 2 | 上限より先の 1 回ごとの費用の倍率を何乗するか（IP ×2・ID） |
| liftIDCap / liftIPMultCap / liftTGCap | false / true / true | どの上限を緩めるか |
| tgThresholdStep | 0.99 | DU の 39 回目から先の 1 回ごとの倍率 |
| tgOverCapIncrement | 1e5 | DU の 39 回目から先の 1 回ごとの費用の倍率 |
| tgThresholdFloor | 0.25 | DU の 39 回目から先の下限 |

第2章の `ASPECT_CONFIG`（`src/core/aspects.js`）に足したもの（11.1）:

| キー | 値 | 意味 |
|---|---|---|
| costSoftcapLevel | 25 | この Lv から先は Bond Upgrade のコストの伸びを変える |
| costMultPastSoftcap | 10 | その先の 1 Lv ごとのコストの倍率（それまでは ×3） |

# 11. バランスと検証

## 11.1 調整の経緯
シミュレーションは第2章と同じく、ユーザーの遊び方の再現（放置、DU「TP ×3」を買ったら Dilation に入り更新したら抜ける、NP の伸びが止まったら Nexus して買える NU を買う、自動 Eternity は前回の 1e1000 倍、tick 33ms）。Depth Core は買えるようになった時点で買い、スタディは道ごとの順番で、Depth は NU より先に買う。

| 案 | 内容 | 結果 |
|---|---|---|
| 仕様案 | Depth 2e21×4^n、TT 1e40〜1e46、上限の緩和 3 つ | 約 20 分で全部のスタディ、1 時間ほどで NP が e999（暴走） |
| ID の上限だけ緩和 | | 20 分ほどで暴走。ID の緩和は第4章以降へ |
| Tachyon Galaxy（×0.98、費用 ×100） | | 大きな加速。×0.99・費用 ×1e5 に |
| 緩和なし | 仕様案の Depth の費用 | 12〜15 時間で全部のスタディ。Depth の費用が安すぎる |
| Depth の費用を急に | 2e21・2e23・2e26・2e30・2e33・2e36・2e39、TT 1e45・1e50 | Depth 8 は 4.0 日で目安どおり。T の道で Depth 10 が 6.4 日、11 は 1 週間を大きく超える |
| 最後の 2 つを 1e35・1e36 | | T の道で 7.1 日に Abyss。ただしその後、1 回の Nexus の NP が 1 時間に約 10 倍ずつ伸びる暴走 |
| Abyss を ÷1000 に | 仕様案の「×3 → ×2.5」をやめる | それでも暴走（Lv が一気に増えると起きる） |
| Bond Upgrade の Lv25 から先を ×10 | 第2章の値の変更 | Abyss の後も 6〜7 時間に約 10 倍で落ち着く（それまでは 12 時間に約 10 倍） |
| M3 | ×3 → ×10 → ×5 | ×3 は Depth 10 が 7 日、×10 は 5.6 日で Abyss、×5 は 6.8 日 |
| S3 | ×10 → ×50 → ×300 | Lv25 から先は生産 ×x が log10(x) Lv 分にしかならないため、×50 では Depth 10 で止まった。×1000 は 6.6 日、×300 は 7.1 日 |

- 暴走の仕組み: Bond Upgrade の効果は、掛かる先（AD の倍率、EP、Flux など）が大きくなるほど 1 Lv の価値が上がる。NP が増える → Energy が増える → Bond が増える → Lv が上がる → NP が増える、の跳ね返りが、Lv が多いところで一定の強さを超えると、伸びが止まらなくなる。Lv25 から先のコストの伸びを重くして、跳ね返りを弱めた。

## 11.2 進行の目安（採用値、Depth Core の購入から）
4 日目（Depth 8）までは、どの道でも同じスタディ（1・2 段目の 6 つ）を持つので共通。

| Core 購入から | 出来事 | NP | NU | Bond Upgrade 合計 | DU 回数 |
|---|---|---|---|---|---|
| 0 分 | 実績 181・182、M1・T1・S1・T2 | 3.7e20 | 27 | 102 | 41 |
| 42 分 | Depth 5（M2） | | | | |
| 4.9 時間 | Depth 6（S2）、実績 183 | | | | |
| 14.3 時間 | 実績 188（NP 1e25） | | | | |
| 17.9 時間 | 実績 187（TT 1e50） | | | | |
| 23.0 時間 | Depth 7 | 1.3e26（24 時間） | 33 | 144 | 45 |
| 48 時間 | | 1.9e27 | 35 | 165 | 46 |
| 72 時間 | | 2.6e29 | 36 | 180 | 47 |
| 95.4 時間（4.0 日） | Depth 8、3 段目、実績 184（EP の自動獲得） | 1.9e30 | 37 | 189 | 48 |

その先（道ごと）:

| | Depth 9 | Depth 10 | Depth 11・Abyss（実績 186） |
|---|---|---|---|
| T（T3） | 125.4 時間（5.2 日） | 154.0 時間（6.4 日） | 172.7 時間（7.2 日） |
| M（M3） | 121.0 時間（5.0 日） | 145.4 時間（6.1 日） | 163.0 時間（6.8 日） |
| S（S3） | 118.2 時間（4.9 日） | 147.8 時間（6.2 日） | 171.1 時間（7.1 日） |

- T の道の 7 日目（168 時間）: NP 2.9e34、NU 42〜43、Bond Upgrade 合計 237、DU 53 回、Tachyon Galaxy 2,097、Flux e598、Flux Boost 29。
- Abyss の後（188 時間）: Bond Upgrade 合計 270〜280（1 つ平均約 30 Lv）、DU 54〜55 回。
- 第2章の実績 176（通貨 1e9）・177（1 本の Bond を全部 Lv15）は、Core 購入から 16.6 時間・18.8 時間で取れた。
- 実績 185（3 段目を 3 つとも持つ）は、振り直しで道を変えないと取れない（シミュレーションでは道を変えていない）。

## 11.3 確認したこと
- 各スタディの効果を、持つ前と後の比で確認（M1 ×6.556 = √(log10 TT)、T1 ×3、S1 ×3、M2 ÷10、T2 ×DT^0.1、S2 の Energy ×3、M3 ×5、T3 TP ×10・DT ×100、S3 ×300、Abyss ÷1000）。どれも指定どおり。
- ツリーの決まり（2 段目は同じ列、3 段目は 1 つだけ、Abyss は 3 段目が要る）、Depth の費用と最大（7 回で止まる）。
- 振り直し（TT が全額戻り、Depth は残る）、実績 181〜188、実績 185 の記録。
- プリセット（Shift+クリックで保存、クリックで読み込み）、文字列の読み込み（`deep:` だけ、元の文字列と一緒）と読み込み画面の表示。
- セーブして読み直しても同じ（spentTT は Decimal のまま）。オフライン 1 時間（1000 tick）でもエラーなく進む。
- EP の自動獲得がゲームスピード込みで毎秒ちょうど 1%。自動 Eternity（前回の 1e1000 倍）が止まらない。
- IP ×2 の上限の先（費用 ×1e20・効果 ×2）、DU の 39 回目（リセットなし、倍率が下がる）。
- Bond Upgrade のコストが Lv25 までは ×3、その先は ×10。Aspects 画面の注記。
- 常に Dilation に入ったままにすると、Eternity も Nexus も起きずに進まない（暴走はしない）。
- iPhone 13 の画面サイズで、ツリー・Depth Core・統計・上部の EP/s の表示（EP/s が ? のアイコンに重なったので短くした）。

# 12. 決まったこと

| 項目 | 内容 |
|---|---|
| 章の長さ | Depth Core の購入から約 1 週間 |
| 置き場所 | Eternity タブの「Deep Studies」サブタブ（当初はツリーの下に続けて置いていた） |
| 効果と構成 | 4.2 の表（仕様案から M3・S3・Abyss と費用を変えた） |
| EP の自動獲得 | 実績 184（Depth 8）の報酬、毎秒 1% |
| IP ×2・Tachyon Galaxy の閾値 | 第3章で緩和（5.2・5.3） |
| ID の購入上限 | 第4章以降に回す（5.4） |
| Bond Upgrade の Lv25 から先 | コストの伸びを ×10 にする（第2章の値の変更） |

# 13. 関係するファイル

| ファイル | 内容 |
|---|---|
| src/core/deep-studies.js（新規） | 設定値、スタディ・Depth・振り直し・プリセット・EP の自動獲得の処理 |
| src/core/player.js | セーブデータの初期値 |
| src/core/nexus.js | 獲得 NP、NU のコスト、Nexus のときの振り直し |
| src/game.js | 毎 tick の処理（EP の自動獲得） |
| src/core/aspects.js | Energy・Bond の生産・Bond Upgrade のコスト（Abyss・Lv25 から先） |
| src/core/flux.js | FD の効果 |
| src/core/dilation.js | TP・DT の効果、Tachyon Galaxy の閾値と DU の費用 |
| src/core/secret-formula/eternity/dilation-upgrades.js | DU の上限・費用・説明 |
| src/core/infinity-upgrades.js、src/core/secret-formula/infinity/infinity-upgrades.js | IP ×2 の上限 |
| src/core/dimensions/infinity-dimension.js | ID の上限（今は無効） |
| src/core/time-studies/time-study-tree.js | 文字列の読み込み・書き出しで `deep:` を扱う |
| src/core/secret-formula/achievements/normal-achievements.js | 実績 181〜188 |
| src/core/secret-formula/multiplier-tab/*.js | 倍率内訳の項目 |
| src/components/tabs/time-studies/DeepStudiesTab.vue・DeepStudiesSection.vue（新規） | Deep Studies のサブタブ |
| src/components/tabs/time-studies/DeepStudyButton.vue（新規） | スタディのボタン |
| src/core/secret-formula/tabs.js、src/components/GameUiComponentFixed.vue | Deep Studies のサブタブ、そのタブでも TT の購入欄を出す |
| src/components/tabs/time-studies/TimeStudiesTab.vue、tt-shop/TimeStudySaveLoadButton.vue、src/components/modals/StudyStringModal.vue | 書き出し、プリセットと文字列 |
| src/components/tabs/nexus/NexusUpgradesTab.vue | Depth Core |
| src/components/tabs/nexus/AspectsTab.vue | Bond Upgrade のコストの注記 |
| src/components/tabs/statistics/StatisticsTab.vue | 統計の Deep Studies 欄 |
| src/components/EternityPointsHeader.vue、src/components/ui-modes/prestige-header/HeaderEternityContainer.vue | EP/s の表示 |
| src/components/tabs/infinity-dimensions/*InfinityDimensionsTab.vue | ID の上限より先の表示（今は出ない） |
| src/components/tabs/infinity-upgrades/IpMultiplierButton.vue | IP ×2 の上限より先の表示 |
| public/stylesheets/styles.css | 色の変数 |

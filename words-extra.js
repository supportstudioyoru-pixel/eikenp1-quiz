// 英検準1級 頻出語彙(大問1・長文でよく出る語)。形式: 英語|品詞(動/名/形/副/熟)|日本語
const RAW_EXTRA = `
abolish|動|廃止する
absorb|動|吸収する / 夢中にさせる
abstract|形|抽象的な
accelerate|動|加速する / 促進する
accumulate|動|蓄積する / 集める
accuse|動|非難する / 告発する
acknowledge|動|認める / 感謝する
adapt|動|適応する / 改作する
adequate|形|十分な / 適切な
adolescent|名|青年期の若者
advocate|動|主張する / 擁護する
affection|名|愛情
aggressive|形|攻撃的な / 積極的な
agile|形|機敏な
alert|形|警戒して / 機敏な
allocate|動|割り当てる
ambiguous|形|あいまいな
ambitious|形|野心的な / 意欲的な
amend|動|修正する / 改正する
analogy|名|類推 / 類似
ancestor|名|祖先
anonymous|形|匿名の
anticipate|動|予期する / 期待する
apparent|形|明白な / 見たところの
appeal|動|訴える / 魅力がある
appetite|名|食欲 / 欲求
appoint|動|任命する
appreciate|動|感謝する / 正しく評価する / (価値が)上がる
apprehensive|形|心配して / 不安な
arbitrary|形|恣意的な / 任意の
arrogant|形|傲慢な
ascend|動|登る / 上昇する
assemble|動|集まる / 組み立てる
assert|動|主張する / 断言する
assess|動|評価する / 査定する
assign|動|割り当てる / 任命する
assume|動|仮定する / (責任を)引き受ける
assure|動|保証する / 安心させる
astonish|動|ひどく驚かせる
attain|動|達成する / 到達する
attribute|動|~のせいにする / ~に帰する
authentic|形|本物の / 信頼できる
authority|名|権威 / 当局 / 権限
autonomous|形|自治の / 自主的な
avert|動|避ける / (目を)そらす
awkward|形|ぎこちない / 気まずい / 扱いにくい
bankrupt|形|破産した
barely|副|かろうじて / ほとんど~ない
barrier|名|障壁 / 柵
bewilder|動|当惑させる
bias|名|偏見 / 先入観
bizarre|形|奇妙な
bleak|形|荒涼とした / 暗い(見通し)
blunt|形|率直な / 鈍い
boast|動|自慢する
boost|動|押し上げる / 増進する
boundary|名|境界
brink|名|瀬戸際 / 縁
brutal|形|残忍な / 容赦ない
bulk|名|大部分 / かさ
burden|名|重荷 / 負担
cancel|動|取り消す / 中止する
candid|形|率直な
capable|形|有能な / ~する能力がある
casualty|名|死傷者 / 犠牲者
catastrophe|名|大惨事
cautious|形|慎重な
cease|動|やめる / 終わる
challenge|動|異議を唱える / 挑戦する
chaos|名|混沌 / 大混乱
characteristic|名|特徴
cherish|動|大切にする / 心に抱く
chronic|形|慢性の / 長引く
circulate|動|循環する / 広まる
cite|動|引用する / 引き合いに出す
civilian|名|民間人
clarify|動|明確にする
clash|動|衝突する / 対立する
coherent|形|筋の通った / 首尾一貫した
collaborate|動|協力する / 共同作業する
collapse|動|崩壊する / 倒れる
combat|動|戦う / 防止に努める
compatible|形|両立できる / 互換性のある
compensate|動|補償する / 埋め合わせる
competent|形|有能な / 十分な
complement|動|補完する
complex|形|複雑な
comply|動|従う / 応じる
comprehensive|形|包括的な
compromise|名|妥協 / 歩み寄り
conceal|動|隠す
concede|動|(しぶしぶ)認める / 譲る
conceive|動|思いつく / 妊娠する
concise|形|簡潔な
condemn|動|非難する / 有罪と宣告する
confess|動|白状する / 告白する
confidential|形|機密の
conform|動|従う / 一致する
consecutive|形|連続した
consensus|名|合意 / 総意
consequence|名|結果 / 重大さ
considerable|形|かなりの
consistent|形|一貫した / 矛盾のない
conspicuous|形|目立つ
constitute|動|構成する / ~に相当する
constrain|動|制約する / 強いる
contaminate|動|汚染する
contemporary|形|現代の / 同時代の
contend|動|競う / 主張する
context|名|文脈 / 背景
contradict|動|矛盾する / 反論する
contrary|形|反対の
contribute|動|貢献する / 寄付する
controversial|形|議論を呼ぶ
convey|動|伝える / 運ぶ
convict|動|有罪と宣告する
cooperate|動|協力する
coordinate|動|調整する / 連携させる
cope|動|うまく対処する
core|名|核心 / 中心部
corrupt|形|腐敗した
counterpart|名|対応する人・物
courageous|形|勇敢な
crisis|名|危機
crucial|形|極めて重要な
crude|形|粗雑な / 天然のままの
cultivate|動|耕す / 養う
curb|動|抑制する
curious|形|好奇心の強い / 奇妙な
cynical|形|冷笑的な / 皮肉な
dazzle|動|目をくらませる / 圧倒する
deadline|名|締め切り
debate|名|議論 / 討論
decay|名|腐敗 / 衰退
deceive|動|だます
decline|動|衰退する / 断る / 減少する
dedicate|動|捧げる / 専念する
deem|動|~とみなす
deficit|名|赤字 / 不足
deliberate|形|故意の / 慎重な
delicate|形|繊細な / 微妙な
demolish|動|取り壊す / 打ち砕く
denounce|動|公然と非難する
deny|動|否定する / 拒否する
deplete|動|使い果たす / 激減させる
depict|動|描写する / 描く
deprive|動|奪う
derive|動|由来する / 引き出す
descend|動|降りる / 由来する
deserve|動|~に値する
designate|動|指定する / 任命する
desperate|形|必死の / 絶望的な
destiny|名|運命
deteriorate|動|悪化する
determine|動|決定する / 突き止める
devastate|動|荒廃させる / 打ちのめす
deviate|動|それる / 逸脱する
devise|動|考案する
devote|動|捧げる / 専念する
diminish|動|減少する / 低下させる
discard|動|捨てる / 処分する
discipline|名|規律 / 訓練
discreet|形|慎重な / 分別のある
dismiss|動|解雇する / 退ける
dispose|動|処分する / 配置する
dispute|名|論争 / 紛争
distinct|形|明確な / 別個の
distract|動|(注意を)そらす
distribute|動|分配する / 配布する
dominate|動|支配する / 優位を占める
donate|動|寄付する
doubtful|形|疑わしい / 確信のない
drastically|副|大幅に / 劇的に
dubious|形|疑わしい / 怪しい
dwell|動|住む / くよくよ考える
eccentric|形|風変わりな
elaborate|形|入念な / 精巧な
elegant|形|優雅な
elementary|形|初歩の / 基本の
eligible|形|資格のある
embarrass|動|恥ずかしい思いをさせる
embrace|動|抱きしめる / 受け入れる
emerge|動|現れる / 明らかになる
eminent|形|著名な / 卓越した
emphasis|名|強調 / 重点
encounter|動|(偶然)出会う / 直面する
endeavor|名|努力 / 試み
endure|動|耐える / 持続する
enormous|形|巨大な
ensure|動|確実にする
enthusiasm|名|熱意
entitle|動|権利を与える / 題をつける
envision|動|思い描く
epidemic|名|流行病 / 蔓延
equip|動|装備させる
erode|動|侵食する / 衰えさせる
essential|形|不可欠な / 本質的な
estimate|動|見積もる / 推定する
evacuate|動|避難させる
evaluate|動|評価する
evident|形|明白な
exaggerate|動|誇張する
exceed|動|超える
excessive|形|過度の
exclude|動|除外する
execute|動|実行する / 処刑する
exempt|形|免除された
exert|動|(力・影響を)及ぼす / 働かせる
exotic|形|異国風の / エキゾチックな
expand|動|拡大する
explicit|形|明白な / 露骨な
extinct|形|絶滅した
extravagant|形|浪費する / 法外な
fabric|名|布地 / 構造
famine|名|飢饉
fascinate|動|魅了する
feasible|形|実行可能な
feeble|形|弱々しい
fierce|形|激しい / 獰猛な
flexible|形|柔軟な
fluctuate|動|変動する
forbid|動|禁じる
formidable|形|手ごわい / 恐ろしい
foster|動|育成する / 促進する
fragile|形|壊れやすい
frantic|形|狂乱した / 必死の
frugal|形|倹約的な
fulfill|動|果たす / 満たす
furious|形|激怒した
generate|動|生み出す / 発生させる
genuine|形|本物の / 誠実な
gigantic|形|巨大な
grasp|動|つかむ / 理解する
gratitude|名|感謝
grief|名|深い悲しみ
grim|形|厳しい / 陰鬱な
guarantee|動|保証する
guilty|形|有罪の / 罪悪感のある
harassment|名|嫌がらせ
harsh|形|厳しい / 過酷な
hasty|形|急いだ / 軽率な
hinder|動|妨げる
hostility|名|敵意
humble|形|謙虚な / 質素な
hypothesis|名|仮説
identical|形|同一の
illusion|名|錯覚 / 幻想
imitate|動|まねる
immigrant|名|(入国してくる)移民
impact|名|影響 / 衝撃
implement|動|実行する / 実施する
implication|名|含意 / 影響
impose|動|課す / 押しつける
impulse|名|衝動
incentive|名|動機づけ / 奨励金
incident|名|出来事 / 事件
incorporate|動|組み入れる / 法人化する
incur|動|(損害・負債を)被る
indicate|動|示す / 指し示す
indifferent|形|無関心な
indispensable|形|不可欠な
inevitable|形|避けられない
infant|名|乳児
infect|動|感染させる
inflict|動|(苦痛を)与える
ingredient|名|材料 / 成分
inhabit|動|居住する
initiate|動|開始する
innovation|名|革新
inquiry|名|問い合わせ / 調査
insist|動|主張する / 要求する
inspire|動|奮い立たせる / 鼓舞する
integrate|動|統合する
integrity|名|誠実さ / 完全性
intense|形|激しい / 強烈な
interpret|動|解釈する / 通訳する
interrupt|動|さえぎる / 中断する
intimate|形|親密な
intricate|形|複雑な / 入り組んだ
invalid|形|無効な
investigate|動|調査する
invoke|動|(法律などを)持ち出す / 呼び起こす
irrelevant|形|無関係な
irritate|動|いらだたせる
jeopardy|名|危機 / 危険
justify|動|正当化する
keen on|熟|~に熱心な
lament|動|嘆く
launch|動|開始する / 発射する
lavish|形|贅沢な / 気前のよい
legitimate|形|合法の / 正当な
lenient|形|寛大な
liable|形|法的責任がある / ~しがちな
likelihood|名|可能性
literal|形|文字どおりの
logical|形|論理的な
lure|動|誘惑する / おびき寄せる
magnitude|名|大きさ / 重大性
maintain|動|維持する / 主張する
mandatory|形|義務的な
manifest|動|明らかにする / 表れる
manipulate|動|巧みに操る
massive|形|巨大な
mediocre|形|平凡な
mere|形|単なる
migrate|動|移住する / (鳥が)渡る
mingle|動|交じり合う / 交流する
miserable|形|惨めな
moderate|形|適度な / 穏健な
modest|形|控えめな / ささやかな
monotonous|形|単調な
mortal|形|死ぬ運命の / 致命的な
motive|名|動機
mutual|形|相互の / 共通の
naive|形|世間知らずの / 純真な
negligent|形|怠慢な
nevertheless|副|それにもかかわらず
nuisance|名|迷惑(な人・物)
obedient|形|従順な
objective|名|目的 / 目標
oblige|動|義務づける / 恩恵を施す
obscure|形|不明瞭な / 無名の
obsolete|形|時代遅れの
obstacle|名|障害(物)
obtain|動|入手する
obvious|形|明らかな
occupy|動|占める / 従事させる
odd|形|奇妙な / 奇数の
offend|動|気分を害する
ongoing|形|進行中の
opponent|名|対戦相手 / 反対者
oppress|動|圧迫する / 虐げる
optimal|形|最適の
outcome|名|結果
outrage|名|激怒 / 暴行
overlook|動|見落とす / 大目に見る
overwhelm|動|圧倒する
paradox|名|逆説 / パラドックス
parallel|形|平行の / 類似した
partial|形|部分的な / 不公平な
perceive|動|知覚する / 理解する
perish|動|滅びる / 死ぬ
permanent|形|永久の
perpetual|形|絶え間ない / 永続的な
persist|動|固執する / 持続する
pessimistic|形|悲観的な
plausible|形|もっともらしい
plunge|動|急落する / 飛び込む
ponder|動|熟考する
portray|動|描写する / 演じる
pose|動|(問題などを)引き起こす / ポーズをとる
potential|名|潜在能力 / 可能性
precise|形|正確な
predecessor|名|前任者
predominant|形|優勢な / 支配的な
prejudice|名|偏見
premature|形|時期尚早の / 早産の
presume|動|推定する / 思い込む
pretend|動|ふりをする
prevail|動|普及する / 勝つ
previous|形|以前の
prior|形|事前の / 優先する
profound|形|深い / 重大な
prohibit|動|禁止する
prolong|動|延長する
prominent|形|目立つ / 著名な
prompt|形|迅速な
propel|動|推進する
property|名|財産 / 特性
proportion|名|割合 / 均衡
prosecute|動|起訴する
protest|動|抗議する
prudent|形|慎重な / 賢明な
pursue|動|追求する / 追跡する
radical|形|根本的な / 急進的な
random|形|無作為の / 手当たり次第の
rational|形|理性的な / 合理的な
reckless|形|無謀な
reconcile|動|和解させる / 調和させる
recruit|動|採用する / 募集する
reform|名|改革
refrain|動|控える
refute|動|論破する / 反論する
regain|動|取り戻す
regulate|動|規制する / 調節する
reinforce|動|強化する
reject|動|拒絶する
relevant|形|関連のある
reliable|形|信頼できる
reluctance|名|気が進まないこと
remarkable|形|注目に値する / 著しい
remedy|名|治療法 / 改善策
render|動|~にする / 提供する / 表現する
renew|動|更新する / 再開する
repeal|動|廃止する
reproduce|動|複製する / 繁殖する
reputation|名|評判
resign|動|辞職する
resilient|形|回復力のある / 弾力のある
resolve|動|解決する / 決意する
resort|名|リゾート / 頼みの綱
restore|動|回復させる / 修復する
retain|動|保持する
retire|動|引退する
reveal|動|明らかにする
revenue|名|収入 / 歳入
revive|動|復活させる
revolution|名|革命 / 大変革
rigorous|形|厳格な / 厳密な
ritual|名|儀式 / 決まった習慣
robust|形|頑丈な / 力強い
rural|形|田舎の
scarce|形|乏しい / 不足した
scheme|名|計画 / 陰謀
scrutiny|名|綿密な調査
seldom|副|めったに~ない
sensible|形|分別のある / 賢明な
shatter|動|粉々にする / 打ち砕く
shrewd|形|抜け目のない
significant|形|重要な / 著しい
skeptical|形|懐疑的な
solemn|形|厳粛な
soar|動|急上昇する
spontaneous|形|自発的な / 自然に起こる
sporadic|形|散発的な
stable|形|安定した
stagnant|形|停滞した / よどんだ
steady|形|着実な / 安定した
stern|形|厳格な
strive|動|努力する
submit|動|提出する / 服従する
subsequent|形|その後の
subtle|形|微妙な / 繊細な
suffice|動|十分である
superficial|形|表面的な / 浅い
superior|形|優れた / 上位の
suppress|動|抑圧する / 抑える
surpass|動|~を上回る
susceptible|形|影響を受けやすい / 感染しやすい
suspend|動|一時停止する / 吊るす
sympathy|名|同情 / 共感
tactic|名|戦術 / 策略
tangible|形|触れられる / 具体的な
tedious|形|退屈な / 退屈で長い
tempt|動|誘惑する
tenant|名|借家人 / テナント
tense|形|緊張した
terminate|動|終了させる / 解雇する
testify|動|証言する
threshold|名|敷居 / 入り口 / 境目
tolerate|動|許容する / 耐える
trait|名|特性 / 特徴
transform|動|変形させる / 一変させる
transmit|動|伝達する / 送信する
trivial|形|ささいな
ultimate|形|最終的な / 究極の
undergo|動|経験する / (手術などを)受ける
unify|動|統一する
urge|動|促す / 強く勧める
utmost|形|最大限の
vacant|形|空いている
vague|形|あいまいな
valid|形|有効な / 妥当な
vanish|動|消える
vehicle|名|乗り物 / 手段
vengeance|名|復讐
verify|動|確かめる / 検証する
versatile|形|多才な / 用途の広い
vigorous|形|精力的な / 活発な
violate|動|違反する / 侵害する
virtue|名|美徳 / 長所
visible|形|目に見える
vivid|形|鮮明な / 生き生きとした
vulnerable|形|傷つきやすい / 脆弱な
wander|動|歩き回る / さまよう
whisper|動|ささやく
withdraw|動|撤退する / 引き出す / 撤回する
witness|動|目撃する
worship|動|崇拝する
yearn|動|切望する
zeal|名|熱意 / 熱狂
`;

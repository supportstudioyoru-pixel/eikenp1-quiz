// 英検準1級 頻出の句動詞・イディオム(大問1の句動詞問題・長文より)。形式: 英語表現|熟|日本語
const RAW_IDIOM = `
account for|熟|~を説明する / ~の割合を占める
allow for|熟|~を考慮に入れる
back up|熟|支持する / バックアップをとる
bring about|熟|引き起こす
bring up|熟|(話題を)持ち出す / 育てる
break down|熟|故障する / 分解する / 取り乱す
break out|熟|(戦争・火事が)勃発する
break through|熟|突破する
build up|熟|増強する / 築き上げる
call off|熟|中止する
carry on|熟|続ける
carry out|熟|実行する
catch on|熟|流行する / 理解する
catch up with|熟|~に追いつく
check out|熟|(ホテルを)出る / 調べる
cheer up|熟|元気づける / 元気を出す
come across|熟|偶然出会う / 見つける
come down with|熟|(病気に)かかる
come up with|熟|思いつく / 考え出す
cut back on|熟|~を削減する
cut down on|熟|~を減らす
deal with|熟|対処する / 扱う
die out|熟|絶滅する / 消える
dispose of|熟|処分する
do away with|熟|廃止する / 取り除く
do without|熟|~なしで済ませる
dwell on|熟|~をくよくよ考える
end up|熟|結局~になる
fall behind|熟|遅れる
fall for|熟|(人に)惚れる / (策略に)だまされる
figure out|熟|理解する / 解決する
fill in for|熟|~の代理を務める
find out|熟|見つけ出す / 知る
get along with|熟|~と仲良くやる
get away with|熟|(悪事を)うまく逃れる
get by|熟|なんとかやっていく
get over|熟|(病気・困難から)立ち直る
get through|熟|(困難を)乗り越える / 電話が通じる
give in|熟|降参する / 屈する
give off|熟|(光・においを)発する
give out|熟|配る / 尽きる
give up|熟|あきらめる
go along with|熟|~に賛成する / 従う
go through|熟|経験する / 調べる
go off|熟|(爆弾が)爆発する / (警報が)鳴る
hand in|熟|提出する
hand out|熟|配る
hold back|熟|抑える / ためらう
hold on|熟|待つ / しがみつく
hold up|熟|持ちこたえる / 遅らせる / 強盗する
keep up with|熟|~に遅れずについていく
leave out|熟|省く / 除外する
let down|熟|失望させる
look after|熟|世話をする
look down on|熟|見下す
look forward to|熟|~を楽しみに待つ
look into|熟|調査する
look up to|熟|尊敬する
make up for|熟|埋め合わせをする
make out|熟|理解する / 見分ける
make up|熟|作り上げる / 構成する / 仲直りする
mix up|熟|混同する
opt for|熟|~を選ぶ
pass away|熟|亡くなる
pay off|熟|(努力が)実を結ぶ / 完済する
point out|熟|指摘する
pull over|熟|(車を)道路脇に寄せる
put off|熟|延期する
put out|熟|(火を)消す / 出版する
put up with|熟|我慢する
rely on|熟|~に頼る
result in|熟|~という結果になる
run into|熟|偶然出会う / ぶつかる
run out of|熟|~を使い果たす
see off|熟|見送る
set off|熟|出発する / 引き起こす / 爆発させる
set up|熟|設立する / 設置する
settle down|熟|落ち着く / 定住する
show off|熟|見せびらかす
show up|熟|現れる
shut down|熟|閉鎖する / 停止する
sign up for|熟|~に申し込む
slow down|熟|速度を落とす
stand for|熟|~を表す / 象徴する
stand out|熟|目立つ
stand up for|熟|擁護する
step down|熟|辞任する
take over|熟|引き継ぐ / 乗っ取る
take part in|熟|~に参加する
take up|熟|(趣味などを)始める / (場所を)占める
tell apart|熟|見分ける
think over|熟|熟考する
throw away|熟|捨てる
throw up|熟|吐く
try out|熟|試す
turn down|熟|断る / (音量を)下げる
turn in|熟|提出する / 就寝する
turn out|熟|~だと判明する / 生産する
use up|熟|使い果たす
wear out|熟|すり減らす / 疲れ果てさせる
work out|熟|解決する / うまくいく / 運動する
at stake|熟|危機に瀕して / 懸かって
at random|熟|無作為に
at the expense of|熟|~を犠牲にして
by all means|熟|ぜひとも / どうぞ
by no means|熟|決して~ない
for the time being|熟|当分の間
in charge of|熟|~を担当して
in terms of|熟|~の観点から
in the long run|熟|長い目で見れば
in advance|熟|前もって
in favor of|熟|~に賛成して
in line with|熟|~に沿って
in the face of|熟|~に直面して
in the wake of|熟|~の余波で / ~の後に続いて
on behalf of|熟|~を代表して
on the verge of|熟|今にも~しようとして
on account of|熟|~のために
out of the question|熟|問題外の / 不可能な
over the course of|熟|~の間に
to a large extent|熟|大部分は
under the circumstances|熟|そのような状況では
a matter of course|熟|当然のこと
a blessing in disguise|熟|不幸に見えて実は幸運なこと
break the ice|熟|(緊張を)打ち解けさせる
call it a day|熟|今日はこれで終わりにする
cost an arm and a leg|熟|非常に高くつく
cut corners|熟|手を抜く
face the music|熟|(自分の行いの)報いを受ける
get cold feet|熟|怖じ気づく
hit the nail on the head|熟|的を射る
let the cat out of the bag|熟|秘密をうっかりばらす
miss the boat|熟|好機を逃す
once in a blue moon|熟|ごくまれに
pull someone's leg|熟|人をからかう
rule of thumb|熟|経験則
see eye to eye|熟|意見が一致する
spill the beans|熟|秘密をばらす
take it for granted|熟|当然のことと思う
the last straw|熟|堪忍袋の緒が切れる決定的な出来事
under the weather|熟|体調がすぐれない
`;

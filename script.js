let answered = false;
const questions = [
  {
  question: "Birch還元で用いる代表的な試薬は？",
  answer: ["Na / liq. NH3", "Na NH3", "Na 液体アンモニア", "ナトリウム 液体アンモニア"],
  category: "Birch還元",
  explanation: "芳香環はBirch還元で1,4-シクロヘキサジエンへ部分還元する反応。",
  image: "reaction_img/Birch_Reduction.png"
},
{
  question: "Birch還元で電子供与基を持つベンゼンを還元すると、置換基は二重結合上 ，飽和炭素上のどちらにに残る？",
  answer: "二重結合上",
  category: "Birch還元",
  explanation: "中間体のラジカルが置換基の根元にこないため、置換基は二重結合上に残る。",
  image: "reaction_img/Birch_Reduction.png"
},
{
  question: "Birch還元で電子求引基を持つベンゼンを還元すると、置換基は二重結合上 ，飽和炭素上のどちらにに残る？",
  answer: "飽和炭素上",
  category: "Birch還元",
  explanation: "中間体のラジカルが置換基の根元に来るため、置換基は飽和炭素上に残る。",
  image: "reaction_img/Birch_Reduction.png"
},
{
  question: "Brownヒドロホウ素化で最初にアルケンへ付加する元素は？",
  answer: ["ホウ素", "B"],
  category: "Brownヒドロホウ素化",
  explanation: "ホウ素に結合している水素はすべてアルキルに置換される",
  image: "reaction_img/Brown_Hydroboration.png"
},
{
  question: "Brownヒドロホウ素化したのち過酸化水素と塩基を作用させると得られる生成物はマルコフニコフ則に従うか？",
  answer: ["従わない", "アンチマルコフニコフ"],
  category: "Brownヒドロホウ素化",
  explanation: "アンチマルコフニコフ的にアルコールが生成される．",
  image: "reaction_img/Brown_Hydroboration.png"
},
{
  question: "Cannizzaro反応は塩基性条件下で進行するか？",
  answer: ["進行する","はい"],
  category: "Cannizzaro反応",
  explanation: "えっちなかに，カニッツァーロ",
  image: "reaction_img/Cannizzaro_Reaction.png"
},
{
  question: "Cannizzaro反応は何と何が1:1で得られるか？",
  answer: ["アルコールとカルボン酸"],
  category: "Cannizzaro反応",
  explanation: "えっちなかに，カニッツァーロ",
  image: "reaction_img/Cannizzaro_Reaction.png"
},
{
  question: "Cannizzaro反応が起こるためにアルデヒドがもつ条件は何か？",
  answer: ["α水素を持たないアルデヒド", "α水素をなし","アルファ水素なし","アルファ水素を持たない","アルファ水素をもたない"],
  category: "Cannizzaro反応",
  explanation: "α水素を持つ場合はアルドール反応が起こるため，Cannizzaro反応は進行しない．",
  image: "reaction_img/Cannizzaro_Reaction.png"
},
{
  question: "Claisen転位は何員環遷移状態を経由する？",
  answer: ["6員環遷移状態" , "六員環"],
  category: "Claisen転位",
  explanation: "",
  image: "reaction_img/Claisen_Rearrangement.png"
},
{
  question: "Curtius転位では炭素数は変化する？",
  answer: "変化しない",
  category: "Curtius転位",
  explanation: "ただの転位だからね",
  image: "reaction_img/Curtius_Rearrangement.png" 
},
{
  question: "Curtius転位は言い換えると「[○,○]--転位」？",
  answer: "[3,3]シグマトロピー転位",
  category: "Curtius転位",
  explanation: "軌道考えろよ",
  image: "reaction_img/Curtius_Rearrangement.png" 
},
{
  question: "Beckmann転位は何を出発物質とした転位反応？",
  answer: "オキシム",
  category: "Beckmann転位",
  explanation: "「オキシム」炭素二重結合窒素その先に酸素，C=N-OR",
  image: "reaction_img/Beckmann_Rearrangement.png"
},
{
  question: "Beckmann転位で環状ケトオキシムを用いると何が生成する？",
  answer: "ラクタム",
  category: "Beckmann転位",
  explanation: "みんな大好きε-カプロラクタムとか作れる",
  image: "reaction_img/Beckmann_Rearrangement.png"
},
{
  question: "Barton-McCombie脱酸素化はラジカル反応であるか？",
  answer: ["ラジカル反応である","はい"],
  category: "Barton-McCombie脱酸素化",
  explanation: "ラジカル開始剤はn-Bu3SnH,AIBN",
  image: "reaction_img/Barton-mccombie_deoxygenating.png" 
},
{
  question: "Barton-McCombie脱酸素化はなにを脱離基として反応させるか？",
  answer: ["チオカルボニル" , "ザンテート", "キサンテート",],
  category: "Barton-McCombie脱酸素化",
  explanation: "アルコールをチオカルボニル化させたもの．",
  image: "reaction_img/Barton-mccombie_deoxygenating.png" 
},
{
  question: "アルコールからチオカルボニルの合成において水素化ナトリウムは何の役割を果たすか？",
  answer: "脱プロトン化剤",
  category: "Barton-McCombie脱酸素化",
  explanation: "その後二硫化炭素，ハロゲン化アルキル(ヨウ化メチルなど)を作用させることでチオカルボニルが得られる。",
  image: "reaction_img/Barton-mccombie_deoxygenating.png" 
},
{
  question: "SeO2酸化はアリル位選択的酸化反応であるか？",
  answer: "はい",
  category: "SeO2酸化",
  explanation: "アリル位を位置選択的にアルコール化できる．t-BuOOHなどの酸化剤を用いることでセレンを触媒量にまで減らせる．",
  image: "reaction_img/SeO2.png"
},
{
  question: "Dakin酸化では芳香族アルデヒドを何へ変換するか？",
  answer: ["芳香族アルコール", "フェノール"],
  category: "Dakin酸化",
  explanation: "過酸を用いるためBaeyer-Villiger酸化と似ている．",
  image: "reaction_img/Dakin_Oxidation.png"
},
{
  question: "Friedel-Craftsアシル化で生成する求電子種の名称は？",
  answer: "アシリウムイオン",
  category: "Friedel-Crafts反応",
  explanation: "酸塩化物のハロゲンが取れる",
  image: "reaction_img/Friedel-crafts Acylation_alkylation.png"
},
{
  question: "Friedel-Craftsアシル化用いるAlCl3は酸か塩基か？",
  answer: "ルイス酸",
  category: "Friedel-Crafts反応",
  explanation: "酸ハロゲン化物と反応してアシリウムイオンを生成する．",
  image: "reaction_img/Friedel-crafts Acylation_alkylation.png"
},
{
  question: "1-クロロプロパンでFriedel-Craftsアルキル化を起こすと芳香環に導入される官能基は何か？",
  answer: ["イソプロピル基","1-メチルエチル基"],
  category: "Friedel-Crafts反応",
  explanation: "もっとも安定なカルボカチオンを経由して反応する",
  image: "reaction_img/Friedel-crafts Acylation_alkylation.png"
},
{
  question: "Fischerインドール合成で生成する複素環は何と何が合わさった化合物か？",
  answer: ["ベンゼン環とピロール"],
  category: "Fischerインドール合成",
  explanation: "ピロールは五員環で一個窒素の芳香族性持ち",
  image: "reaction_img/Fischer_Indole_Synthesis.png"
},
{
  question: "Fischerインドール合成は何と何からインドール環を合成するか？(○○,○○と○○)",
  answer: ["アルデヒド,ケトンとアリールヒドラジン"],
  category: "Fischerインドール合成",
  explanation: "ヒドラジンはH2N-NH2",
  image: "reaction_img/Fischer_Indole_Synthesis.png"
},
{
  question: "Fischerインドール合成で生成する中間体の名前は？",
  answer: "ヒドラゾン",
  category: "Fischerインドール合成",
  explanation: "ヒドラゾン:C=N-N←これ，ヒドラジン:H2N-NH2←これ",
  image: "reaction_img/Fischer_Indole_Synthesis.png"
},
{
  question: "Eschweiler-Clarkeメチル化ではなにをメチル化するか？",
  answer: "第一級，第二級アミン",
  category: "Eschweiler-Clarkeメチル化",
  explanation: "まず，ホルムアルデヒドとアミンが反応．その後脱水を経てギ酸と反応．脱二酸化炭素でメチル化の完成．",
  image: "reaction_img/Eschweiler-Clarke_Methylation.png"
},
{
  question: "Eschweiler-Clarkeメチル化で用いる試薬を答えよ(二つ)",
  answer: ["ギ酸とホルムアルデヒド","ギ酸 ホルムアルデヒド"],
  category: "Eschweiler-Clarkeメチル化",
  explanation: "「ほぼ形一緒じゃないですか！！」「これだから素人は！！」",
  image: "reaction_img/Eschweiler-Clarke_Methylation.png"
},
{
  question: "Favorskii転位はαハロケトンへのアルコキシド等の攻撃で反応が進行するアルコキシドが攻撃する場所はどこか？",
  answer: ["α水素","アルファ水素"],
  category: "Favorskii転位",
  explanation: "シクロプロパノン中間体が形成され，さらに，アルコキシドなどが攻撃して反応が進行する．環状なら縮環する．",
  image: "reaction_img/Favorskii_Rearrangement.png"
},
{
  question: "1,3-双極子付加環化反応は「[○+○]環化反応」",
  answer: ["[3+2]環化反応","3+3"],
  category: "1,3-双極子付加環化",
  explanation: "協奏的,立体特異的に進行する．立体配置はフロンティア軌道論で予測できる.",
  image: "reaction_img/1,3-Dipolar_Cycloaddition.png"
},
{
  question: "1,3-双極子(1,3-dipole)は何個のπ電子を含むか？",
  answer: "4π電子",
  category: "1,3-双極子付加環化",
  explanation: "ex)N=N+=N- (アジド), O=N+=O- (ニトロソ化合物), C=C=O (イソシアネート),O=O+-O- (オゾン)など.これらとアルキン,アルケンのような親双極子と付加環化反応を起こす．",
  image: "reaction_img/1,3-Dipolar_Cycloaddition.png"
},
{
  question: "Dieckmann縮合は言い換えると何縮合であるか？",
  answer: ["分子内Claisen縮合","分子内クライゼン縮合"],
  category: "Dieckmann縮合",
  explanation: "クライゼン縮合はエステル同士のアルドール縮合みたいなもん",
  image: "reaction_img/Dickmann_Ccondensation.png"
},
{
  question: "Ene反応は協奏的反応であるか？",
  answer: ["はい","協奏的反応である"],
  category: "Ene反応",
  explanation: "オレフィンとアリル化合物のシグマトロピー反応",
  image: "reaction_img/Ene_Prins_Reaction.png"
},
{
  question: "Ene反応Diels-Alder反応と異なりジエンのπ電子の代わりに何が関与しているか？",
  answer: ["アリル位のsp3炭素のσ電子","aリル位のシグマ電子"],
  category: "Ene反応",
  explanation: "オレフィンとアリル化合物のシグマトロピー反応",
  image: "reaction_img/Ene_Prins_Reaction.png"
},
{
  question: "Prins反応でアルケンと反応する化合物は？",
  answer: ["アルデヒド","カルボニル化合物"],
  category: "Prins反応",
  explanation: "別名:カルボニルエン反応",  
  image: "reaction_img/Ene_Prins_Reaction.png"
},
{
  question: "Ene反応でオレフィンの代わりにカルボニル化合物を用いた場合の反応名を答えよ",
  answer: ["Prins反応","プリンス反応","カルボニルエン反応"],
  category: "Prins反応",
  explanation: "別名:カルボニルエン反応.ホモアリルアルコールを与える．",  
  image: "reaction_img/Ene_Prins_Reaction.png"
},
{
  question: "Erlenmeyer-Plochl合成で生成するアズラクトンは何の前駆体として利用される？",
  answer: "アミノ酸誘導体",
  category: "Erlenmeyer-Plochl合成",
  explanation: "このアズラクトンとかいう形を一回とるの気持ち悪すぎてわらう",
  image: "reaction_img/Erlenmeyer_Azlactone_Synthesis.png"
},
{
  question: "Beckmann_Fragmentationは何と競合するか",
  answer: ["Beckmann転位","ベックマン転位","Beckmann Rearrangement"],
  category: "Beckmann_Fragmentation",
  explanation: "Beckmann転位はオキシムの転位反応．ε-カプロラクタムなどの合成に用いられている．",
  image: "reaction_img/Beckmann_Fragmentation.png"
},
{
  question: "Beckmann_Fragmentatioは何と何を与える開裂反応か．",
  answer: ["ニトリルとカルボカチオン","ニトリル カルボカチオン"],
  category: "Beckmann_Fragmentation",
  explanation: "α位の置換基によってカルボカチオンは様々な化合物に変化する．",
  image: "reaction_img/Beckmann_Fragmentatio.png"
},
{
  question: "Beckmann_Fragmentationはオキシムのα位がどのような原子,置換基であれば優先されるか．",
  answer: ["ヘテロ原子","四級炭素","酸素","窒素","硫黄"],
  category: "Beckmann_Fragmentation",
  explanation: "α-カルボカチオンが安定化されるため開裂が優先される．また，転位後の構造が熱力学的に不安定であっても開裂が優先される．",
  image: "reaction_img/Beckmann_Fragmentation.png"
},
{
  question: "Cope脱離はどのような化合物を加熱すると起こるか．",
  answer: "β水素を持つアミンオキシド",
  category: "Cope脱離",
  explanation: "アミンオキシドは三級アミンに酸素が一つ結合した化合物．R3-N+-O-",
  image: "reaction_img/Cope_Elimination.png"
},
{
  question: "Cope脱離はアルケンを与える．この時の脱離様式をこたえよ．",
  answer: ["syn脱離","シン脱離","Ei脱離"],
  category: "Cope脱離",
  explanation: "シクロヘキサンとかなら選択性ありけり",
  image: "reaction_img/Cope_Elimination.png"
},
{
  question: "Curtius転位においてカルボンやカルボン酸ハライドから誘導されるこの反応の中間体を答えよ．",
  answer: "アシルアジド",
  category: "Curtius_Rearrangement",
  explanation: "アシルアジド;R-C(=O)-N=N+=N-,アシル基に窒素三個がくっついている．",
  image: "reaction_img/Curtius_Rearrangement.png"
},
{
  question: "Curtius転位の最終生成物は何か",
  answer: "イソシアネート",
  category: "Curtius_Rearrangement",
  explanation: "イソシアネート;R-N=C=O.これを加水分解するとアミンが生成．(ホフマン転位と同様)",
  image: "reaction_img/Curtius_Rearrangement.png"
},
{
  question: "アルケンのオゾン分解で最終生成物として得られるのは何か．",
  answer: "カルボニル",
  category: "Harries_Ozonolysis",
  explanation: "生成したカルボニルを亜鉛,ジメチルスルフィド,ホスフィンなどの還元剤で処理するとアルデヒド,ケトンが得られる.過酸化水素などで酸化的処理でカルボン酸が得られる．",
  image: "reaction_img/Harries_Ozonolysis.png"
},
{
  question: "アルケンのオゾン分解で生成する中間体の名称を答えよ．",
  answer: ["オゾニド","ozonide"],
  category: "Harries_Ozonolysis",
  explanation: "オゾニド;炭素二個,酸素三個からなる五員環",
  image: "reaction_img/Harries_Ozonolysis.png"
},
{
  question: "Hofmann転位で生成される中間体の名称を答えよ．",
  answer: "イソシアネート",
  category: "Hofmann_Rearrangement",
  explanation: "イソシアネート;R-N=C=O",
  image: "reaction_img/Hofmann_Rearrangement.png"
},
{
  question: "Hofmann転位の生成物の炭素数は増加しているか減少しているか変わらないか．",
  answer: ["減少している","減少する","減る",],
  category: "Hofmann_Rearrangement",
  explanation: "減炭反応．イソシアネートの加水分解の際に二酸化炭素として出ていく．",
  image: "reaction_img/Hofmann_Rearrangement.png"
},
{
  question: "ホーナー・ワズワース・エモンス反応(HWE反応)ではホスホン酸イリドとアルデヒドの付加反応が起こり何が生成するか．",
  answer: ["α,β-不飽和カルボニル","アルファ,ベータ-不飽和カルボニル"],
  category: "Horner-Wadsworth-Emmon_Reaction",
  explanation: "反応機構はWittig反応と類似の反応機構を経る．",
  image: "reaction_img/Horner-Wadsworth-Emmon_Reaction.png"
},
{
  question: "HVZ反応ではカルボン酸にハロゲンと三価のリンハライドを作用させ.その際どこがハロゲン化されたハロゲン化アシルがえられるか．",
  answer: ["α炭素","アルファ炭素",""],
  category: "HVZ_Reaction",
  explanation: "三臭化リンは触媒量でよい.さらに水でカルボン酸が生成.",
  image: "reaction_img/HVZ_Reaction.png"
},
{
  question: "Knoevenagel縮合は何とアルデヒド,ケトンを反応させるか",
  answer: "活性メチレン",
  category: "Knoevenagel_Condensation",
  explanation: "活性メチレン;二つ以上の電子吸引基に挟まれたメチレン基-CH2-",
  image: "reaction_img/Knoevenagel_Condensation.png"
},
{
  question: "活性メチレンの水素はなぜ酸性度が高くなるのか．",
  answer: "共鳴安定化",
  category: "Knoevenagel_Condensation",
  explanation: "電子吸引基と共鳴",
  image: "reaction_img/Knoevenagel_Condensation.png"
},
{
  question: "Knoevenagel縮合は何を与えるか．",
  answer: ["置換オレフィン","α,β-不飽和カルボニル","アルファ,ベータ-不飽和カルボニル"],
  category: "Knoevenagel_Condensation",
  explanation: "電子吸引基としてカルボン酸を用いたら脱酸素が起きてα,β-不飽和カルボニルが合成される",
  image: "reaction_img/Knoevenagel_Condensation.png"
},
{
  question: "Malaprade_Glycol酸化開裂反応では過ヨウ素酸,過ヨウ素酸ナトリウムを用いて何を酸化的に開裂するか.",
  answer: ["1,2-ジオール","ジオール"],
  category: "Malaprade_Glycol_Oxidation",
  explanation: "ケトン,アルデヒドが生成される.",
  image: "reaction_img/Malaprade_Glycol_Oxidation.png"
},
{
  question: "Mannich反応でアルデヒドとアミンからできるイオン性の中間体の名称を答えよ．",
  answer: "イミニウムイオン",
  category: "Mannich_Reaction.png",
  explanation: "イミニウムイオン;-CN=N+-R2",
  image: "reaction_img/Mannich_Reaction.png"
},
{
  question: "Mannich反応でにおいてアルデヒドとアミンからできる中間体と何が反応して最終生成物を与えるか．",
  answer: "ケトン",
  category: "Mannich_Reaction.png",
  explanation: "中間体:イミニウムイオン;-CN=N+-R2",
  image: "reaction_img/Mannich_Reaction.png"
},
{
  question: "Michaelis-Arbuzov反応は主に何の合成に用いられるか．",
  answer: ["ホスフェート","リン酸エステル",],
  category: "Michaelis-Arbuzov_Reaction",
  explanation: "生成物のホスフェエートはHWE反応によく用いられる．",
  image: "reaction_img/Michaelis-Arbuzov_Reaction.png"
},
{
  question: "Michaelis-Arbuzov反応はハロゲン化アルキルに何を作用させるか．",
  answer: ["ホスファイト","亜リン酸エステル",],
  category: "Michaelis-Arbuzov_Reaction",
  explanation: "ホスフェエートが生成し，これはHWE反応によく用いられる．",
  image: "reaction_img/Michaelis-Arbuzov_Reaction.png"
},
{
  question: "Michaelis-Arbuzov反応で用いるハロゲン化アルキルのアルキル基と亜リン酸エステルのエステル残基が同じ場合は触媒量でよいか．",
  answer: ["触媒量でよい","はい",],
  category: "Michaelis-Arbuzov_Reaction",
  explanation: "反応機構の最後にリン酸エステルが生成する際ハロゲンがエステルに結合しているアルキルを奪うため，ハロゲン化アルキルは再生する",
  image: "reaction_img/Michaelis-Arbuzov_Reaction.png"
},
{
  question: "光延反応の読み方をひらがなでかけ．",
  answer: "みつのぶはんのう",
  category: "Mitunobu_Reaction",
  explanation: "こうえんじゃないよ．",
  image: "reaction_img/Mitunobu_Reaction.png"
},
{
  question: "光延反応では第二級アルコールのヒドロキシ基が求核剤で置換された化合物が得られる．この時生成物の立体配置は出発物と比べて反転している反転していないか．",
  answer: ["反転する","反転している","はい"],
  category: "Mitunobu_Reaction",
  explanation: "求核剤の攻撃方法がSN2．アルコールのエピ化",
  image: "reaction_img/Mitunobu_Reaction.png"
},
{
  question: "オキシ水銀化,脱水銀化ではオレフィンからアルコールを合成する．この際マルコフニコフ則に従うか．",
  answer: ["従う","はい"],
  category: "Oxymercuration_Demercuration",
  explanation: "水銀とオレフィンで三員環を作りそこに水酸化物イオンがマルコフニコフに従い結合．",
  image: "reaction_img/Oxymercuration_Demercuration.png"
},
{
  question: "Michaelis-Arbuzov反応で用いる試薬をハロゲン化アルキルからαハロケトンへと変えると何反応と呼ぶか．",
  answer: "パーコウ反応",
  category: "Perkaw_Reaction",
  explanation: "エノールホスフェートが得られる．",
  image: "reaction_img/Perkaw_Reaction.png"
},
{
  question: "Petersonオレフィン化は生成される中間体を酸と塩基で処理したときの脱離様式が異なる．酸で処理した時の脱離様式を答えよ．",
  answer: ["アンチ脱離","anti脱離"],
  category: "Peterson_Olefination",
  explanation: "塩基で処理するとsyn脱離",
  image: "reaction_img/Peterson_Olefination.png"
},
{
  question: "Petersonオレフィン化は生成される中間体を酸と塩基で処理したときの脱離様式が異なる．塩基で処理した時の脱離様式を答えよ．",
  answer: ["シン脱離","syn脱離"],
  category: "Peterson_Olefination",
  explanation: "酸で処理するとanti脱離",
  image: "reaction_img/Peterson_Olefination.png"
},
{
  question: "Petersonオレフィン化でアルデヒド,ケトンに作用し付加する化学種は何か．",
  answer: ["α-シリルカルボアニオン","アルファ-シリルカルボアニオン"],
  category: "Peterson_Olefination",
  explanation: "TMS(トリメチルシラン)の結合した炭素がアニオン．",
  image: "reaction_img/Peterson_Olefination.png"
},
{
  question: "Pictet–Spengler反応はどの反応形式に分類されるか.",
  answer: ["分子内求電子芳香族置換反応","SEAr"],
  category: "Pictet-Spengler_Reaction",
  explanation: "電子豊富なほど反応が早く進行する．つまり，電子供与基がついてると良い．",
  image: "reaction_img/Pictet-Spengler_Reaction.png"
},
{
  question: "Pinacol転位は何が反応する反応か．",
  answer: ["vic-ジオール","ビシナルジオール"],
  category: "Pinacol_Rearrangement",
  explanation: "",
  image: "reaction_img/Pinacol_Rearrangement.png"
},
{
  question: "Streckerアミノ酸合成では何からアミノ酸を合成するか．(三つ)",
  answer: "アルデヒド シアン化物 塩化アンモニウム",
  category: "Strecker",
  explanation: "",
  image: "reaction_img/Strecker.png"
},
{
  question: "Swern酸化ではアルコールをアルデヒドへと酸化させる．この反応で生成する活性種の名前を答えよ．",
  answer: "クロロスルホニウム塩",
  category: "Swern_Oxidation",
  explanation: "DMSOと塩化オキザリルから生成される．",
  image: "reaction_img/Swern_Oxidation.png"
},
{
  question: "Vilsmeier反応は芳香環や複素環に何を導入する反応か．",
  answer: ["ホルミル基","アルデヒド"],
  category: "Vilsmeier_Reaction",
  explanation: "反応様式は芳香族求電子置換反応（SEAr）",
  image: "reaction_img/Vilsmeier_Reaction.png"
},
{
  question: "Vilsmeier反応ではVilsmeier試薬が芳香環などから求核攻撃を受けて反応が進行する．この試薬は一般的にDMFと何から作られるか．",
  answer: ["POCl3","三塩化リン酸"],
  category: "Vilsmeier_Reaction",
  explanation: "Vilsmeier試薬が芳香環と結合し，加水分解でアミン部分が脱離してホルミル基が生成される．",
  image: "reaction_img/Vilsmeier_Reaction.png"
},
{
  question: "Wolff転位ではジアゾケトンから最終的に何が生成するか．",
  answer: "ケテン",
  category: "Wolff_Rearrangement",
  explanation: "光や熱等で進行する．",
  image: "reaction_img/Wolff_Rearrangement.png"
},
{
  question: "Wolff転位ではジアゾケトンの脱窒素化で何という中間体が生成するか．",
  answer: ["α-ケトカルベン","アルファ-ケトカルベン"],
  category: "Wolff_Rearrangement",
  explanation: "光や熱等で進行し，置換基が転移する．",
  image: "reaction_img/Wolff_Rearrangement.png"
},
{
  question: "Wolff-Kishner還元では強塩基条件下で何を還元剤として用いるか．",
  answer: "ヒドラジン",
  category: "Wolff-Kishner_Reduction",
  explanation: "ヒドラジン;H2NNH2.ヒドラゾン;-C=N-NH2",
  image: "reaction_img/Wolff-Kishner_Reduction.png"
},
{
  question: "Wolff-Kishner還元でケトンに還元剤を作用させるとなにが中間体として生成するか．",
  answer: "ヒドラゾン",
  category: "Wolff-Kishner_Reduction",
  explanation: "ヒドラジン;H2NNH2.ヒドラゾン;-C=N-NH2．この中間体を塩基条件で加水分解することでケトンが還元される．",
  image: "reaction_img/Wolff-Kishner_Reduction.png"
},
{
  question: "鏡像異性体の別称は「エナンチオマー」「ジアステレオマー」のどっち．",
  answer: "エナンチオマー",
  category: "",
  explanation: "ジアステレオマーは構造異性体ではあるが鏡像異性体ではないものを指す．",
  image: ""
},
{
  question: "シクロヘキサンにおいて環に対して垂直方向は何と呼ぶか．",
  answer: ["アキシアル","アキシャル","Axial"],
  category: "",
  explanation: "環と水平方向はエカトリアル(Equatorial)．",
  image: ""
},



];

let currentAnswer = "";
let correctCount = 0;
let totalCount = 0;
let currentQuestion = null;
let remainingQuestions = [...questions];

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/　/g, "");
}
function getAnswers() {
  return Array.isArray(currentQuestion.answer)
    ? currentQuestion.answer
    : [currentQuestion.answer];
}
function checkAnswer() {
  if (answered) return;

  const userAnswer = normalize(
    document.getElementById("userAnswer").value
  );

  if (userAnswer === "") {
    document.getElementById("result").textContent =
      "答えを入力してください。";
    return;
  }

  const answers = getAnswers();
  const normalizedAnswers = answers.map(a => normalize(a));

  const isCorrect = normalizedAnswers.some(answer =>
    answer === userAnswer || answer.includes(userAnswer)
  );

  if (isCorrect) {
    correctCount++;
    document.getElementById("result").textContent = "〇 正解！";
  } else {
    document.getElementById("result").textContent =
      "× 不正解　正解：" + answers[0];
  }

  totalCount++;
  updateScore();
  showExplanation();
  answered = true;
}

function showExplanation() {
  document.getElementById("explanation").textContent =
    currentQuestion.explanation
      ? "解説：" + currentQuestion.explanation
      : "解説はまだ登録されていません。";

  const img = document.getElementById("explanationImage");

  if (currentQuestion.image) {
    img.src = currentQuestion.image;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }
}

function showAnswer() {
  const answers = getAnswers();

  document.getElementById("answer").textContent =
    "正解：" + answers.join(" / ");

  showExplanation();
}

function nextQuestion() {
  if (remainingQuestions.length === 0) {
    remainingQuestions = [...questions];
  }

  const randomIndex = Math.floor(
    Math.random() * remainingQuestions.length
  );

  const selected = remainingQuestions[randomIndex];

  currentQuestion = selected;
  currentAnswer = Array.isArray(selected.answer)
   ? selected.answer[0]
   : selected.answer;

  document.getElementById("question").textContent =
    selected.question;

  document.getElementById("answer").textContent = "";
  document.getElementById("result").textContent = "";
  document.getElementById("userAnswer").value = "";

  document.getElementById("explanation").textContent = "";
  document.getElementById("explanationImage").style.display = "none";

  remainingQuestions.splice(randomIndex, 1);

  answered = false;
}

function updateScore() {
  const rate =
    totalCount === 0
      ? 0
      : Math.round((correctCount / totalCount) * 100);

  document.getElementById("score").textContent =
    `正答率: ${rate}% (${correctCount}/${totalCount})`;
}

document.getElementById("userAnswer")
  .addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      if (!answered) {
        checkAnswer();
      } else {
        nextQuestion();
      }
    }
  });

nextQuestion();

function searchReaction() {
  const keyword = normalize(
    document.getElementById("searchInput").value
  );

  const results = questions.filter(q => {
    const answers = Array.isArray(q.answer)
      ? q.answer.join("")
      : q.answer;

    const text =
      (q.category || "") +
      q.question +
      answers +
      (q.explanation || "");

    return normalize(text).includes(keyword);
  });

  const resultArea = document.getElementById("searchResults");
  resultArea.innerHTML = "";

  if (results.length === 0) {
    resultArea.textContent = "該当する反応が見つかりませんでした。";
    return;
  }

  results.forEach((q, index) => {
    const button = document.createElement("button");

    button.textContent =
      `${index + 1}. ${q.category || "未分類"}：${q.question}`;

    button.onclick = function() {
      currentQuestion = q;
      currentAnswer = Array.isArray(q.answer)
        ? q.answer[0]
        : q.answer;

      document.getElementById("question").textContent = q.question;
      document.getElementById("answer").textContent = "";
      document.getElementById("result").textContent = "";
      document.getElementById("userAnswer").value = "";
      document.getElementById("explanation").textContent = "";
      document.getElementById("explanationImage").style.display = "none";

      answered = false;
      resultArea.innerHTML = "";
    };

    resultArea.appendChild(button);
    resultArea.appendChild(document.createElement("br"));
  });
}
function showReactionList() {

  const listArea =
    document.getElementById("reactionList");

  if (listArea.innerHTML !== "") {
    listArea.innerHTML = "";
    return;
  }

  const categories = [...new Set(
    questions.map(q => q.category || "未分類")
  )];

  categories.forEach(category => {

    const button =
      document.createElement("button");

    button.textContent = category;

    button.onclick = function() {

      if (
        button.nextElementSibling &&
        button.nextElementSibling.className === "questionList"
      ) {

        button.nextElementSibling.remove();
        return;
      }

      const questionDiv =
        document.createElement("div");

      questionDiv.className = "questionList";

      const relatedQuestions =
        questions.filter(
          q => (q.category || "未分類") === category
        );

      relatedQuestions.forEach(q => {

        const qButton =
          document.createElement("button");

        qButton.textContent = q.question;

        qButton.onclick = function() {

          currentQuestion = q;

          currentAnswer =
            Array.isArray(q.answer)
            ? q.answer[0]
            : q.answer;

          document.getElementById("question").textContent =
            q.question;

          document.getElementById("answer").textContent = "";
          document.getElementById("result").textContent = "";
          document.getElementById("userAnswer").value = "";
          document.getElementById("explanation").textContent = "";

          document.getElementById("explanationImage")
            .style.display = "none";

          answered = false;
        };

        questionDiv.appendChild(qButton);
        questionDiv.appendChild(document.createElement("br"));
      });

      button.after(questionDiv);
    };

    listArea.appendChild(button);
    listArea.appendChild(document.createElement("br"));
  });
}

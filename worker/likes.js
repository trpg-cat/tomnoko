const names = new Map([
  ["kasane","九条 かさね"],
  ["mizuki","足立 瑞紀"],
  ["reiji","坂城 礼司"],
  ["yozaki","夜咲 睡蓮"],
  ["minori","海棠 実"],
  ["katsumi","後藤 勝己"],
  ["yasuhisa","立花 恭久（源氏名：響）"],
  ["yutaka","四杖 結孝"],
  ["shibuki","蕺草 詩吹"],
  ["tsuwabuki","石蕗 渡"],
  ["travis","Travis N. Thomson"],
  ["kin","三色 槿"],
  ["hanamaki","花巻 大音"],
  ["inui","戌亥 敦"],
  ["mitsukage","梔子 蜜影"],
  ["hanabusa","英 未"],
  ["hanamida","花泪 藍"],
  ["utsugi","衝羽根 空木"],
  ["noboru","傘咲 昇"],
  ["nekono","猫乃 まくら"],
  ["ankoku","暗黒三世（ブラック）"],
  ["alba","Alba Lilac"],
  ["kazuki","大山 華月"],
  ["takafumi","加藤 貴史"],
  ["jolly","Jolly Marvy"],
  ["shinku","一堂 シンク"],
  ["zinnia","Zinnia Elegans"],
  ["souma","双馬 利明"],
  ["arishima","有島 朋一"],
  ["shiratori","白鳥 真理江"],
  ["koizumi","小泉 大和"],
  ["saegusa","三枝 三吾"],
  ["masafumi","加藤 雅史"],
  ["amaranth","アマランス"],
  ["eddie","Eddie-C Burdock"],
  ["lazzaro","Lazzaro=Achillea"],
  ["kanbara","蒲原 ワタリ"],
  ["perle","Perle D'Azur"],
  ["saotome","早乙女 灸"],
  ["yotaka","星見 夜鷹"],
  ["dios","Dios Greenisle"],
  ["zenith","Zenith Jones Wort"],
  ["aoba","一月 青杷"],
  ["wataaki","三ツ谷 綿秋"],
  ["ranka","三室 爛華"],
  ["kasumi","中田 佳純"],
  ["keito","久留米 ケイト"],
  ["ruri","二文字 瑠璃"],
  ["tamaki","五倍子 環"],
  ["susuki","八丈 芒"],
  ["shinpachi","六鹿 清八"],
  ["tsunami","井潟 都波"],
  ["toshiaki","南 俊彰"],
  ["kaede","名月 楓"],
  ["mitsude","呉野 三手"],
  ["akira","大待 晶"],
  ["kentaro","大牧 健太郎"],
  ["kogane","小金 珠希"],
  ["asuka","北海 飛鳥"],
  ["kaju","夏目 火樹"],
  ["nozomu","尾花 望"],
  ["senri","巧水 仙里"],
  ["nazuna","常盤 薺"],
  ["shizuku","待雪 雫"],
  ["kyoma","忤 競馬"],
  ["mahiro","有瀬 真尋"],
  ["tatsuki","有瀬 立葵"],
  ["kazura","柴崎 鬘"],
  ["kizashi","楠木 兆"],
  ["sho","水原 蕉"],
  ["jun","漆辺 潤"],
  ["kikyo","矢沢 桔梗"],
  ["aoi","竺川 葵惟"],
  ["chigaya","千寿 茅秋"],
  ["kisho","綾目 貴祥"],
  ["kaito","緧 華絃"],
  ["miran","狗房 美乱"],
  ["sorato","編笠 天翔"],
  ["akashi","花守 灯"],
  ["makito","苧田 槙人"],
  ["kazuhisa","菊池 千寿"],
  ["takumi","葛 拓実"],
  ["kaname","藤村 枢"],
  ["minoru","藤沢 稔"],
  ["kengo","褄井 健吾"],
  ["yura","轍 優良"],
  ["yugo","長浜 勇吾"],
  ["azami","鬼崎 薊"],
  ["musuka","雉隠 ムスカ"],
  ["nesta","Nesta=Segreti"],
  ["elme","Elme=Underwood"],
  ["miki","造酒 千乃"],
  ["sasabe","笹部 守"],
  ["maya","棗 麻耶"],
  ["suzukake","鈴掛 直樹"],
  ["shikura","志倉 円"],
  ["hiiragi","柊 修斗"],
  ["lambert","Lambert Eardley"],
  ["tae","杠葉 多恵"],
  ["yohira","ヨヒラ・アーベントレーテ"],
  ["kasugano","春日野 貴弓"],
  ["tsukishiro","月白 樹"],
  ["kusuba","楠葉 飛燕"],
  ["oosawa","大沢 里桜"],
  ["momotake","桃竹 夾"],
  ["alstro","Alstro M. Taurus"],
  ["ryu","劉 榕樹"],
  ["kinugasa","衣笠 誠治"],
  ["kamitsure","神連 凛"],
  ["yamanami","山南 天満"],
  ["ooba","大葉 柾"],
  ["amagi","甘木クリス"],
  ["madarame","斑目 流生"],
  ["shimotsuke","下野 京鹿"],
  ["maruba","丸場 茱萸"],
  ["mochizuki","望月 四信"],
  ["umezawa","梅沢 白哉"],
  ["otaki","瀧本 四片"],
  ["dillweed","Dillweed A. Ennond"],
  ["misumi","三角 弘毅"],
  ["tobari","蘇芳 帳"],
  ["shigure","青梅 紫雨"],
  ["asakawa","朝河 恵"],
  ["tokigawa","時川 真澄"],
  ["shirogane","シロガネ"],
  ["higa","彼我 慎二"],
  ["konno","金野 成輝"],
  ["atsumori","敦森 一谷"],
  ["shiroi","白井 夕"],
  ["tsukishiro2","月代"],
  ["araragi","蘭 月兎"],
  ["aster","アスター"],
  ["gakuto","猿梨 楽人"],
  ["haruki","小草 春生"],
  ["tala","Tala Hilal"],
  ["byakuya","榎木 白夜"],
  ["akebi","常磐 木通"],
  ["touma","磯久 桐馬"],
  ["dahlia","Dahlia Hamilton"],
  ["aomoji","青文字 暝"],
  ["kurumirai","胡桃來"],
  ["makoto","紫波真"],
  ["konoe","木衛 柊真"],
  ["iboshi","綾部 射干"],
  ["hidaka","早見 飛鷹"],
  ["yanagi","柳 龍治"],
  ["mari","小手川 まり"],
  ["senka","赤金 千架"],
  ["tsutsuji","深山 躑躅"],
  ["hakuto","鳳 白兎"],
  ["mikoto","糸椙 尊"],
  ["nagi","時枝 那岐"],
  ["touya","提 燈弥"],
  ["saragi","蛇穴 迯"],
  ["eru","芲田 エル"],
  ["myouga","明賀 数也"],
  ["pivoine","Pivoine L. Vénus"],
  ["hibiya","日々谷 夏生"],
  ["rurune","ルルネ"]
]);

export default {
  async fetch(request, env) {
    const origin = env.SITE_ORIGIN || "https://trpg-cat.github.io";
    if (request.headers.get("Origin") !== origin) return new Response(null, { status: 403 });
    if (new URL(request.url).pathname !== "/like") return new Response(null, { status: 404 });
    const reply = status => new Response(null, { status, headers: { "Access-Control-Allow-Origin": origin, "Vary": "Origin" } });
    if (request.method !== "POST") return reply(405);
    const id = new URL(request.url).searchParams.get("id");
    const name = names.get(id);
    if (!name) return reply(400);
    if (!env.DB) return reply(503);
    // 初回に集計表を作成し、同時に届いたいいねも1件ずつ加算する。
    await env.DB.batch([
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS character_likes (
        character_id TEXT PRIMARY KEY, character_name TEXT NOT NULL, total INTEGER NOT NULL
      )`),
      env.DB.prepare(`INSERT INTO character_likes (character_id, character_name, total)
        VALUES (?, ?, 1) ON CONFLICT(character_id) DO UPDATE SET
        character_name = excluded.character_name, total = character_likes.total + 1`).bind(id, name)
    ]);
    if (!env.DISCORD_WEBHOOK_URL) return reply(503);
    const payload = JSON.stringify({ content: name + "にいいねが届きました！うれしい！😊", allowed_mentions: { parse: [] } });
    const send = () => fetch(env.DISCORD_WEBHOOK_URL, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: payload
    });
    let result = await send();
    if (result.status === 429) {
      const wait = Number((await result.json()).retry_after);
      if (wait > 0 && wait <= 10) {
        await new Promise(resolve => setTimeout(resolve, Math.ceil(wait * 1000)));
        result = await send();
      }
    }
    return reply(result.ok ? 204 : 503);
  }
};

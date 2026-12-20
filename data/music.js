// MUSIC LAB — références musicales (métadonnées uniquement, aucune parole protégée reproduite)
// + thèmes de phrases pédagogiques originales, en japonais, en mandarin et en coréen.

export const themes = [
  {
    id: 'lost-love', title: 'Amour perdu & nostalgie', icon: '💔',
    desc: 'Le vocabulaire des ballades et des OST : l\u2019absence, l\u2019attente, les larmes.',
    ja: [
      { t: '君 が いない と 寂しい 。', fr: 'Sans toi, je me sens seul(e).' },
      { t: '涙 が 止まらない:とまらない 。', fr: 'Mes larmes ne s\u2019arrêtent pas.' },
      { t: 'ずっと 君 を 待つ 。', fr: 'Je t\u2019attendrai toujours.' },
      { t: '心 が 痛い 。', fr: 'J\u2019ai mal au cœur.' }
    ],
    zh: [
      { t: '我 想 你 。', fr: 'Tu me manques.' },
      { t: '别 走 ！', fr: 'Ne pars pas !' },
      { t: '我 等 你 。', fr: 'Je t\u2019attends.' },
      { t: '我 永远 爱 你 。', fr: 'Je t\u2019aimerai pour toujours.' }
    ],
    ko: [
      { t: '보고 싶어 .', fr: 'Tu me manques.' },
      { t: '가지 마 .', fr: 'Ne pars pas.' },
      { t: '너+를 기다릴게 .', fr: 'Je t\u2019attendrai.' },
      { t: '마음+이 아파 .', fr: 'J\u2019ai mal au cœur.' },
      { t: '울지 마 .', fr: 'Ne pleure pas.' }
    ]
  },
  {
    id: 'fight', title: 'Énergie & combat', icon: '🔥',
    desc: 'L\u2019élan des openings shōnen et des titres de performance : volonté, force, dépassement.',
    ja: [
      { t: '俺 は 負けない 。', fr: 'Je ne perdrai pas.' },
      { t: '強く:つよく なりたい:なりたい 。', fr: 'Je veux devenir fort(e).' },
      { t: '夢 を 守る 。', fr: 'Je protégerai mon rêve.' },
      { t: '強さ は 心 から 来る 。', fr: 'La force vient du cœur.' }
    ],
    zh: [
      { t: '加油 ！', fr: 'Courage ! Allez !' },
      { t: '我 不 怕:pà ！', fr: 'Je n\u2019ai pas peur !' },
      { t: '我们 一起 去 吧 。', fr: 'Allons-y ensemble.' },
      { t: '小心 ！', fr: 'Attention !' }
    ],
    ko: [
      { t: '힘내 !', fr: 'Courage ! Tiens bon !' },
      { t: '나+는 강해 .', fr: 'Je suis fort(e).' },
      { t: '할 수 있어 !', fr: 'Tu peux le faire !' },
      { t: '같이 가자 !', fr: 'Allons-y ensemble !' }
    ]
  },
  {
    id: 'night', title: 'Nuit, rêves & étoiles', icon: '🌙',
    desc: 'Les images nocturnes et oniriques très présentes dans la J-pop et les ballades.',
    ja: [
      { t: '夜 に 駆ける 。', fr: 'Courir dans la nuit.' },
      { t: '夢 を 見ました 。', fr: 'J\u2019ai fait un rêve.' },
      { t: '月 が 綺麗 です ね 。', fr: 'La lune est belle, n\u2019est-ce pas ?' },
      { t: '空 が 青い 。', fr: 'Le ciel est bleu.' }
    ],
    zh: [
      { t: '今天 的 月亮 很 圆:yuán 。', fr: 'La lune est bien ronde ce soir.' },
      { t: '晚安 。', fr: 'Bonne nuit.' },
      { t: '我 想 你 。', fr: 'Tu me manques.' }
    ],
    ko: [
      { t: '오늘 밤 별+이 예뻐 .', fr: 'Les étoiles sont belles ce soir.' },
      { t: '꿈+에서 만나자 .', fr: 'Retrouvons-nous en rêve.' },
      { t: '잘 자 .', fr: 'Dors bien.' },
      { t: '보고 싶어 .', fr: 'Tu me manques.' }
    ]
  },
  {
    id: 'sweet', title: 'Romance douce', icon: '💗',
    desc: 'Déclarations, promesses et taquineries des chansons d\u2019amour légères.',
    ja: [
      { t: '君 が 好き だ 。', fr: 'C\u2019est toi que j\u2019aime.' },
      { t: 'ずっと 一緒 に いよう 。', fr: 'Restons toujours ensemble.' },
      { t: '約束 する 。', fr: 'Je te le promets.' },
      { t: '本当に 嬉しい 。', fr: 'Je suis vraiment heureux(se).' }
    ],
    zh: [
      { t: '我 喜欢 你 。', fr: 'Tu me plais.' },
      { t: '你 这个 傻瓜 。', fr: 'Espèce d\u2019idiot(e).' },
      { t: '我们 一起 去 吧 。', fr: 'Allons-y ensemble.' }
    ],
    ko: [
      { t: '너+를 좋아해 .', fr: 'Tu me plais.' },
      { t: '사랑해 .', fr: 'Je t\u2019aime.' },
      { t: '너+는 내 별+이야 .', fr: 'Tu es mon étoile.' },
      { t: '같이 있고 싶어 .', fr: 'Je veux être avec toi.' },
      { t: '약속할게 .', fr: 'Je te le promets.' }
    ]
  }
];

// lang : langue principale de la chanson.
// title : analyse du titre uniquement (les titres ne sont pas des paroles).
export const songs = [
  // ATEEZ
  { id: 'ateez-bouncy', title: 'BOUNCY (K-HOT CHILLI PEPPERS)', artist: 'ATEEZ', group: 'ATEEZ', lang: 'ko', themes: ['fight'] },
  { id: 'ateez-nasa', title: 'NASA', artist: 'ATEEZ', group: 'ATEEZ', lang: 'ko', themes: ['night', 'fight'] },
  { id: 'ateez-work', title: 'WORK', artist: 'ATEEZ', group: 'ATEEZ', lang: 'ko', themes: ['fight'] },
  { id: 'ateez-drip', title: 'Drip', artist: 'ATEEZ', group: 'ATEEZ', lang: 'ko', note: 'Langue principale à confirmer selon la version que tu écoutes.', themes: ['fight'] },
  { id: 'ateez-mist', title: 'Mist', artist: 'ATEEZ', group: 'ATEEZ', lang: 'ko', themes: ['night', 'lost-love'] },
  // BTS
  { id: 'bts-fakelove', title: 'FAKE LOVE', artist: 'BTS', group: 'BTS', lang: 'ko', themes: ['lost-love'] },
  { id: 'bts-run', title: 'RUN', artist: 'BTS', group: 'BTS', lang: 'ko', themes: ['fight', 'lost-love'] },
  { id: 'bts-loveisgone', title: 'Love Is Gone', artist: 'BTS', group: 'BTS', lang: 'ko', themes: ['lost-love'] },
  // OST & K-ballades
  { id: 'jk-stillwithyou', title: 'Still With You', artist: 'Jungkook', group: 'OST & ballades coréennes', lang: 'ko', themes: ['night', 'lost-love'] },
  { id: 'leeminho-painful', title: 'My Painful Love', artist: 'Lee Minho', group: 'OST & ballades coréennes', lang: 'ko', themes: ['lost-love'] },
  { id: 'hyolyn-tears', title: 'Our Tears', artist: 'Hyolyn', group: 'OST & ballades coréennes', lang: 'ko', themes: ['lost-love'] },
  { id: 'kbh-oneuldo', title: '오늘도', artist: 'Kim Bo Hyung', group: 'OST & ballades coréennes', lang: 'ko', themes: ['lost-love'] },
  { id: 'lena-mywish', title: 'My Wish', artist: 'Lena Park', group: 'OST & ballades coréennes', lang: 'ko', themes: ['lost-love'] },
  { id: 'ailee-ifyou', title: 'If You', artist: 'Ailee', group: 'OST & ballades coréennes', lang: 'ko', themes: ['lost-love', 'sweet'] },
  { id: 'punch-stay', title: 'Stay With Me', artist: 'Punch & Chanyeol', group: 'OST & ballades coréennes', lang: 'ko', themes: ['lost-love'] },
  { id: 'punch-everytime', title: 'Everytime', artist: 'Punch & Chen', group: 'OST & ballades coréennes', lang: 'ko', themes: ['sweet'] },
  { id: 'taeyeon-poem', title: '그대라는 시 (A Poem Called You)', artist: 'Taeyeon', group: 'OST & ballades coréennes', lang: 'ko', themes: ['sweet'] },
  { id: 'melomance-lovemaybe', title: 'Love, Maybe', artist: 'MeloMance', group: 'OST & ballades coréennes', lang: 'ko', themes: ['sweet'] },
  { id: 'bp-stay', title: 'STAY', artist: 'BLACKPINK', group: 'OST & ballades coréennes', lang: 'ko', themes: ['lost-love'] },
  { id: 'jaypark-allIwanna', title: 'All I Wanna Do', artist: 'Jay Park', group: 'OST & ballades coréennes', lang: 'ko', themes: ['sweet'] },
  // Dossier : Moon Lovers: Scarlet Heart Ryeo (OST)
  { id: 'taeyeon-allwithyou', title: 'All With You', artist: 'Taeyeon', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-sayyes', title: 'Say Yes', artist: 'Loco & Punch', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-gobaek', title: '고백합니다', artist: 'SG Wannabe', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'davichi-forgetting', title: 'Forgetting You', artist: 'Davichi', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'sun-willbeback', title: 'Will Be Back', artist: 'Sun & Daughters', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-hearmyheart', title: 'Can You Hear My Heart', artist: '', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-mylove', title: 'My love', artist: '', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'exo-foryou', title: 'For You', artist: 'EXO', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-wind', title: 'Wind', artist: '', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-alotlikelove', title: 'A Lot Like Love', artist: '', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-iloveyou', title: 'I Love You, I Remember You', artist: '', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  { id: 'ml-goodbye', title: 'Goodbye', artist: '', group: 'OST & ballades coréennes', album: 'moonlovers', lang: 'ko', themes: ['lost-love'] },
  // Dossier : OST de Hana Yori Dango
  { id: 'hyd-planetarium', title: 'Planetarium (プラネタリウム)', artist: 'Ai Otsuka', group: 'Japon', album: 'hanayori', lang: 'ja', themes: ['night', 'lost-love'],
    title_t: 'プラネタリウム:ぷらねたりうむ', title_fr: '« Planétarium »', title_note: 'Mot emprunté (allemand / anglais), donc écrit en katakana.' },
  { id: 'arashi-lovesosweet', title: 'Love so sweet', artist: 'ARASHI', group: 'Japon', album: 'hanayori', lang: 'ja', themes: ['sweet'] },
  // Dossier : Fairy Tail (openings & endings)
  { id: 'ft-op1', title: 'Snow Fairy', artist: 'FUNKIST', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 1', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op2', title: 'Sense of Wonder', artist: 'Idoling!!!', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 2', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op3', title: 'Ft.', artist: 'FUNKIST', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 3', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op4', title: 'Rockin\u2019 Playing Game', artist: 'SuG', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 4', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op5', title: 'Egao No Mahou', artist: 'Magic Party', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 5', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op6', title: 'Fiesta', artist: '+Plus', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 6', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op7', title: 'Evidence', artist: 'Daisy×Daisy', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 7', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op8', title: 'Rock City Boy', artist: 'JAMIL', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 8', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op9', title: 'Towa No Kizuna', artist: 'Daisy×Daisy (avec Another Infinity)', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 9', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op10', title: 'I Wish', artist: 'Milky Bunny', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 10', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op11', title: 'Hajimari no Sora', artist: '+Plus', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 11', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op12', title: 'Tenohira', artist: 'HERO', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 12', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op13', title: 'Breakthrough', artist: 'GOING UNDER GROUND', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 13', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op14', title: 'Yakusoku No Hi', artist: 'Chihiro Yonekura', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 14', lang: 'ja', themes: ['fight'] },
  { id: 'boa-masayume', title: 'MASAYUME CHASING', artist: 'BoA', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 15', lang: 'ja', themes: ['fight'],
    title_t: '正夢:まさゆめ チェイシング:ちぇいしんぐ', title_fr: '« À la poursuite du rêve qui se réalise »', title_note: '正夢 (masayume) = un rêve qui devient réalité : 正 (juste, vrai) + 夢 (rêve). チェイシング = l\u2019anglais « chasing » en katakana.' },
  { id: 'ft-op16', title: 'STRIKE BACK', artist: 'BACK-ON', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 16', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op17', title: 'Mysterious Magic', artist: 'Do As Infinity', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 17', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op18', title: 'BREAK OUT', artist: 'V6', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 18', lang: 'ja', themes: ['fight'] },
  { id: 'ft-op19', title: 'Yumeiro Graffiti', artist: 'Tackey et Tsubasa', group: 'Japon', album: 'fairytail', sec: 'Openings', tag: 'OP 19', lang: 'ja', themes: ['fight'] },
  { id: 'ft-believe', title: 'Believe in Myself', artist: 'Edge of Life', group: 'Japon', album: 'fairytail', sec: 'Openings', lang: 'ja', themes: ['fight'] },
  { id: 'ft-powerdream', title: 'Power of the Dream', artist: 'lol', group: 'Japon', album: 'fairytail', sec: 'Openings', lang: 'ja', themes: ['fight'] },
  { id: 'ft-downbylaw', title: 'DOWN BY LAW', artist: 'THE RAMPAGE', group: 'Japon', album: 'fairytail', sec: 'Openings', lang: 'ja', themes: ['fight'] },
  { id: 'ft-morethanlike', title: 'MORE THAN LiKE', artist: 'BiSH', group: 'Japon', album: 'fairytail', sec: 'Openings', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed1', title: 'Kanpeki Gu~No Ne', artist: 'Watarirouka Hashiritai', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 1', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed2', title: 'Tsuioku Merry-Go-Round', artist: 'onelifecrew', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 2', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed3', title: 'Gomenne, Watashi.', artist: 'Shiho Nanba', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 3', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed4', title: 'Kimi Ga Irukara', artist: 'Mikuni Shimokawa', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 4', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed5', title: 'Holy Shine', artist: 'Daisy×Daisy', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 5', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed6', title: 'Be as One', artist: 'w-inds.', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 6', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed7', title: 'Hitori Samishiku', artist: 'ShaNa', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 7', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed8', title: 'Don\u2019t Think. Feel!!!', artist: 'Idoling!!!', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 8', lang: 'ja', themes: ['fight'] },
  { id: 'hificamp', title: 'Kono Te Nobashite', artist: 'Hi-Fi CAMP', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 9', lang: 'ja', themes: ['fight'],
    title_t: 'この 手:て 伸ばして:のばして', title_fr: '« En tendant cette main »', title_note: 'この (ce…-ci) + 手 (main) + 伸ばして, forme en -て de 伸ばす (tendre, étirer).' },
  { id: 'ft-ed10', title: 'Boys Be Ambitious!!', artist: 'Hi-Fi CAMP', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 10', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed11', title: 'Glitter (Remix)', artist: 'Mayumi Morinaga et Another Infinity', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 11', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed12', title: 'Yell', artist: 'Sata Andagi', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 12', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed13', title: 'Kimi ga Kureta', artist: 'Shizuka Kudou', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 13', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed14', title: 'We\u2019re the stars', artist: 'Aimi', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 14', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed15', title: 'Kimi to Kare', artist: 'BREATHE', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 15', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed16', title: 'Kokoro no Kagi', artist: 'May J.', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 16', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed17', title: 'Kimi no Mirai', artist: 'ROOT FIVE', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 17', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed18', title: 'Don\u2019t let me', artist: 'Mariya Nishiuchi', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 18', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed19', title: 'Never ever', artist: 'TOKYO GIRLS\u2019 STYLE', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 19', lang: 'ja', themes: ['fight'] },
  { id: 'ft-ed20', title: 'FOREVER HERE', artist: 'Yoko Ishida', group: 'Japon', album: 'fairytail', sec: 'Endings', tag: 'ED 20', lang: 'ja', themes: ['fight'] },
  { id: 'ft-endless', title: 'Endless Harmony', artist: 'Beverly et LOREN', group: 'Japon', album: 'fairytail', sec: 'Endings', lang: 'ja', themes: ['fight'] },
  { id: 'ft-pierce', title: 'Pierce', artist: 'EMPiRE', group: 'Japon', album: 'fairytail', sec: 'Endings', lang: 'ja', themes: ['fight'] },
  { id: 'ft-exceed', title: 'Exceed', artist: 'Miyuu', group: 'Japon', album: 'fairytail', sec: 'Endings', lang: 'ja', themes: ['fight'] },
  { id: 'ft-oav-eternal', title: 'Eternal Fellows', artist: 'Tetsuya Kakihara', group: 'Japon', album: 'fairytail', sec: 'OAV', tag: 'Opening', lang: 'ja', themes: ['fight'] },
  { id: 'ft-oav-nichijou', title: 'Nichijou Sanka', artist: 'Aya Hirano', group: 'Japon', album: 'fairytail', sec: 'OAV', tag: 'Ending', lang: 'ja', themes: ['fight'] },
  { id: 'ft-oav-blowaway', title: 'Blow Away', artist: 'Tetsuya Kakihara et Yuuichi Nakamura', group: 'Japon', album: 'fairytail', sec: 'OAV', tag: 'Opening', lang: 'ja', themes: ['fight'] },
  { id: 'ft-oav-happytale', title: 'Happy Tale', artist: 'Satomi Satou, Aya Hirano et Sayaka Ohara', group: 'Japon', album: 'fairytail', sec: 'OAV', tag: 'Ending', lang: 'ja', themes: ['fight'] },
  { id: 'ft-oav-givefive', title: 'Give me five!', artist: 'Chihiro Yonekura', group: 'Japon', album: 'fairytail', sec: 'OAV', tag: 'Opening', lang: 'ja', themes: ['fight'] },
  { id: 'ft-oav-gomoji', title: 'Go Moji', artist: 'Chihiro Yonekura', group: 'Japon', album: 'fairytail', sec: 'OAV', tag: 'Ending', lang: 'ja', themes: ['fight'] },
  // Japonais
  { id: 'akeboshi-wind', title: 'Wind', artist: 'Akeboshi', group: 'Japon', lang: 'en', note: 'Ending de Naruto, chanté surtout en anglais par un artiste japonais.', themes: ['night'] },
  { id: 'gero-beloved', title: 'BELOVED', artist: 'Gero', group: 'Japon', lang: 'ja', themes: ['sweet'] },
  { id: 'xsurvival', title: 'X Survival', artist: '—', group: 'Japon', lang: 'ja', themes: ['fight'] },
  { id: 'true-sincerely', title: 'Sincerely', artist: 'TRUE', group: 'Japon', lang: 'ja', note: 'Opening de Violet Evergarden.', themes: ['lost-love'] },
  { id: 'kotoware', title: 'Kotoware Doki', artist: '—', group: 'Japon', lang: 'ja', themes: ['sweet'] },
  { id: 'suzune', title: 'Suzune', artist: '—', group: 'Japon', lang: 'ja', themes: ['night'] },
  { id: 'radwimps-nandemonaiya', title: 'なんでもないや (Nandemonaiya)', artist: 'RADWIMPS', group: 'Japon', lang: 'ja', themes: ['night', 'lost-love'],
    title_t: 'なんでもない:なんでもない や', title_fr: '« Ce n\u2019est rien »', title_note: 'なんでもない = « ce n\u2019est rien du tout » (何 + でも + ない : « même quoi que ce soit, ce n\u2019est pas »). や est une particule familière d\u2019exclamation, un peu « bah ».' },
  { id: 'lilas-romance', title: 'ロマンスの約束 (Romance no Yakusoku)', artist: 'Lilas Ikuta', group: 'Japon', lang: 'ja', themes: ['sweet'],
    title_t: 'ロマンス:ろまんす の 約束', title_fr: '« La promesse d\u2019une romance »', title_note: 'ロマンス (romance, en katakana) + の (de) + 約束 (promesse). Ordre inversé : en japonais, le complément du nom vient avant.' },
  { id: 'yuuri-kakurenbo', title: 'かくれんぼ (Kakurenbo)', artist: 'Yuuri', group: 'Japon', lang: 'ja', themes: ['lost-love'],
    title_t: 'かくれんぼ:かくれんぼ', title_fr: '« Cache-cache »', title_note: 'Le jeu de cache-cache, de 隠れる (kakureru, se cacher).' },
  { id: 'lisa-gurenge', title: '紅蓮華 (Gurenge)', artist: 'LiSA', group: 'Japon', lang: 'ja', note: 'Opening de Demon Slayer.', themes: ['fight'],
    title_t: '紅蓮華:ぐれんげ', title_fr: '« Fleur de lotus écarlate »', title_note: '紅 (rouge écarlate) + 蓮 (lotus) + 華 (fleur, éclat). 紅蓮 (guren) évoque aussi des flammes rouge vif.' },
  { id: 'yoasobi-yoru', title: '夜に駆ける (Yoru ni Kakeru)', artist: 'YOASOBI', group: 'Japon', lang: 'ja', themes: ['night'],
    title_t: '夜 に 駆ける', title_fr: '« S\u2019élancer dans la nuit »', title_note: '夜 (nuit) + に (particule de temps / lieu) + 駆ける (courir, s\u2019élancer — verbe un peu littéraire, plus poétique que 走る).' },
  { id: 'yuuri-leo', title: 'レオ (Leo)', artist: 'Yuuri', group: 'Japon', lang: 'ja', themes: ['lost-love'],
    title_t: 'レオ:れお', title_fr: '« Léo »', title_note: 'Un prénom, écrit en katakana comme les noms étrangers.' },
  { id: 'vk-op1', title: '二つの鼓動と赤い罪 (Vampire Knight, opening 1)', artist: 'ON/OFF', group: 'Japon', lang: 'ja', themes: ['night', 'lost-love'],
    title_t: '二つ:ふたつ の 鼓動:こどう と 赤い:あかい 罪:つみ', title_fr: '« Deux battements de cœur et un péché rouge »', title_note: '二つ (deux, compteur général) + の + 鼓動 (battement du cœur) + と (et) + 赤い (rouge) + 罪 (péché, faute).' },
  { id: 'vk-op2', title: '輪廻-ロンド- (Vampire Knight Guilty, opening)', artist: 'ON/OFF', group: 'Japon', lang: 'ja', themes: ['night'],
    title_t: '輪廻:りんね', title_fr: '« Réincarnation (rondo) »', title_note: '輪廻 (rinne) : le cycle des renaissances, terme bouddhique. 輪 (roue) + 廻 (tourner).' },
  { id: 'dbz-wegotta', title: 'WE GOTTA POWER', artist: 'Hironobu Kageyama', group: 'Japon', lang: 'ja', note: 'Opening de Dragon Ball Z.', themes: ['fight'] },
  { id: 'dbgt-dandan', title: 'DAN DAN 心魅かれてく', artist: 'FIELD OF VIEW', group: 'Japon', lang: 'ja', note: 'Opening de Dragon Ball GT.', themes: ['sweet'],
    title_t: '心 魅かれてく:ひかれてく', title_fr: '« Peu à peu, mon cœur est attiré »', title_note: 'DAN DAN vient de だんだん (peu à peu). 心 (cœur) + 魅かれてく, forme familière de 惹かれていく : « être progressivement attiré ».' },
  { id: 'hw-kawaikute', title: '可愛くてごめん (Kawaikute Gomen)', artist: 'HoneyWorks', group: 'Japon', lang: 'ja', themes: ['sweet'],
    title_t: '可愛くて:かわいくて ごめん', title_fr: '« Désolée d\u2019être mignonne »', title_note: '可愛くて = forme en -て de 可愛い (mignon), qui exprime ici la cause. + ごめん (désolé·e, familier). Ton ironique et assumé.' },
  // Autres
  { id: 'shxne-still', title: 'Still With You (slowed down)', artist: 'Shxne', group: 'Autres', lang: 'ko', themes: ['night'] }
];

// Dossiers : une ligne dans la liste, une page avec chaque chanson (sec = sous-partie).
export const albums = [
  { id: 'moonlovers', title: 'Moon Lovers: Scarlet Heart Ryeo (OST)', icon: '🌙', lang: 'ko', desc: 'Les chansons du drama coréen (2016).' },
  { id: 'hanayori', title: 'OST de Hana Yori Dango', icon: '🌸', lang: 'ja', desc: 'Les chansons du drama japonais.' },
  { id: 'fairytail', title: 'Fairy Tail (openings & endings)', icon: '🐉', lang: 'ja', desc: 'Génériques de l\u2019anime et des OAV.' }
];

export const LANG_LABEL = { ja: 'Japonais', ko: 'Coréen', en: 'Anglais', zh: 'Mandarin', ar: 'Arabe' };

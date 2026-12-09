/* 龍山寺參拜導覽 — 內容資料（四語）
   座標 pos = [X 東西, Y 南→北]，與 Blender 場景 LongshanTemple_Detail 相同（公尺） */
window.LS = {};

LS.langs = [
  { id: 'zh', label: '繁中' },
  { id: 'en', label: 'English' },
  { id: 'ja', label: '日本語' },
  { id: 'ko', label: '한국어' }
];

/* ---------- 神明 ---------- */
LS.deities = {
  guanyin: {
    pos: [0, 23.2], seal: '觀',
    name: { zh: '觀世音菩薩', en: 'Guanyin Bodhisattva', ja: '観世音菩薩', ko: '관세음보살' },
    hall: { zh: '圓通寶殿（正殿）· 觀音爐前', en: 'Main Hall · at the Guanyin censer', ja: '圓通宝殿（本殿）· 観音炉の前', ko: '원통보전(본전) · 관음향로 앞' },
    role: {
      zh: '龍山寺的主神，大慈大悲、聞聲救苦。神像自福建晉江安海龍山寺分靈而來，所有祈願都從祂開始。',
      en: 'The temple’s principal deity — the bodhisattva of compassion who hears every prayer. Every wish here starts with her.',
      ja: '龍山寺の主神。慈悲の菩薩で、あらゆる願いに耳を傾けます。参拝はまずここから始まります。',
      ko: '용산사의 주신으로, 모든 기도를 들어주는 자비의 보살입니다. 모든 소원은 이곳에서 시작합니다.'
    },
    how: {
      zh: ['站在觀音爐前，面向正殿', '雙手合十，心中報上姓名、生日與住址', '說出祈願，鞠躬三拜'],
      en: ['Stand at the Guanyin censer, facing the Main Hall', 'Palms together; silently say your name, birthday and address', 'Make your wish and bow three times'],
      ja: ['観音炉の前で本殿に向かって立つ', '合掌し、心の中で名前・生年月日・住所を伝える', '願いごとを伝え、三回お辞儀する'],
      ko: ['관음향로 앞에서 본전을 향해 섭니다', '합장하고 마음속으로 이름·생일·주소를 말합니다', '소원을 빌고 세 번 절합니다']
    },
    offer: { zh: '鮮花、素果（素食供品）', en: 'Flowers and fruit (vegetarian only)', ja: '生花・果物（精進のお供え）', ko: '생화·과일(채식 공물)' }
  },
  tiangong: {
    pos: [0, 16.6], seal: '天',
    name: { zh: '天公（玉皇上帝）', en: 'Heavenly Emperor (Tian Gong)', ja: '天公（玉皇上帝）', ko: '천공(옥황상제)' },
    hall: { zh: '前殿方向 · 轉身面向廟外', en: 'Turn around · face out toward the Front Hall', ja: '振り返って廟の外（前殿側）を向く', ko: '뒤돌아 사원 밖(전전 방향)을 향함' },
    role: {
      zh: '道教最高神，主宰天界。參拜時面向天空，向天地稟告自己是誰、為何而來。',
      en: 'The supreme deity of Taoism, ruler of heaven. You face the open sky to tell heaven and earth who you are and why you came.',
      ja: '道教の最高神で天界を司ります。空に向かって、自分が誰で何のために来たかを天地に告げます。',
      ko: '도교의 최고신으로 하늘을 다스립니다. 하늘을 향해 자신이 누구이며 왜 왔는지 천지에 고합니다.'
    },
    how: {
      zh: ['在觀音爐前轉身，面向廟外天空', '雙手合十，稟告姓名與來意', '鞠躬三拜'],
      en: ['At the same spot, turn to face the sky outside the temple', 'Palms together; state your name and purpose', 'Bow three times'],
      ja: ['同じ場所で振り返り、廟の外の空を向く', '合掌し、名前と来た目的を伝える', '三回お辞儀する'],
      ko: ['같은 자리에서 뒤돌아 사원 밖 하늘을 향합니다', '합장하고 이름과 온 목적을 고합니다', '세 번 절합니다']
    },
    offer: { zh: '不需另備供品', en: 'No extra offering needed', ja: '追加のお供えは不要', ko: '별도 공물 불필요' }
  },
  mazu: {
    pos: [0, 59.5], seal: '媽',
    name: { zh: '天上聖母（媽祖）', en: 'Mazu, Holy Mother of Heaven', ja: '天上聖母（媽祖）', ko: '천상성모(마조)' },
    hall: { zh: '後殿中央 · 天上聖母殿', en: 'Rear Hall, centre · Mazu Hall', ja: '後殿中央 · 天上聖母殿', ko: '후전 중앙 · 천상성모전' },
    role: {
      zh: '海上守護女神。早年渡海來台的移民都向祂祈求平安，如今保佑出入平安、家庭順遂。',
      en: 'Goddess of the sea. Early settlers crossing to Taiwan prayed to her for safe passage; today she protects travel and family.',
      ja: '海の守護女神。台湾へ渡った移民が航海の安全を祈りました。今は旅と家庭の平安を守ります。',
      ko: '바다의 수호 여신. 대만으로 건너온 이민자들이 항해 안전을 빌었고, 지금은 여행과 가정의 평안을 지킵니다.'
    },
    how: {
      zh: ['繞到正殿後方，面向後殿中央', '雙手合十，報上姓名與祈願', '鞠躬三拜'],
      en: ['Walk around behind the Main Hall to the centre of the Rear Hall', 'Palms together; say your name and wish', 'Bow three times'],
      ja: ['本殿の裏に回り、後殿中央に向かう', '合掌し、名前と願いを伝える', '三回お辞儀する'],
      ko: ['본전 뒤로 돌아 후전 중앙을 향합니다', '합장하고 이름과 소원을 말합니다', '세 번 절합니다']
    },
    offer: { zh: '鮮花、素果、餅乾', en: 'Flowers, fruit, biscuits', ja: '生花・果物・お菓子', ko: '생화·과일·과자' }
  },
  wenchang: {
    pos: [16, 59.5], seal: '文',
    name: { zh: '文昌帝君', en: 'Wenchang, God of Literature', ja: '文昌帝君', ko: '문창제군' },
    hall: { zh: '後殿東側 · 文昌帝君殿', en: 'Rear Hall, east side · Wenchang Hall', ja: '後殿東側 · 文昌帝君殿', ko: '후전 동쪽 · 문창제군전' },
    role: {
      zh: '掌管文運與考試的神明。考生常帶著准考證影本前來，祈求思路清楚、金榜題名。',
      en: 'Patron of learning and exams. Students often bring a copy of their exam admission ticket and pray for a clear mind.',
      ja: '学問と試験の神様。受験生は受験票のコピーを持参し、合格を祈ります。',
      ko: '학문과 시험의 신. 수험생은 수험표 사본을 가져와 합격을 빕니다.'
    },
    how: {
      zh: ['面向文昌帝君殿', '報上姓名、考試名稱與日期', '可將准考證影本放在供桌上，鞠躬三拜'],
      en: ['Face the Wenchang Hall', 'Say your name, the exam and its date', 'You may place a copy of your exam ticket on the altar; bow three times'],
      ja: ['文昌帝君殿に向かう', '名前・試験名・日付を伝える', '受験票のコピーを供卓に置いてもよい。三回お辞儀'],
      ko: ['문창제군전을 향합니다', '이름·시험 이름·날짜를 말합니다', '수험표 사본을 제단에 올려도 됩니다. 세 번 절합니다']
    },
    offer: { zh: '蔥（聰明）、芹菜（勤學）、蘿蔔（好彩頭）、包子粽子（包中）', en: 'Scallion (clever), celery (diligent), radish (good luck), buns & rice dumplings (pass)', ja: 'ネギ（聡明）・セロリ（勤勉）・大根（縁起）・肉まんとちまき（合格）', ko: '파(총명)·셀러리(근면)·무(행운)·만두와 쭝쯔(합격)' }
  },
  huatuo: {
    pos: [19.2, 52], seal: '華',
    name: { zh: '華佗仙師', en: 'Hua Tuo, Divine Physician', ja: '華佗仙師', ko: '화타선사' },
    hall: { zh: '東護龍 · 華佗廳', en: 'East wing · Hua Tuo Hall', ja: '東護龍 · 華佗庁', ko: '동쪽 호룡 · 화타청' },
    role: {
      zh: '東漢名醫，被尊為醫神。祈求身體健康、病痛早日康復，或家人手術平安。',
      en: 'A famed physician of the Han dynasty, revered as the god of medicine. Pray here for health, recovery, or a loved one’s safe surgery.',
      ja: '後漢の名医で医神として祀られます。健康や病気の回復、家族の手術の無事を祈ります。',
      ko: '후한의 명의로 의술의 신으로 모십니다. 건강과 회복, 가족의 수술 무사를 빕니다.'
    },
    how: {
      zh: ['面向華佗廳', '報上姓名，說明想祈求健康的人與狀況', '鞠躬三拜'],
      en: ['Face the Hua Tuo Hall', 'Say your name and whose health you are praying for', 'Bow three times'],
      ja: ['華佗庁に向かう', '名前と、健康を祈る相手・状況を伝える', '三回お辞儀する'],
      ko: ['화타청을 향합니다', '이름과 건강을 비는 사람·상황을 말합니다', '세 번 절합니다']
    },
    offer: { zh: '鮮花、素果', en: 'Flowers and fruit', ja: '生花・果物', ko: '생화·과일' }
  },
  guansheng: {
    pos: [-16, 59.5], seal: '關',
    name: { zh: '關聖帝君', en: 'Guan Gong, Saint of Loyalty', ja: '関聖帝君', ko: '관성제군' },
    hall: { zh: '後殿西側 · 關聖帝君殿', en: 'Rear Hall, west side · Guan Gong Hall', ja: '後殿西側 · 関聖帝君殿', ko: '후전 서쪽 · 관성제군전' },
    role: {
      zh: '三國名將關羽，忠義的象徵，守護事業、生意與正直的人際關係。',
      en: 'The Three Kingdoms general Guan Yu, a symbol of loyalty. He guards careers, business and honest relationships.',
      ja: '三国志の名将・関羽。忠義の象徴で、仕事・商売・誠実な人間関係を守ります。',
      ko: '삼국지의 명장 관우. 충의의 상징으로 일·사업·바른 인간관계를 지킵니다.'
    },
    how: {
      zh: ['面向關聖帝君殿', '報上姓名與祈願', '鞠躬三拜'],
      en: ['Face the Guan Gong Hall', 'Say your name and wish', 'Bow three times'],
      ja: ['関聖帝君殿に向かう', '名前と願いを伝える', '三回お辞儀する'],
      ko: ['관성제군전을 향합니다', '이름과 소원을 말합니다', '세 번 절합니다']
    },
    offer: { zh: '鮮花、素果', en: 'Flowers and fruit', ja: '生花・果物', ko: '생화·과일' }
  },
  yuelao: {
    pos: [-19.2, 52], seal: '緣',
    name: { zh: '月下老人', en: 'Yue Lao, Old Man under the Moon', ja: '月下老人', ko: '월하노인' },
    hall: { zh: '西護龍 · 月老廳', en: 'West wing · Yue Lao Hall', ja: '西護龍 · 月老庁', ko: '서쪽 호룡 · 월로청' },
    role: {
      zh: '掌管姻緣的神明，用紅線把有緣人繫在一起。龍山寺的月老是全台最有人氣的月老之一。',
      en: 'The matchmaker god who ties destined couples together with a red thread — one of the most visited in Taiwan.',
      ja: '縁結びの神様。赤い糸で運命の二人を結びます。台湾でも特に人気の月老です。',
      ko: '붉은 실로 인연을 맺어주는 중매의 신. 대만에서 가장 인기 있는 월하노인 중 하나입니다.'
    },
    how: {
      zh: ['先拜完前面各站，再來月老廳', '自我介紹：姓名、生日、住址與理想對象的樣子', '擲筊連續三個聖筊，可在旁邊領取紅線', '紅線拿到觀音爐上方，順時針繞三圈後隨身攜帶'],
      en: ['Visit the earlier stations first, then come here', 'Introduce yourself: name, birthday, address and the partner you hope for', 'Throw the moon blocks; three “yes” in a row lets you take a red thread', 'Circle the thread clockwise three times over the Guanyin censer, then keep it with you'],
      ja: ['先に他の神様を参拝してから月老庁へ', '名前・生年月日・住所と理想の相手を伝える', 'ポエ（擲筊）で聖筊が3回続けば赤い糸をいただける', '赤い糸を観音炉の上で時計回りに3回まわし、身につける'],
      ko: ['앞의 신들을 먼저 참배한 뒤 월로청으로', '이름·생일·주소와 바라는 상대를 소개합니다', '자오베이로 성교가 3번 연속 나오면 붉은 실을 받습니다', '붉은 실을 관음향로 위에서 시계방향으로 세 번 돌린 뒤 지닙니다']
    },
    offer: { zh: '喜糖、甜食', en: 'Wedding candy or sweets', ja: '飴・甘いお菓子', ko: '사탕·단 과자' }
  }
};

/* ---------- 地點（非神明） ---------- */
LS.places = {
  gate:    { pos: [16, -5],  name: { zh: '龍門立牌 QR', en: 'Dragon Gate QR sign', ja: '龍門の案内板QR', ko: '용문 안내판 QR' } },
  qiantong:{ pos: [4.5, 9],  name: { zh: '三川殿籤筒', en: 'Fortune sticks · Front Hall', ja: '三川殿のおみくじ', ko: '삼천전 제비통' } },
  jieqian: { pos: [-5.5, 9], name: { zh: '解籤窗口', en: 'Poem reading window', ja: '解籤窓口', ko: '해첨 창구' } },
  shop:    { pos: [-18, 4],  name: { zh: '平安符櫃台', en: 'Amulet counter', ja: 'お守りカウンター', ko: '부적 카운터' } },
  tiger:   { pos: [-16, -4], name: { zh: '虎門出口', en: 'Tiger Gate exit', ja: '虎門（出口）', ko: '호문 출구' } }
};
LS.halls = [
  { pos: [0, 4],   h: 16, name: { zh: '三川殿', en: 'Front Hall', ja: '三川殿', ko: '삼천전' } },
  { pos: [16, 4],  h: 12, name: { zh: '龍門 入', en: 'Dragon Gate · in', ja: '龍門 入口', ko: '용문 입구' } },
  { pos: [-16, 4], h: 12, name: { zh: '虎門 出', en: 'Tiger Gate · out', ja: '虎門 出口', ko: '호문 출구' } },
  { pos: [0, 42],  h: 19, name: { zh: '圓通寶殿', en: 'Main Hall', ja: '圓通宝殿', ko: '원통보전' } },
  { pos: [0, 66],  h: 16, name: { zh: '後殿', en: 'Rear Hall', ja: '後殿', ko: '후전' } },
  { pos: [18.8, 20], h: 16, name: { zh: '鐘樓', en: 'Bell Tower', ja: '鐘楼', ko: '종루' } },
  { pos: [-18.8, 20], h: 16, name: { zh: '鼓樓', en: 'Drum Tower', ja: '鼓楼', ko: '고루' } },
  { pos: [24, -10], h: 9, name: { zh: '淨心瀑布', en: 'Waterfall', ja: '浄心の滝', ko: '정심폭포' } },
  { pos: [0, -19.5], h: 11, name: { zh: '山門', en: 'Main Gate', ja: '山門', ko: '산문' } }
];

/* 步行路網（避免穿越殿內） */
LS.nodes = {
  gate: [16, -5], dragon: [16, 7], fcE: [9, 18], fc: [0, 19], fcW: [-9, 18],
  eC: [12.5, 38], wC: [-12.5, 38], bcE: [12.5, 55.5], bc: [0, 55.5], bcW: [-12.5, 55.5],
  tiger: [-16, 7], tigerGate: [-16, -4], qiantong: [4.5, 9], jieqian: [-5.5, 9], shop: [-18, 4],
  guanyin: [0, 23.2], tiangong: [0, 16.6], mazu: [0, 59.5], wenchang: [16, 59.5], huatuo: [19.2, 52], guansheng: [-16, 59.5], yuelao: [-19.2, 52]
};
LS.edges = [
  ['gate','dragon'],['dragon','fcE'],['dragon','qiantong'],['fcE','fc'],['fc','fcW'],['fcE','eC'],['eC','bcE'],['bcE','bc'],['bc','bcW'],['bcW','wC'],['wC','fcW'],
  ['fcW','tiger'],['tiger','tigerGate'],['tiger','shop'],['shop','tigerGate'],['qiantong','fc'],['jieqian','fc'],['jieqian','tiger'],['qiantong','jieqian'],
  ['guanyin','fc'],['tiangong','fc'],['mazu','bc'],['wenchang','bcE'],['huatuo','bcE'],['guansheng','bcW'],['yuelao','bcW']
];

/* ---------- 祈願路線 ---------- */
LS.routes = {
  health: {
    color: '#2C6E49', colorName: { zh: '綠色', en: 'green', ja: '緑', ko: '초록색' },
    name: { zh: '健康', en: 'Health', ja: '健康', ko: '건강' },
    desc: { zh: '為自己或家人祈求身體健康、平安康復', en: 'For your own or your family’s health and recovery', ja: '自分や家族の健康と回復を願う', ko: '나와 가족의 건강과 회복을 빕니다' },
    stops: ['guanyin', 'tiangong', 'mazu', 'huatuo'],
    offers: { zh: ['鮮花素果 1 份（觀音、媽祖共用）'], en: ['1 set of flowers & fruit (shared by Guanyin and Mazu)'], ja: ['生花・果物 1 セット（観音・媽祖で共用）'], ko: ['생화·과일 1세트(관음·마조 공용)'] },
    items: ['A02', 'B04']
  },
  love: {
    color: '#C23A2E', colorName: { zh: '紅色', en: 'red', ja: '赤', ko: '빨간색' },
    name: { zh: '愛情', en: 'Love', ja: '恋愛', ko: '사랑' },
    desc: { zh: '求良緣、求感情順利，終點是月老廳', en: 'For a good match and a smooth relationship — ends at Yue Lao', ja: '良縁・恋愛成就を願う。ゴールは月老庁', ko: '좋은 인연과 순조로운 사랑을 빕니다 — 종착지는 월로청' },
    stops: ['guanyin', 'tiangong', 'mazu', 'guansheng', 'yuelao'],
    offers: { zh: ['鮮花素果 1 份', '喜糖或甜食 1 份（給月老）'], en: ['1 set of flowers & fruit', '1 bag of candy or sweets (for Yue Lao)'], ja: ['生花・果物 1 セット', '飴か甘いお菓子 1 つ（月老へ）'], ko: ['생화·과일 1세트', '사탕이나 단 과자 1개(월하노인께)'] },
    items: ['A03', 'B02']
  },
  study: {
    color: '#D99A16', ink: '#3A2400', colorName: { zh: '黃色', en: 'yellow', ja: '黄色', ko: '노란색' },
    name: { zh: '學業', en: 'Study', ja: '学業', ko: '학업' },
    desc: { zh: '考試、升學、學語言，終點是文昌帝君', en: 'Exams, admissions, learning — ends at Wenchang', ja: '試験・進学・語学。ゴールは文昌帝君', ko: '시험·진학·어학 — 종착지는 문창제군' },
    stops: ['guanyin', 'tiangong', 'mazu', 'wenchang'],
    offers: { zh: ['鮮花素果 1 份', '文昌供品 1 份（蔥、芹菜、蘿蔔、包子粽子）'], en: ['1 set of flowers & fruit', '1 Wenchang set (scallion, celery, radish, buns & dumplings)'], ja: ['生花・果物 1 セット', '文昌のお供え 1 セット（ネギ・セロリ・大根・肉まんとちまき）'], ko: ['생화·과일 1세트', '문창 공물 1세트(파·셀러리·무·만두와 쭝쯔)'] },
    items: ['A04', 'B03']
  },
  all: {
    color: '#B8471F', colorName: { zh: '朱色', en: 'vermilion', ja: '朱色', ko: '주홍색' },
    name: { zh: '整體', en: 'Complete', ja: '総合', ko: '전체' },
    desc: { zh: '七站全巡，認識龍山寺最重要的神明', en: 'All seven stations — meet the temple’s main deities', ja: '7か所を巡り、龍山寺の主な神様に出会う', ko: '일곱 곳을 모두 돌며 주요 신들을 만납니다' },
    stops: ['guanyin', 'tiangong', 'mazu', 'wenchang', 'huatuo', 'guansheng', 'yuelao'],
    offers: { zh: ['鮮花素果 1 份（各站共用）'], en: ['1 set of flowers & fruit (shared by all stations)'], ja: ['生花・果物 1 セット（全か所で共用）'], ko: ['생화·과일 1세트(모든 곳 공용)'] },
    items: ['A01', 'B01']
  }
};

/* ---------- 商品（示範價格） ---------- */
LS.products = [
  { code: 'A01', price: 100, color: '#B8471F', glyph: '觀', kind: 'pouch', name: { zh: '觀音平安符', en: 'Guanyin peace amulet', ja: '観音平安守り', ko: '관음 평안부' } },
  { code: 'A02', price: 100, color: '#2C6E49', glyph: '健', kind: 'pouch', name: { zh: '健康平安符', en: 'Good-health amulet', ja: '健康平安守り', ko: '건강 평안부' } },
  { code: 'A03', price: 150, color: '#C23A2E', glyph: '緣', kind: 'pouch', name: { zh: '月老紅線姻緣袋', en: 'Yue Lao red-thread pouch', ja: '月老 赤い糸の縁結び袋', ko: '월하노인 붉은실 인연주머니' } },
  { code: 'A04', price: 100, color: '#D99A16', glyph: '文', kind: 'pouch', name: { zh: '文昌學業符', en: 'Wenchang study amulet', ja: '文昌 学業守り', ko: '문창 학업부' } },
  { code: 'B01', price: 200, color: '#8E1B17', glyph: '龍', kind: 'cards', name: { zh: '龍山寺紀念卡牌組', en: 'Longshan collector card set', ja: '龍山寺 記念カードセット', ko: '용산사 기념 카드 세트' } },
  { code: 'B02', price: 180, color: '#C23A2E', glyph: '囍', kind: 'charm', name: { zh: '祈福吊飾', en: 'Blessing charm', ja: '祈福ストラップ', ko: '기복 장식' } },
  { code: 'B03', price: 120, color: '#D99A16', glyph: '筆', kind: 'pen', name: { zh: '文昌筆', en: 'Wenchang pen', ja: '文昌ペン', ko: '문창 펜' } },
  { code: 'B04', price: 250, color: '#2C6E49', glyph: '安', kind: 'bracelet', name: { zh: '平安手鍊', en: 'Peace bracelet', ja: '平安ブレスレット', ko: '평안 팔찌' } }
];

/* ---------- 示範籤詩（正式版替換為龍山寺觀音籤原文） ---------- */
LS.poems = [
  { level: { zh: '上上', en: 'Excellent', ja: '大吉', ko: '상상' },
    text: ['春風入戶百花開', '久旱逢霖喜自來', '行舟順水無阻礙', '心誠一念福星臨'],
    mean: { zh: '時機成熟，努力的事情將有好結果。保持誠心，順勢而行。', en: 'The time is ripe: what you have worked for will bear fruit. Stay sincere and go with the flow.', ja: '機は熟し、努力が実を結びます。誠実さを保ち、流れに乗りましょう。', ko: '때가 무르익어 노력한 일이 결실을 맺습니다. 진심을 지키며 흐름을 따르세요.' },
    tip: { zh: '想做的事可以開始了。', en: 'Go ahead and begin.', ja: '始めたいことは今始めてよい。', ko: '하고 싶은 일을 시작해도 좋습니다.' } },
  { level: { zh: '上', en: 'Good', ja: '吉', ko: '상' },
    text: ['明月初升照小橋', '橋邊柳色正嬌嬈', '莫嫌前路多迂曲', '轉角自有好人招'],
    mean: { zh: '路雖然繞，但轉角會遇到貴人。耐心一點，答案在後頭。', en: 'The road winds, but a helper waits around the corner. Be patient; the answer comes later.', ja: '回り道でも、曲がり角で助けてくれる人に出会えます。焦らずに。', ko: '길이 돌아가도 모퉁이에서 귀인을 만납니다. 조금만 인내하세요.' },
    tip: { zh: '多問、多聽身邊人的意見。', en: 'Ask around and listen to people close to you.', ja: '周りの人の意見をよく聞いて。', ko: '주변 사람의 의견을 많이 들으세요.' } },
  { level: { zh: '中', en: 'Average', ja: '中吉', ko: '중' },
    text: ['雲遮半月影朦朧', '舟泊江心待好風', '且把心頭千斤擔', '分作三更慢慢鬆'],
    mean: { zh: '事情還在醞釀，先別急著決定。把壓力分成小步驟處理。', en: 'Things are still taking shape; don’t rush to decide. Break the pressure into small steps.', ja: 'まだ機が熟していません。決断を急がず、重荷を少しずつ下ろして。', ko: '일이 아직 무르익는 중입니다. 서두르지 말고 부담을 작게 나누세요.' },
    tip: { zh: '先整理計畫，一週後再看。', en: 'Make a plan now and review it in a week.', ja: '計画を整え、一週間後に見直して。', ko: '계획을 세우고 일주일 뒤 다시 보세요.' } },
  { level: { zh: '中平', en: 'Steady', ja: '小吉', ko: '중평' },
    text: ['青山不改水長流', '守得根深葉自稠', '莫向他山尋美玉', '眼前石裡有金收'],
    mean: { zh: '不必向外追求，你已經擁有的就很珍貴。穩穩經營就會有收穫。', en: 'No need to look elsewhere; what you already have is precious. Tend it steadily and it will reward you.', ja: '外に求めなくても、今あるものが宝です。着実に育てれば実ります。', ko: '밖에서 찾지 않아도 지금 가진 것이 소중합니다. 꾸준히 가꾸면 거둡니다.' },
    tip: { zh: '珍惜眼前的人與機會。', en: 'Value the people and chances in front of you.', ja: '目の前の人と機会を大切に。', ko: '눈앞의 사람과 기회를 소중히 하세요.' } },
  { level: { zh: '下', en: 'Caution', ja: '末吉', ko: '하' },
    text: ['夜雨敲窗燈未明', '行人且住莫登程', '待到雞鳴天破曉', '一路花香送君行'],
    mean: { zh: '現在不是出發的時候，先休息、做好準備。等時機到了自然順利。', en: 'Now is not the time to set out. Rest and prepare; when the moment comes, the way will open.', ja: '今は出発の時ではありません。休んで準備を。時が来れば道は開けます。', ko: '지금은 떠날 때가 아닙니다. 쉬며 준비하면 때가 왔을 때 길이 열립니다.' },
    tip: { zh: '重要決定先緩一緩，照顧好身體。', en: 'Hold big decisions for now and look after yourself.', ja: '大きな決断は少し待ち、体を大事に。', ko: '큰 결정은 잠시 미루고 몸을 돌보세요.' } },
  { level: { zh: '上', en: 'Good', ja: '吉', ko: '상' },
    text: ['一點紅心照四方', '千年古寺鎮艋舺', '人來人往皆有緣', '帶得福氣返家鄉'],
    mean: { zh: '你與這裡有緣，帶著今天的心意回家，好事會跟著你。', en: 'You share a bond with this place. Carry today’s intention home and good things will follow.', ja: 'あなたはここと縁があります。今日の思いを持ち帰れば、良いことが続きます。', ko: '당신은 이곳과 인연이 있습니다. 오늘의 마음을 가져가면 좋은 일이 따릅니다.' },
    tip: { zh: '把今天的願望寫下來，留作紀念。', en: 'Write down today’s wish and keep it.', ja: '今日の願いを書き留めて残して。', ko: '오늘의 소원을 적어 간직하세요.' } }
];

/* ---------- 介面文字 ---------- */
LS.t = {
  zh: {
    scanOpen: '掃 QR 開網站',
    brand: '龍山寺參拜導覽', brandSub: '艋舺龍山寺 · 現場網站',
    ph1: '在廟前', ph2: '參拜', ph3: '求籤', ph4: '平安符',
    openedBy: '已透過 龍門立牌 QR 開啟',
    homeTitle: '看得懂、走得順、帶得走',
    homeLead: '選一條祈願路線，跟著 3D 地圖照順序參拜、蓋章；拜完到三川殿求籤，線上解籤，最後把平安符帶回家。',
    chooseLang: '選擇語言', start: '開始參拜',
    j1: '選路線', j2: '照順序參拜蓋章', j3: '擲筊求籤', j4: '解籤・平安符',
    routesTitle: '選一條祈願路線', routesLead: '每條路線對應一種顏色的集章小卡。',
    stops: '站', choose: '選這條',
    ovTitle: '路線總覽', ovWho: '要拜誰', ovOffer: '供品', ovStamps: '集章',
    people: '位', sets: '份', stampsUnit: '個',
    ovOrder: '參拜順序', ovOffers: '建議供品', ovIncense: '龍山寺推行減香，現場只保留觀音爐，雙手合十參拜即可，心誠則靈。',
    cardTake: '拿集章小卡', cardTakeLead: '請到龍門旁服務台，拿一張「{c}」集章小卡。每拜完一位神明，就在印章台蓋一個章。',
    gotCard: '我拿到小卡了，開始參拜', changeRoute: '換一條路線',
    nextStop: '下一站', mapHint: '地圖只亮下一站。抵達後，掃描印章台旁的 QR。',
    arrived: '我到了 · 掃印章台 QR', progress: '進度',
    scanTitle: '掃描印章台 QR', scanLead: '對準「{d}」印章台旁的 QR Code。',
    scanSim: '模擬掃描成功', scanNote: '展示版不開啟相機；正式版會直接啟動手機相機掃描。',
    who: '祂是誰？', how: '怎麼拜？', offer: '供品', stampIt: '在小卡蓋章',
    stamped: '已蓋章', moreStops: '還有下一站', backToMap: '回地圖 · 前往下一站',
    noMore: '這是最後一站', finishRoute: '完成路線',
    doneTitle: '路線完成！', doneLead: '{n} 個章全部集滿，終點已解鎖：到三川殿求籤。',
    goFortune: '前往求籤', viewCard: '看我的紀念卡牌',
    fTitle: '求籤', fLocked: '拜完路線才能求籤。先完成你的祈願路線。', fBackRoute: '回到路線',
    f1: '到三川殿籤筒', f2: '擲筊請示', f3: '抽一支籤', f4: '擲筊確認', f5: '看籤詩',
    f1Lead: '走到三川殿的籤筒前。心中默念姓名、生日、住址與想問的事。', f1Btn: '我在籤筒前了',
    f2Lead: '先擲筊請示神明：可以為這件事求籤嗎？擲出聖筊才可以抽籤。', throwBtn: '擲筊',
    f3Lead: '搖動籤筒，抽出跳出來的那一支，記下籤號。', drawBtn: '搖籤筒抽籤', stickNo: '籤號',
    f4Lead: '再擲一次筊確認：「是這支籤嗎？」',
    sheng: '聖筊', shengM: '一平一凸：神明同意', xiao: '笑筊', xiaoM: '兩面皆平：神明笑而不答，再問一次', yin: '陰筊', yinM: '兩面皆凸：神明不同意',
    again: '再擲一次', redraw: '把籤放回去，重抽一支', takeIt: '取這支籤',
    poemTitle: '第 {n} 籤', poemNote: '示範籤詩：正式上線時換成龍山寺觀音籤原文。',
    readBtn: '線上解籤',
    rTitle: '線上解籤', rMeaning: '籤意', rTip: '給你的建議', rLangs: '解籤語言',
    rCouponTitle: '平安符優惠已解鎖', rCouponLead: '依你的「{r}」路線推薦，指定商品 9 折。', rCouponBtn: '看推薦商品',
    shopTitle: '平安符與周邊', shopLead: '先在手機上選好，到櫃台出示 QR，不必擠在櫃台前挑。',
    rec: '路線推薦', off: '9 折', add: '加入', added: '已加入', code: '款號',
    cart: '購物清單', empty: '還沒有選商品', total: '合計', checkout: '怎麼付？',
    payTitle: '怎麼付？', payCard: '線上付款', payCardM: '刷卡，付款後到櫃台直接取貨',
    payCash: '付現 QR CODE', payCashM: '產生訂單 QR，到櫃台出示後付現金',
    payConfirm: '確認付款（示範）', payNote: '示範版不會真的扣款，也不收集卡號。',
    orderTitle: '訂單', orderPaid: '已付款 · 請到櫃台取貨', orderCash: '待付款 · 請到櫃台出示並付現金',
    orderNo: '訂單編號', amount: '金額', counter: '櫃台在虎門出口旁，地圖已標示。',
    toCard: '收下紀念卡牌',
    cardTitle: '我的紀念卡牌', cardLead: '把今天的集章變成一張可帶走的卡牌。到禮品部出示 QR，兌換實體卡牌。',
    cardRoute: '祈願路線', cardDate: '參拜日期', cardFortune: '求得', cardRedeem: '兌換 QR',
    notYet: '尚未完成',
    aboutTitle: '網站架構', aboutLead: '掃寺廟內的 QR 就能開的手機網頁。四個階段、四個核心功能，對應現場的「參拜 → 求籤 → 紀念品」旅程。',
    core: '核心功能', c1: '3D 互動導覽地圖', c1m: '依祈願路線，照順序參拜、蓋章', c2: '線上抽解籤體驗', c2m: '多語言解籤，連結平安符優惠', c3: '購物禮品推薦／商店', c3m: '先選好商品，用 QR 讓購買更快', c4: '實體互動的紀念卡牌', c4m: '把實體集章轉化為紀念卡牌',
    demo: '展示模式（解鎖全部步驟）', reset: '重新開始', siteMap: '網站架構', restart: '從頭開始',
    sample: '示範資料', mapLoading: '載入 3D 地圖…', mapFail: '此裝置無法顯示 3D 地圖，請依文字指示前往。',
    yes: '有', no: '沒有', step: '步驟', of: '/', reset3d: '回到全景'
  },
  en: {
    scanOpen: 'Scan QR to open',
    brand: 'Longshan Temple Guide', brandSub: 'Mengjia Longshan Temple · on-site web',
    ph1: 'Arrive', ph2: 'Worship', ph3: 'Fortune', ph4: 'Amulets',
    openedBy: 'Opened from the Dragon Gate QR sign',
    homeTitle: 'Understand it. Walk it. Take it home.',
    homeLead: 'Pick a wish route, follow the 3D map deity by deity and collect stamps. Then draw a fortune stick at the Front Hall, read it online, and take an amulet home.',
    chooseLang: 'Choose a language', start: 'Start',
    j1: 'Pick a route', j2: 'Worship in order & stamp', j3: 'Moon blocks & fortune', j4: 'Reading & amulets',
    routesTitle: 'Choose your wish route', routesLead: 'Each route has a stamp card in its own colour.',
    stops: 'stops', choose: 'Choose',
    ovTitle: 'Route overview', ovWho: 'Deities', ovOffer: 'Offerings', ovStamps: 'Stamps',
    people: '', sets: '', stampsUnit: '',
    ovOrder: 'Order of worship', ovOffers: 'Suggested offerings', ovIncense: 'Longshan has cut back on incense — only the Guanyin censer remains. Simply pray with palms together; sincerity is what counts.',
    cardTake: 'Get your stamp card', cardTakeLead: 'Pick up a {c} stamp card at the desk by the Dragon Gate. After each deity, stamp it at the stamp table.',
    gotCard: 'I have my card — start', changeRoute: 'Change route',
    nextStop: 'Next stop', mapHint: 'Only the next stop is lit. When you arrive, scan the QR by the stamp table.',
    arrived: 'I’m here · scan the stamp-table QR', progress: 'Progress',
    scanTitle: 'Scan the stamp-table QR', scanLead: 'Point at the QR code next to the {d} stamp table.',
    scanSim: 'Simulate a successful scan', scanNote: 'The demo doesn’t open the camera; the live version opens your phone camera.',
    who: 'Who is this?', how: 'How to pray', offer: 'Offering', stampIt: 'Stamp my card',
    stamped: 'Stamped', moreStops: 'More stops ahead', backToMap: 'Back to map · next stop',
    noMore: 'This was the last stop', finishRoute: 'Finish route',
    doneTitle: 'Route complete!', doneLead: 'All {n} stamps collected. The finish is unlocked: draw a fortune at the Front Hall.',
    goFortune: 'Go draw a fortune', viewCard: 'See my keepsake card',
    fTitle: 'Fortune', fLocked: 'Finish your wish route before drawing a fortune.', fBackRoute: 'Back to my route',
    f1: 'Go to the sticks', f2: 'Ask with moon blocks', f3: 'Draw a stick', f4: 'Confirm', f5: 'Read the poem',
    f1Lead: 'Go to the fortune-stick holder in the Front Hall. Silently say your name, birthday, address and your question.', f1Btn: 'I’m at the stick holder',
    f2Lead: 'First ask with the moon blocks: may I draw a stick about this? You need a “holy” answer to continue.', throwBtn: 'Throw the blocks',
    f3Lead: 'Shake the holder and take the stick that falls out. Note its number.', drawBtn: 'Shake & draw', stickNo: 'Stick no.',
    f4Lead: 'Throw once more to confirm: “Is this my stick?”',
    sheng: 'Holy', shengM: 'One flat, one round: yes', xiao: 'Laughing', xiaoM: 'Both flat: the gods smile — ask again', yin: 'Negative', yinM: 'Both round: no',
    again: 'Throw again', redraw: 'Put it back and draw again', takeIt: 'Take this stick',
    poemTitle: 'Poem no. {n}', poemNote: 'Sample poem — the live site will use Longshan’s original Guanyin poems.',
    readBtn: 'Read it online',
    rTitle: 'Your reading', rMeaning: 'Meaning', rTip: 'Advice', rLangs: 'Reading language',
    rCouponTitle: 'Amulet offer unlocked', rCouponLead: 'For your {r} route: 10% off the recommended items.', rCouponBtn: 'See recommendations',
    shopTitle: 'Amulets & gifts', shopLead: 'Choose on your phone, then show the QR at the counter — no crowding over the display.',
    rec: 'For your route', off: '10% off', add: 'Add', added: 'Added', code: 'Item',
    cart: 'Your list', empty: 'Nothing selected yet', total: 'Total', checkout: 'How to pay?',
    payTitle: 'How to pay?', payCard: 'Pay online', payCardM: 'By card — then pick up at the counter',
    payCash: 'Cash QR code', payCashM: 'Get an order QR and pay cash at the counter',
    payConfirm: 'Confirm payment (demo)', payNote: 'Demo only: no charge is made and no card number is collected.',
    orderTitle: 'Order', orderPaid: 'Paid · pick up at the counter', orderCash: 'Unpaid · show this at the counter and pay cash',
    orderNo: 'Order no.', amount: 'Amount', counter: 'The counter is beside the Tiger Gate exit, marked on the map.',
    toCard: 'Get my keepsake card',
    cardTitle: 'My keepsake card', cardLead: 'Today’s stamps, turned into a card you can keep. Show the QR at the gift shop to collect the printed card.',
    cardRoute: 'Wish route', cardDate: 'Visited', cardFortune: 'Fortune', cardRedeem: 'Redeem QR',
    notYet: 'Not yet',
    aboutTitle: 'Site structure', aboutLead: 'A mobile page opened from QR codes in the temple. Four phases and four core features follow the visit: worship → fortune → keepsake.',
    core: 'Core features', c1: '3D interactive map', c1m: 'Worship in order and collect stamps', c2: 'Online fortune & reading', c2m: 'Multilingual readings linked to amulet offers', c3: 'Gift picks & shop', c3m: 'Choose first, pay fast with a QR', c4: 'Keepsake card', c4m: 'Physical stamps become a collectible card',
    demo: 'Demo mode (unlock all steps)', reset: 'Start over', siteMap: 'Site structure', restart: 'Start over',
    sample: 'Sample data', mapLoading: 'Loading 3D map…', mapFail: 'This device can’t show the 3D map. Follow the written directions.',
    yes: 'Yes', no: 'No', step: 'Step', of: '/', reset3d: 'Full view'
  },
  ja: {
    scanOpen: 'QRを読んで開く',
    brand: '龍山寺 参拝ガイド', brandSub: '艋舺龍山寺 · 現地ウェブ',
    ph1: '到着', ph2: '参拝', ph3: 'おみくじ', ph4: 'お守り',
    openedBy: '龍門の案内板QRから開きました',
    homeTitle: 'わかる、迷わない、持ち帰れる',
    homeLead: '願いのルートを選び、3Dマップに沿って順番に参拝・スタンプを集めます。三川殿でおみくじを引き、オンラインで解説を読み、お守りを持ち帰りましょう。',
    chooseLang: '言語を選ぶ', start: '参拝をはじめる',
    j1: 'ルートを選ぶ', j2: '順番に参拝・スタンプ', j3: 'ポエとおみくじ', j4: '解説・お守り',
    routesTitle: '願いのルートを選ぶ', routesLead: 'ルートごとに色の違うスタンプカードがあります。',
    stops: 'か所', choose: '選ぶ',
    ovTitle: 'ルート概要', ovWho: '参拝する神様', ovOffer: 'お供え', ovStamps: 'スタンプ',
    people: '柱', sets: 'つ', stampsUnit: '個',
    ovOrder: '参拝の順番', ovOffers: 'おすすめのお供え', ovIncense: '龍山寺では線香を減らしており、香炉は観音炉のみです。合掌して祈れば十分です。',
    cardTake: 'スタンプカードをもらう', cardTakeLead: '龍門横の受付で「{c}」のスタンプカードを受け取ってください。神様ごとにスタンプ台で押します。',
    gotCard: 'カードを受け取った・はじめる', changeRoute: 'ルートを変える',
    nextStop: '次の目的地', mapHint: 'マップは次の目的地だけ光ります。着いたらスタンプ台のQRを読み取ります。',
    arrived: '着いた · スタンプ台のQRを読む', progress: '進み具合',
    scanTitle: 'スタンプ台のQRを読む', scanLead: '「{d}」のスタンプ台横のQRコードに向けてください。',
    scanSim: '読み取り成功（デモ）', scanNote: 'デモ版ではカメラを起動しません。本番ではスマホのカメラが開きます。',
    who: 'どんな神様？', how: '参拝のしかた', offer: 'お供え', stampIt: 'カードにスタンプ',
    stamped: '押印済み', moreStops: 'まだ次があります', backToMap: 'マップへ · 次の目的地',
    noMore: 'ここが最後です', finishRoute: 'ルート完了',
    doneTitle: 'ルート完了！', doneLead: 'スタンプ {n} 個がそろいました。ゴール解放：三川殿でおみくじを引きましょう。',
    goFortune: 'おみくじへ', viewCard: '記念カードを見る',
    fTitle: 'おみくじ', fLocked: 'ルートを参拝し終えてからおみくじを引きます。', fBackRoute: 'ルートに戻る',
    f1: 'おみくじ筒へ', f2: 'ポエで伺う', f3: '一本引く', f4: 'ポエで確認', f5: '籤詩を見る',
    f1Lead: '三川殿のおみくじ筒の前へ。心の中で名前・生年月日・住所と聞きたいことを伝えます。', f1Btn: '筒の前に来た',
    f2Lead: 'まずポエで「このことについて引いてよいか」伺います。聖筊が出たら引けます。', throwBtn: 'ポエを投げる',
    f3Lead: '筒を振り、飛び出した一本を取って番号を覚えます。', drawBtn: '筒を振って引く', stickNo: '番号',
    f4Lead: 'もう一度ポエで「この籤でよいか」確認します。',
    sheng: '聖筊', shengM: '平らと丸が一つずつ：イエス', xiao: '笑筊', xiaoM: '両方平ら：神様が笑っている、もう一度', yin: '陰筊', yinM: '両方丸い：ノー',
    again: 'もう一度投げる', redraw: '籤を戻して引き直す', takeIt: 'この籤をいただく',
    poemTitle: '第 {n} 籤', poemNote: 'デモ用の籤詩です。本番では龍山寺の観音籤の原文を使います。',
    readBtn: 'オンラインで解説',
    rTitle: 'おみくじ解説', rMeaning: '意味', rTip: 'アドバイス', rLangs: '解説の言語',
    rCouponTitle: 'お守り特典が解放されました', rCouponLead: '「{r}」ルートのおすすめ商品が10%オフ。', rCouponBtn: 'おすすめを見る',
    shopTitle: 'お守り・グッズ', shopLead: 'スマホで先に選び、カウンターでQRを見せるだけ。ショーケース前で混雑しません。',
    rec: 'ルートのおすすめ', off: '10%オフ', add: '追加', added: '追加済み', code: '品番',
    cart: '選んだ商品', empty: 'まだ選んでいません', total: '合計', checkout: '支払い方法',
    payTitle: '支払い方法', payCard: 'オンライン決済', payCardM: 'カードで支払い、カウンターで受け取り',
    payCash: '現金QRコード', payCashM: '注文QRを作り、カウンターで現金払い',
    payConfirm: '支払いを確定（デモ）', payNote: 'デモのため実際の請求はなく、カード番号も集めません。',
    orderTitle: '注文', orderPaid: '支払い済み · カウンターで受け取り', orderCash: '未払い · カウンターで提示して現金払い',
    orderNo: '注文番号', amount: '金額', counter: 'カウンターは虎門出口の横です（マップに表示）。',
    toCard: '記念カードを受け取る',
    cardTitle: 'わたしの記念カード', cardLead: '今日のスタンプが持ち帰れるカードに。売店でQRを見せると実物のカードと交換できます。',
    cardRoute: '願いのルート', cardDate: '参拝日', cardFortune: 'おみくじ', cardRedeem: '交換QR',
    notYet: '未完了',
    aboutTitle: 'サイト構成', aboutLead: '境内のQRから開くスマホ用ページ。4つの段階と4つの機能で「参拝 → おみくじ → 記念品」の流れを支えます。',
    core: '主な機能', c1: '3Dインタラクティブマップ', c1m: 'ルート順に参拝しスタンプを集める', c2: 'オンラインおみくじ・解説', c2m: '多言語の解説とお守り特典', c3: 'おすすめ・ショップ', c3m: '先に選んでQRでスムーズに購入', c4: '記念カード', c4m: '実物のスタンプを記念カードに',
    demo: 'デモモード（全ステップ解放）', reset: 'はじめから', siteMap: 'サイト構成', restart: 'はじめから',
    sample: 'サンプルデータ', mapLoading: '3Dマップを読み込み中…', mapFail: 'この端末では3Dマップを表示できません。文字の案内に従ってください。',
    yes: 'はい', no: 'いいえ', step: 'ステップ', of: '/', reset3d: '全体表示'
  },
  ko: {
    scanOpen: 'QR 스캔으로 열기',
    brand: '용산사 참배 가이드', brandSub: '멍자 용산사 · 현장 웹',
    ph1: '도착', ph2: '참배', ph3: '제비뽑기', ph4: '부적',
    openedBy: '용문 안내판 QR로 열었습니다',
    homeTitle: '알기 쉽게, 헤매지 않게, 가져가게',
    homeLead: '소원 루트를 골라 3D 지도를 따라 순서대로 참배하고 도장을 모으세요. 삼천전에서 제비를 뽑고 온라인으로 풀이를 읽은 뒤 부적을 가져가세요.',
    chooseLang: '언어 선택', start: '참배 시작',
    j1: '루트 선택', j2: '순서대로 참배·도장', j3: '자오베이·제비뽑기', j4: '풀이·부적',
    routesTitle: '소원 루트 선택', routesLead: '루트마다 다른 색의 도장 카드가 있습니다.',
    stops: '곳', choose: '선택',
    ovTitle: '루트 개요', ovWho: '참배할 신', ovOffer: '공물', ovStamps: '도장',
    people: '분', sets: '개', stampsUnit: '개',
    ovOrder: '참배 순서', ovOffers: '추천 공물', ovIncense: '용산사는 향을 줄여 관음향로만 남겼습니다. 합장하고 기도하면 충분합니다.',
    cardTake: '도장 카드 받기', cardTakeLead: '용문 옆 안내데스크에서 {c} 도장 카드를 받으세요. 신을 참배할 때마다 도장대에서 찍습니다.',
    gotCard: '카드를 받았어요 · 시작', changeRoute: '루트 바꾸기',
    nextStop: '다음 장소', mapHint: '지도에는 다음 장소만 표시됩니다. 도착하면 도장대 옆 QR을 스캔하세요.',
    arrived: '도착 · 도장대 QR 스캔', progress: '진행',
    scanTitle: '도장대 QR 스캔', scanLead: '「{d}」 도장대 옆 QR 코드를 비추세요.',
    scanSim: '스캔 성공(데모)', scanNote: '데모 버전은 카메라를 열지 않습니다. 실제 버전은 휴대폰 카메라가 열립니다.',
    who: '어떤 신인가요?', how: '참배 방법', offer: '공물', stampIt: '카드에 도장 찍기',
    stamped: '도장 완료', moreStops: '다음 장소가 있어요', backToMap: '지도로 · 다음 장소',
    noMore: '마지막 장소입니다', finishRoute: '루트 완료',
    doneTitle: '루트 완료!', doneLead: '도장 {n}개를 모두 모았습니다. 종착지 해제: 삼천전에서 제비를 뽑으세요.',
    goFortune: '제비뽑기로', viewCard: '기념 카드 보기',
    fTitle: '제비뽑기', fLocked: '루트 참배를 마친 뒤에 제비를 뽑을 수 있습니다.', fBackRoute: '루트로 돌아가기',
    f1: '제비통으로', f2: '자오베이로 묻기', f3: '제비 한 개', f4: '자오베이 확인', f5: '첨시 보기',
    f1Lead: '삼천전의 제비통 앞으로 가세요. 마음속으로 이름·생일·주소와 묻고 싶은 일을 말합니다.', f1Btn: '제비통 앞이에요',
    f2Lead: '먼저 자오베이로 “이 일로 제비를 뽑아도 될까요?” 묻습니다. 성교가 나와야 뽑을 수 있습니다.', throwBtn: '자오베이 던지기',
    f3Lead: '통을 흔들어 튀어나온 한 개를 뽑고 번호를 기억하세요.', drawBtn: '흔들어 뽑기', stickNo: '번호',
    f4Lead: '한 번 더 던져 “이 제비가 맞나요?” 확인합니다.',
    sheng: '성교', shengM: '평평한 면과 둥근 면 하나씩: 예', xiao: '소교', xiaoM: '둘 다 평평: 신이 웃음, 다시 묻기', yin: '음교', yinM: '둘 다 둥긂: 아니오',
    again: '다시 던지기', redraw: '제비를 넣고 다시 뽑기', takeIt: '이 제비 받기',
    poemTitle: '제 {n} 첨', poemNote: '데모 첨시입니다. 실제 버전은 용산사 관음첨 원문을 사용합니다.',
    readBtn: '온라인 풀이',
    rTitle: '첨시 풀이', rMeaning: '뜻', rTip: '조언', rLangs: '풀이 언어',
    rCouponTitle: '부적 혜택 해제', rCouponLead: '「{r}」 루트 추천 상품 10% 할인.', rCouponBtn: '추천 상품 보기',
    shopTitle: '부적과 기념품', shopLead: '휴대폰으로 먼저 고르고 카운터에서 QR만 보여주세요. 진열대 앞에서 붐비지 않습니다.',
    rec: '루트 추천', off: '10% 할인', add: '담기', added: '담음', code: '품번',
    cart: '선택한 상품', empty: '아직 선택하지 않았습니다', total: '합계', checkout: '결제 방법',
    payTitle: '결제 방법', payCard: '온라인 결제', payCardM: '카드 결제 후 카운터에서 수령',
    payCash: '현금 QR 코드', payCashM: '주문 QR을 만들어 카운터에서 현금 결제',
    payConfirm: '결제 확인(데모)', payNote: '데모이므로 실제 결제되지 않으며 카드 번호를 수집하지 않습니다.',
    orderTitle: '주문', orderPaid: '결제 완료 · 카운터에서 수령', orderCash: '미결제 · 카운터에서 보여주고 현금 결제',
    orderNo: '주문 번호', amount: '금액', counter: '카운터는 호문 출구 옆이며 지도에 표시되어 있습니다.',
    toCard: '기념 카드 받기',
    cardTitle: '나의 기념 카드', cardLead: '오늘의 도장이 가져갈 수 있는 카드가 됩니다. 기념품점에서 QR을 보여주고 실물 카드로 교환하세요.',
    cardRoute: '소원 루트', cardDate: '참배일', cardFortune: '제비', cardRedeem: '교환 QR',
    notYet: '미완료',
    aboutTitle: '사이트 구조', aboutLead: '사원 안 QR로 여는 모바일 페이지. 4단계와 4가지 핵심 기능이 「참배 → 제비뽑기 → 기념품」 여정을 따라갑니다.',
    core: '핵심 기능', c1: '3D 인터랙티브 지도', c1m: '루트 순서대로 참배하고 도장 모으기', c2: '온라인 제비뽑기·풀이', c2m: '다국어 풀이와 부적 혜택 연결', c3: '추천 상품·상점', c3m: '먼저 고르고 QR로 빠르게 구매', c4: '기념 카드', c4m: '실물 도장을 기념 카드로',
    demo: '데모 모드(모든 단계 해제)', reset: '처음부터', siteMap: '사이트 구조', restart: '처음부터',
    sample: '샘플 데이터', mapLoading: '3D 지도 불러오는 중…', mapFail: '이 기기에서는 3D 지도를 표시할 수 없습니다. 글 안내를 따라가세요.',
    yes: '예', no: '아니오', step: '단계', of: '/', reset3d: '전체 보기'
  }
};

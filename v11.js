/* v11 — group feedback round ("CẦN ĐIỀU CHỈNH" 11/26):
   routes per the group's table, 三川殿 / 觀音爐 stations, layout per the temple guide map
   (西廂 太歲廳 · 東廂 油香處・解籤處 · 開山廳 · 觀光服務處 · 香燭販賣處 · 籤詩座), menu, cart, payments.
   Worship steps follow lungshan.org.tw (如何參拜); contact per the temple's 280th-anniversary booklet. */
(function () {
  const L = window.LS;
  const T = (o) => o;

  /* ---------- stations ---------- */
  L.deities.sanchuan = {
    pos: [0, 10.2], seal: '川',
    name: { zh: '三川殿', en: 'Front Hall (Sanchuan Hall)', ja: '三川殿', ko: '삼천전', vi: 'Tam Xuyên Điện', th: 'วิหารซานชวน' },
    hall: { zh: '前殿・由龍門進入', en: 'Front hall · enter by the Dragon Gate', ja: '前殿・龍門から入る', ko: '전전 · 용문으로 입장', vi: 'Tiền điện · vào bằng Long Môn', th: 'วิหารหน้า · เข้าทางประตูมังกร' },
    role: { zh: '龍山寺的前殿。殿前一對銅鑄蟠龍柱鑄於 1918 年，是臺灣唯一的銅鑄龍柱。觀音靈籤的籤筒與籤詩櫃也在這裡。', en: 'The temple’s front hall. Its pair of bronze coiled-dragon pillars, cast in 1918, are the only bronze dragon pillars in Taiwan. The Guanyin fortune sticks and poem cabinet are here too.', ja: '龍山寺の前殿。殿前の一対の銅製蟠龍柱は1918年鋳造で、台湾唯一の銅鋳龍柱です。観音霊籤の籤筒と籤詩棚もここにあります。', ko: '용산사의 전전입니다. 앞의 한 쌍의 청동 반룡주는 1918년에 주조된 대만 유일의 청동 용기둥이에요. 관음 영첨의 제비통과 첨시함도 여기 있어요.', vi: 'Tiền điện của chùa. Đôi cột rồng cuộn bằng đồng phía trước đúc năm 1918, là cột rồng đồng duy nhất ở Đài Loan. Ống xăm và tủ thẻ xăm Quan Âm cũng ở đây.', th: 'วิหารหน้าของวัด เสามังกรสำริดคู่หน้าวิหารหล่อเมื่อปี 1918 เป็นเสามังกรสำริดแห่งเดียวในไต้หวัน กระบอกเซียมซีและตู้ใบเซียมซีของเจ้าแม่กวนอิมก็อยู่ที่นี่' },
    how: { zh: ['由右手邊的龍門進入（正門只在節慶開啟）', '可在龍門內右側的香燭販賣處準備供品，供盤在龍門前的洗果台拿取', '整理心情，面向正殿合掌，往中庭前進'], en: ['Enter by the Dragon Gate on the right (the central door opens only on festival days)', 'Buy offerings at the stall inside on the right; take a plate from the fruit-washing table in front of the gate', 'Settle your mind, face the Main Hall with palms together, and walk on into the courtyard'], ja: ['右手の龍門から入る（正門は祭事の時のみ開きます）', '龍門内右側の香燭販売処で供物を用意し、供え皿は龍門前の洗果台で受け取る', '心を落ち着け、正殿に向かって合掌し、中庭へ進む'], ko: ['오른쪽 용문으로 입장해요(정문은 축제일에만 열려요)', '용문 안 오른쪽 향초 판매처에서 공양물을 준비하고, 공양 접시는 용문 앞 세척대에서 가져가요', '마음을 가다듬고 정전을 향해 합장한 뒤 중정으로 들어가요'], vi: ['Vào bằng Long Môn bên tay phải (cửa chính chỉ mở vào dịp lễ)', 'Chuẩn bị lễ vật ở quầy hương đèn bên phải trong Long Môn; lấy đĩa ở bàn rửa trái cây trước cổng', 'Tĩnh tâm, chắp tay hướng về Chính điện rồi đi vào sân giữa'], th: ['เข้าทางประตูมังกรด้านขวา (ประตูกลางเปิดเฉพาะวันเทศกาล)', 'เตรียมของไหว้ที่ร้านธูปเทียนด้านขวาในประตูมังกร หยิบถาดที่โต๊ะล้างผลไม้หน้าประตู', 'ตั้งจิตให้สงบ พนมมือหันหน้าไปทางวิหารหลัก แล้วเดินเข้าลานกลาง'] },
    offer: { zh: '在此準備全程供品', en: 'Prepare offerings for the whole route here', ja: 'ここで全行程の供物を用意', ko: '여기서 전체 공양물을 준비해요', vi: 'Chuẩn bị lễ vật cho cả lộ trình tại đây', th: 'เตรียมของไหว้สำหรับทั้งเส้นทางที่นี่' }
  };
  L.deities.censer = {
    pos: [0, 21.5], seal: '爐',
    name: { zh: '觀音爐（過爐）', en: 'Guanyin incense burner', ja: '観音炉（炉にかざす）', ko: '관음로(과로)', vi: 'Lư hương Quan Âm (hơ qua lư)', th: 'กระถางธูปกวนอิม (ผ่านควันธูป)' },
    hall: { zh: '中庭・圓通寶殿前', en: 'Courtyard · in front of the Main Hall', ja: '中庭・圓通宝殿の前', ko: '중정 · 원통보전 앞', vi: 'Sân giữa · trước Chính điện', th: 'ลานกลาง · หน้าวิหารหลัก' },
    role: { zh: '中庭的大香爐，爐腳有「憨番抬廟角」的雕塑。求得的紅線、買的香火袋，都要在這裡過爐。', en: 'The great courtyard burner, its corners “carried” by sculpted foreigners. Red threads and incense pouches are passed over its smoke here.', ja: '中庭の大香炉で、四隅を支える「憨番抬廟角」の像があります。授かった赤い糸やお守りは、ここで炉にかざします。', ko: '중정의 큰 향로로, 모서리를 떠받친 인물 조각이 유명해요. 받은 붉은 실과 향화대는 여기서 연기에 쐬어요.', vi: 'Lư hương lớn giữa sân, bốn góc có tượng người khiêng nổi tiếng. Chỉ đỏ xin được và túi hương đều mang đến đây hơ qua khói.', th: 'กระถางธูปใหญ่กลางลาน มีรูปปั้นคนแบกมุมกระถาง ด้ายแดงและถุงเครื่องรางต้องนำมาผ่านควันที่นี่' },
    how: { zh: ['先向月老稟告：求得紅線、要過爐', '將紅線平舉在觀音爐上方', '以順時針方向繞爐三圈，同時默念心願', '過爐後隨身攜帶，例如放進皮夾'], en: ['First tell Yue Lao you received the thread and will pass it over the burner', 'Hold the red thread level above the Guanyin burner', 'Circle it clockwise three times while silently making your wish', 'Keep it with you afterwards — in your wallet, for example'], ja: ['まず月老に、赤い糸を授かり炉にかざすことを報告', '赤い糸を観音炉の上で水平に持つ', '願いを念じながら時計回りに三周させる', 'その後は財布などに入れて持ち歩く'], ko: ['먼저 월하노인께 붉은 실을 받아 과로한다고 아뢰어요', '붉은 실을 관음로 위에 수평으로 들어요', '소원을 빌며 시계 방향으로 세 바퀴 돌려요', '그 후 지갑 등에 넣어 늘 지니고 다녀요'], vi: ['Trước hết thưa với Nguyệt Lão rằng đã xin được chỉ đỏ và sẽ hơ qua lư', 'Cầm sợi chỉ đỏ ngang phía trên lư hương Quan Âm', 'Xoay theo chiều kim đồng hồ ba vòng, thầm khấn nguyện', 'Sau đó mang theo bên mình, ví dụ để trong ví'], th: ['บอกเยวี่ยเหลาก่อนว่าได้ด้ายแดงแล้วและจะนำไปผ่านควัน', 'ถือด้ายแดงให้ขนานอยู่เหนือกระถางกวนอิม', 'วนตามเข็มนาฬิกาสามรอบพร้อมอธิษฐานในใจ', 'จากนั้นพกติดตัว เช่นใส่ไว้ในกระเป๋าสตางค์'] },
    offer: { zh: '不需另備供品', en: 'No offering needed', ja: '供物は不要', ko: '공양물은 필요 없어요', vi: 'Không cần lễ vật', th: 'ไม่ต้องใช้ของไหว้' }
  };
  L.godInfo.sanchuan = { art: 'hall', fact: L.deities.sanchuan.role };
  L.godInfo.censer = { art: 'censer', label: '觀音', fact: L.deities.censer.role };
  L.hallShort.sanchuan = '前殿'; L.hallShort.censer = '中庭';
  L.deities.guanyin.pos = [0, 29.6];
  L.deities.tiangong.pos = [0, 25.8];
  L.deities.guanyin.hall = { zh: '圓通寶殿（正殿）', en: 'Main Hall (Yuantong Hall)', ja: '圓通宝殿（本殿）', ko: '원통보전(정전)', vi: 'Chính điện (Viên Thông Bảo Điện)', th: 'วิหารหลัก (หยวนทงเป่าเตี้ยน)' };
  L.deities.tiangong.hall = { zh: '天公爐前・轉身面向天空', en: 'At the Heaven censer · turn to face the sky', ja: '天公炉の前・振り返って天に向かう', ko: '천공로 앞 · 돌아서 하늘을 향해요', vi: 'Trước lư Thiên Công · quay người hướng lên trời', th: 'หน้ากระถางเทียนกง · หันไปทางท้องฟ้า' };

  /* ---------- walking graph (model metres, X east, Y north) ---------- */
  Object.assign(L.nodes, { sanchuan: [0, 10.2], censer: [0, 21.5], guanyin: [0, 29.6], tiangong: [0, 25.8], qiantong: [-10.5, 9.6], gdq: [-14, 57.4], jieqian: [15.6, 37], shop: [-21.3, 5.2] });
  L.edges = [['gate', 'dragon'], ['dragon', 'sanchuan'], ['dragon', 'fcE'], ['sanchuan', 'fc'], ['sanchuan', 'qiantong'], ['qiantong', 'tiger'], ['fcE', 'fc'], ['fc', 'fcW'],
    ['fc', 'censer'], ['censer', 'tiangong'], ['tiangong', 'guanyin'], ['fcE', 'eC'], ['eC', 'jieqian'], ['eC', 'bcE'], ['bcE', 'bc'], ['bc', 'bcW'], ['bcW', 'wC'], ['wC', 'fcW'],
    ['fcW', 'tiger'], ['tiger', 'tigerGate'], ['tiger', 'shop'], ['shop', 'tigerGate'], ['mazu', 'bc'], ['wenchang', 'bcE'], ['huatuo', 'bcE'], ['guansheng', 'bcW'], ['yuelao', 'bcW'], ['gdq', 'bcW']];

  /* ---------- places ---------- */
  L.places.qiantong = { pos: [-10.5, 9.6], name: { zh: '觀音菩薩籤詩座', en: 'Guanyin fortune sticks', ja: '観音菩薩籤詩座', ko: '관음보살 첨시좌', vi: 'Nơi xin xăm Quan Âm', th: 'จุดเสี่ยงเซียมซีกวนอิม' } };
  L.places.gdq = { pos: [-14, 57.4], name: { zh: '關聖帝君籤詩座', en: 'Guan Gong fortune sticks', ja: '関聖帝君籤詩座', ko: '관성제군 첨시좌', vi: 'Nơi xin xăm Quan Thánh', th: 'จุดเสี่ยงเซียมซีกวนอู' } };
  L.places.jieqian = { pos: [19.6, 37], name: { zh: '解籤處', en: 'Fortune reading desk', ja: '解籤処', ko: '해첨처', vi: 'Nơi giải xăm', th: 'จุดแปลเซียมซี' } };
  L.places.shop = { pos: [-21.3, 5.2], name: { zh: '觀光服務處', en: 'Visitor service & gift counter', ja: '観光サービス処', ko: '관광 서비스처', vi: 'Quầy dịch vụ du khách', th: 'จุดบริการนักท่องเที่ยว' } };
  L.qianSets.guanyin.at = 'qiantong';
  L.qianSets.guanyin.where = { zh: '三川殿・觀音菩薩籤詩座（虎門旁）', en: 'Front Hall · Guanyin fortune-stick table, by the Tiger Gate', ja: '三川殿・観音菩薩籤詩座（虎門のそば）', ko: '삼천전 · 관음보살 첨시좌(호문 옆)', vi: 'Tam Xuyên Điện · bàn xin xăm Quan Âm (cạnh Hổ Môn)', th: 'วิหารซานชวน · โต๊ะเซียมซีกวนอิม (ข้างประตูเสือ)' };
  L.qianSets.guandi.at = 'gdq';
  L.qianSets.guandi.where = { zh: '後殿西側・關聖帝君籤詩座', en: 'Rear Hall, west · Guan Gong fortune-stick table', ja: '後殿西側・関聖帝君籤詩座', ko: '후전 서쪽 · 관성제군 첨시좌', vi: 'Hậu điện phía tây · bàn xin xăm Quan Thánh', th: 'วิหารหลังฝั่งตะวันตก · โต๊ะเซียมซีกวนอู' };

  /* ---------- 2D plan areas (names for the plan; after the temple guide map) ---------- */
  L.areas = {
    westWing: { zh: '西廂', en: 'West wing', ja: '西廂', ko: '서상', vi: 'Tây sương', th: 'ปีกตะวันตก' },
    eastWing: { zh: '東廂', en: 'East wing', ja: '東廂', ko: '동상', vi: 'Đông sương', th: 'ปีกตะวันออก' },
    taisui: { zh: '太歲廳', en: 'Tai Sui Hall', ja: '太歳庁', ko: '태세청', vi: 'Sảnh Thái Tuế', th: 'ห้องไท่ซุ่ย' },
    youxiang: { zh: '油香處', en: 'Donations', ja: '油香処', ko: '유향처', vi: 'Nơi công đức', th: 'จุดทำบุญ' },
    jieqian: { zh: '解籤處', en: 'Fortune reading', ja: '解籤処', ko: '해첨처', vi: 'Giải xăm', th: 'แปลเซียมซี' },
    kaishan: { zh: '開山廳', en: 'Founders’ Hall', ja: '開山庁', ko: '개산청', vi: 'Sảnh Khai Sơn', th: 'ห้องไคซาน' },
    service: { zh: '觀光服務處', en: 'Visitor service', ja: '観光サービス処', ko: '관광 서비스처', vi: 'Dịch vụ du khách', th: 'บริการนักท่องเที่ยว' },
    candles: { zh: '香燭販賣處', en: 'Incense & offerings', ja: '香燭販売処', ko: '향초 판매처', vi: 'Quầy hương đèn', th: 'ร้านธูปเทียน' },
    gyCenser: { zh: '觀音爐', en: 'Guanyin burner', ja: '観音炉', ko: '관음로', vi: 'Lư Quan Âm', th: 'กระถางกวนอิม' },
    tgCenser: { zh: '天公爐', en: 'Heaven burner', ja: '天公炉', ko: '천공로', vi: 'Lư Thiên Công', th: 'กระถางเทียนกง' },
    gyQian: { zh: '觀音籤詩座', en: 'Guanyin sticks', ja: '観音籤詩座', ko: '관음 첨시좌', vi: 'Xăm Quan Âm', th: 'เซียมซีกวนอิม' },
    gdQian: { zh: '關帝籤詩座', en: 'Guan Gong sticks', ja: '関帝籤詩座', ko: '관제 첨시좌', vi: 'Xăm Quan Đế', th: 'เซียมซีกวนอู' },
    pond: { zh: '魚池', en: 'Fish pond', ja: '鯉の池', ko: '연못', vi: 'Hồ cá', th: 'บ่อปลา' },
    plaza: { zh: '前埕', en: 'Forecourt', ja: '前庭', ko: '앞마당', vi: 'Sân trước', th: 'ลานหน้า' },
    entrance: { zh: '入口', en: 'In', ja: '入口', ko: '입구', vi: 'Vào', th: 'ทางเข้า' },
    exit: { zh: '出口', en: 'Out', ja: '出口', ko: '출구', vi: 'Ra', th: 'ทางออก' }
  };

  /* ---------- routes (group's table) ---------- */
  const R = L.routes;
  R.money.stops = ['sanchuan', 'guanyin', 'tiangong', 'mazu', 'guansheng']; R.money.focus = 'guansheng'; R.money.qian = 'guandi';
  R.love.stops = ['sanchuan', 'guanyin', 'tiangong', 'yuelao', 'censer']; R.love.focus = 'yuelao'; R.love.qian = 'guanyin';
  R.study.stops = ['sanchuan', 'guanyin', 'tiangong', 'wenchang']; R.study.focus = 'wenchang'; R.study.qian = 'guanyin';
  R.all.stops = ['sanchuan', 'guanyin', 'tiangong', 'mazu', 'wenchang', 'huatuo', 'guansheng', 'yuelao']; R.all.focus = null; R.all.qian = 'guanyin';
  R.love.offers = { zh: ['鮮花素果', '喜糖或甜食（給月老）'], en: ['Flowers & fruit', 'Wedding candy or sweets (for Yue Lao)'], ja: ['生花・果物', '飴や甘いお菓子（月老へ）'], ko: ['생화·과일', '사탕이나 단 과자(월하노인께)'], vi: ['Hoa tươi & trái cây', 'Kẹo cưới hoặc đồ ngọt (dâng Nguyệt Lão)'], th: ['ดอกไม้และผลไม้', 'ลูกอมหรือขนมหวาน (ถวายเยวี่ยเหลา)'] };
  R.money.offers = { zh: ['鮮花素果', '餅乾或糖果'], en: ['Flowers & fruit', 'Biscuits or sweets'], ja: ['生花・果物', 'お菓子'], ko: ['생화·과일', '과자나 사탕'], vi: ['Hoa tươi & trái cây', 'Bánh kẹo'], th: ['ดอกไม้และผลไม้', 'ขนมหรือลูกอม'] };
  R.study.offers = { zh: ['鮮花素果', '文昌供品：蔥、芹菜、蘿蔔、包子粽子'], en: ['Flowers & fruit', 'For Wenchang: scallion, celery, radish, buns & rice dumplings'], ja: ['生花・果物', '文昌へ：ネギ・セロリ・大根・肉まん・ちまき'], ko: ['생화·과일', '문창께: 파·셀러리·무·만두·쭝쯔'], vi: ['Hoa tươi & trái cây', 'Dâng Văn Xương: hành, cần tây, củ cải, bánh bao & bánh ú'], th: ['ดอกไม้และผลไม้', 'ถวายเหวินชาง: ต้นหอม ขึ้นฉ่าย หัวไชเท้า ซาลาเปา บ๊ะจ่าง'] };
  R.all.offers = { zh: ['鮮花素果（各站共用）'], en: ['Flowers & fruit (shared by all stops)'], ja: ['生花・果物（全か所共用）'], ko: ['생화·과일(모든 곳 공용)'], vi: ['Hoa tươi & trái cây (dùng chung mọi điểm)'], th: ['ดอกไม้และผลไม้ (ใช้ร่วมกันทุกจุด)'] };

  /* route-specific reminders on a station's card */
  L.routeNotes = {
    study: { guanyin: { zh: '拜完觀世音菩薩，再向一旁的文殊菩薩祈求智慧、學業精進。', en: 'After Guanyin, also pray to Manjushri beside her for wisdom and progress in your studies.', ja: '観世音菩薩の後、隣の文殊菩薩にも知恵と学業成就を祈りましょう。', ko: '관세음보살께 참배한 뒤 곁의 문수보살께 지혜와 학업 성취를 빌어요.', vi: 'Lễ Quan Âm xong, hãy cầu Văn Thù Bồ Tát bên cạnh ban trí tuệ, học hành tiến bộ.', th: 'ไหว้กวนอิมแล้ว ให้ขอพรพระมัญชุศรีด้านข้างเรื่องปัญญาและการเรียน' } },
    money: { mazu: { zh: '天上聖母殿內也供奉福德正神（土地公），求財可一併祈求。', en: 'The Mazu Hall also enshrines the Earth God (Fude Zhengshen) — pray to him for wealth too.', ja: '天上聖母殿には福徳正神（土地公）も祀られています。金運も一緒に祈りましょう。', ko: '천상성모전에는 복덕정신(토지공)도 모셔져 있어 재물운도 함께 빌 수 있어요.', vi: 'Điện Thiên Thượng Thánh Mẫu còn thờ Phúc Đức Chính Thần (Thổ Địa) — cầu tài lộc luôn tại đây.', th: 'วิหารมาจู่ยังประดิษฐานเทพแห่งผืนดิน (ฝูเต๋อ) ขอพรเรื่องโชคลาภได้ด้วย' },
      guansheng: { zh: '關聖帝君被奉為武財神。參拜後，就在殿旁的關聖帝君籤詩座求籤。', en: 'Guan Gong is honoured as the martial god of wealth. After praying, draw your fortune at the Guan Gong stick table beside the hall.', ja: '関聖帝君は武財神として信仰されています。参拝後、殿のそばの関聖帝君籤詩座でおみくじを。', ko: '관성제군은 무재신으로 모셔져요. 참배 후 옆의 관성제군 첨시좌에서 점괘를 뽑아요.', vi: 'Quan Thánh được tôn là Võ Tài Thần. Lễ xong, xin xăm ngay tại bàn xăm Quan Thánh cạnh điện.', th: 'กวนอูได้รับการบูชาเป็นเทพโชคลาภฝ่ายบู๊ ไหว้แล้วเสี่ยงเซียมซีที่โต๊ะเซียมซีกวนอูข้างวิหาร' } },
    love: { yuelao: { zh: '向月老說明姓名、生日、住址與心願；擲筊連續三個聖筊，就能取紅線。', en: 'Tell Yue Lao your name, birthday, address and wish. Three holy blocks in a row and you may take a red thread.', ja: '月老に名前・誕生日・住所・願いを伝え、聖筊が三回続けば赤い糸を授かれます。', ko: '월하노인께 이름·생일·주소·소원을 아뢰고, 성교가 세 번 연속 나오면 붉은 실을 받아요.', vi: 'Thưa với Nguyệt Lão tên, ngày sinh, địa chỉ và mong ước; gieo được ba keo thánh liên tiếp là được lấy chỉ đỏ.', th: 'บอกเยวี่ยเหลาชื่อ วันเกิด ที่อยู่ และคำขอ โยนได้เซิ่งเจียวสามครั้งติดกันจึงรับด้ายแดงได้' } }
  };

  /* ---------- UI strings ---------- */
  const add = {
    menu: { zh: '選單', en: 'Menu', ja: 'メニュー', ko: '메뉴', vi: 'Menu', th: 'เมนู' },
    back: { zh: '返回', en: 'Back', ja: '戻る', ko: '뒤로', vi: 'Quay lại', th: 'ย้อนกลับ' },
    mLang: { zh: '語言', en: 'Language', ja: '言語', ko: '언어', vi: 'Ngôn ngữ', th: 'ภาษา' },
    mShop: { zh: '平安符商店', en: 'Amulet shop', ja: 'お守りショップ', ko: '부적 상점', vi: 'Cửa hàng bùa bình an', th: 'ร้านเครื่องราง' },
    mCart: { zh: '購物車', en: 'Cart', ja: 'カート', ko: '장바구니', vi: 'Giỏ hàng', th: 'ตะกร้า' },
    mSite: { zh: '龍山寺官方網站', en: 'Temple website', ja: '龍山寺公式サイト', ko: '용산사 공식 사이트', vi: 'Website chính thức của chùa', th: 'เว็บไซต์ทางการของวัด' },
    mContact: { zh: '聯絡龍山寺', en: 'Contact the temple', ja: '龍山寺への連絡', ko: '용산사 연락처', vi: 'Liên hệ chùa', th: 'ติดต่อวัด' },
    mAbout: { zh: '關於本專案', en: 'About this project', ja: 'このプロジェクトについて', ko: '프로젝트 소개', vi: 'Giới thiệu dự án', th: 'เกี่ยวกับโครงการ' },
    cAddr: { zh: '臺北市萬華區廣州街 211 號', en: 'No. 211, Guangzhou St., Wanhua Dist., Taipei', ja: '台北市萬華区広州街211号', ko: '타이베이시 완화구 광저우가 211호', vi: 'Số 211 đường Quảng Châu, quận Vạn Hoa, Đài Bắc', th: 'เลขที่ 211 ถนนกว่างโจว เขตว่านหัว ไทเป' },
    cHours: { zh: '開放時間 06:00–22:00（辦事處 07:00–21:30）', en: 'Open 06:00–22:00 (office 07:00–21:30)', ja: '開放時間 6:00–22:00（事務所 7:00–21:30）', ko: '개방 06:00–22:00(사무소 07:00–21:30)', vi: 'Mở cửa 06:00–22:00 (văn phòng 07:00–21:30)', th: 'เปิด 06:00–22:00 (สำนักงาน 07:00–21:30)' },
    cTel: { zh: '電話', en: 'Phone', ja: '電話', ko: '전화', vi: 'Điện thoại', th: 'โทร' },
    cMap: { zh: '在 Google 地圖開啟', en: 'Open in Google Maps', ja: 'Googleマップで開く', ko: 'Google 지도에서 열기', vi: 'Mở trên Google Maps', th: 'เปิดใน Google Maps' },
    aboutLead: { zh: '本網站是第七組「龍山寺信仰國際化與方法計劃」的現場導覽原型。外國旅客在廟前掃描 QR Code，就能用自己的語言選擇祈願路線、依官方順序參拜與集章、求籤並線上解籤，最後選購平安符。', en: 'This site is the on-site guide prototype for Group 7’s project “Internationalising Longshan Temple’s faith.” Visitors scan a QR code at the gate, then — in their own language — choose a wish route, worship in the temple’s order while collecting stamps, draw and read a fortune, and finally pick an amulet.', ja: '本サイトは第7グループ「龍山寺信仰の国際化と方法計画」の現地ガイド試作です。訪問者は門前でQRコードを読み取り、自分の言語で祈願ルートを選び、公式の順番で参拝・スタンプ集め、おみくじとオンライン解説、そしてお守り選びまで体験できます。', ko: '이 사이트는 7조 ‘용산사 신앙의 국제화와 방법 계획’의 현장 가이드 시제품입니다. 방문객은 입구에서 QR 코드를 스캔해 자신의 언어로 기원 코스를 고르고, 공식 순서대로 참배하며 도장을 모으고, 점괘를 뽑아 온라인으로 풀이를 본 뒤 부적을 고를 수 있어요.', vi: 'Website này là bản mẫu hướng dẫn tại chỗ của Nhóm 7 cho dự án “Quốc tế hóa tín ngưỡng chùa Long Sơn”. Du khách quét mã QR trước cổng, rồi bằng ngôn ngữ của mình chọn lộ trình cầu nguyện, bái theo đúng thứ tự của chùa và đóng dấu, xin xăm và xem giải xăm trực tuyến, cuối cùng chọn bùa bình an.', th: 'เว็บไซต์นี้เป็นต้นแบบไกด์หน้างานของกลุ่ม 7 ในโครงการ “ทำให้ความศรัทธาวัดหลงซานเป็นสากล” ผู้มาเยือนสแกน QR หน้าประตู แล้วเลือกเส้นทางขอพรเป็นภาษาของตน ไหว้ตามลำดับของวัดพร้อมสะสมตรา เสี่ยงเซียมซีและอ่านคำทำนายออนไลน์ แล้วเลือกเครื่องราง' },
    aboutNote: { zh: '本網站非龍山寺官方網站；QR 掃描與付款均為模擬。神明圖片與資料來源：龍山寺官方網站。', en: 'Not an official temple website; QR scanning and payment are simulated. Deity images and information: Lungshan Temple official website.', ja: '龍山寺の公式サイトではありません。QR読み取りと支払いは模擬です。神像の画像と情報：龍山寺公式サイト。', ko: '용산사 공식 사이트가 아니며, QR 스캔과 결제는 모의입니다. 신상 이미지와 정보: 용산사 공식 사이트.', vi: 'Đây không phải website chính thức của chùa; quét QR và thanh toán chỉ là mô phỏng. Ảnh và thông tin các vị thần: website chính thức của chùa Long Sơn.', th: 'ไม่ใช่เว็บไซต์ทางการของวัด การสแกน QR และการชำระเงินเป็นการจำลอง ภาพและข้อมูลเทพเจ้า: เว็บไซต์ทางการของวัดหลงซาน' },
    aboutMembers: { zh: '組員', en: 'Team', ja: 'メンバー', ko: '팀원', vi: 'Thành viên', th: 'สมาชิก' },
    aboutGroup: { zh: '第七組', en: 'Group 7', ja: '第7グループ', ko: '7조', vi: 'Nhóm 7', th: 'กลุ่ม 7' },
    gateKick: { zh: '艋舺龍山寺', en: 'Bangka Lungshan Temple', ja: '艋舺龍山寺', ko: '멍자 룽산사', vi: 'Chùa Long Sơn Mạnh Giáp', th: 'วัดหลงซาน ม่งเจี่ย' },
    gateTap: { zh: '輕觸山門，進入龍山寺', en: 'Tap the gate to enter', ja: '山門に触れて境内へ', ko: '산문을 눌러 입장하세요', vi: 'Chạm vào cổng để vào chùa', th: 'แตะประตูเพื่อเข้าวัด' },
    gateSub: { zh: '建於 1738 年・國定古蹟', en: 'Founded 1738 · National monument', ja: '1738年創建・国定古跡', ko: '1738년 창건 · 국가 고적', vi: 'Xây năm 1738 · Di tích quốc gia', th: 'สร้างปี 1738 · โบราณสถานแห่งชาติ' },
    mapTitle: { zh: '艋舺龍山寺・3D 導覽地圖', en: 'Lungshan Temple · 3D map', ja: '艋舺龍山寺・3D案内図', ko: '룽산사 · 3D 안내 지도', vi: 'Chùa Long Sơn · Bản đồ 3D', th: 'วัดหลงซาน · แผนที่ 3D' },
    dayMode: { zh: '白天', en: 'Day', ja: '昼', ko: '낮', vi: 'Ban ngày', th: 'กลางวัน' },
    nightMode: { zh: '夜晚', en: 'Night', ja: '夜', ko: '밤', vi: 'Ban đêm', th: 'กลางคืน' },
    offersLbl: { zh: '建議供品', en: 'Suggested offerings', ja: 'おすすめの供物', ko: '추천 공양물', vi: 'Lễ vật gợi ý', th: 'ของไหว้แนะนำ' },
    gotCard: { zh: '記得拿紀念卡，開始參拜', en: 'Pick up your keepsake card, then start', ja: '記念カードを受け取って参拝開始', ko: '기념 카드를 챙기고 참배 시작', vi: 'Nhớ lấy thẻ kỷ niệm, bắt đầu bái lễ', th: 'อย่าลืมรับการ์ดที่ระลึก แล้วเริ่มไหว้' },
    arrived: { zh: '請掃印章台 QR', en: 'Scan the QR at the stamp table', ja: 'スタンプ台のQRを読み取る', ko: '도장대의 QR을 스캔하세요', vi: 'Quét mã QR ở bàn đóng dấu', th: 'สแกน QR ที่โต๊ะประทับตรา' },
    nextShort: { zh: '下一站', en: 'Next stop', ja: '次へ', ko: '다음 장소', vi: 'Điểm tiếp theo', th: 'จุดถัดไป' },
    stampIt: { zh: '小卡蓋章', en: 'Stamp my card', ja: 'カードに押印', ko: '카드에 도장 찍기', vi: 'Đóng dấu vào thẻ', th: 'ประทับตราบนการ์ด' },
    flipHint: { zh: '點一下或左右滑動卡片，看怎麼拜', en: 'Tap or swipe the card to see how to pray', ja: 'タップか左右スワイプで参拝方法へ', ko: '카드를 누르거나 옆으로 밀어 참배 방법 보기', vi: 'Chạm hoặc vuốt ngang thẻ để xem cách bái', th: 'แตะหรือปัดการ์ดเพื่อดูวิธีไหว้' },
    flipBack: { zh: '翻回正面', en: 'Flip back', ja: '表に戻す', ko: '앞면 보기', vi: 'Lật lại mặt trước', th: 'พลิกกลับ' },
    whatPlace: { zh: '這裡是？', en: 'What is this place?', ja: 'ここは？', ko: '이곳은?', vi: 'Nơi này là gì?', th: 'ที่นี่คืออะไร?' },
    routeTip: { zh: '本路線提醒', en: 'For this route', ja: 'このルートのポイント', ko: '이 코스 팁', vi: 'Lưu ý cho lộ trình này', th: 'เคล็ดลับเส้นทางนี้' },
    stampedNext: { zh: '已蓋章，前往下一站', en: 'Stamped — on to the next stop', ja: '押印完了、次へ', ko: '도장 완료, 다음 장소로', vi: 'Đã đóng dấu — đến điểm tiếp theo', th: 'ประทับตราแล้ว ไปจุดถัดไป' },
    congrats: { zh: '恭喜完成參拜！', en: 'You’ve completed the route!', ja: '参拝コース完了です！', ko: '참배 코스를 마쳤어요!', vi: 'Chúc mừng bạn đã hoàn thành!', th: 'ยินดีด้วย ไหว้ครบแล้ว!' },
    congratsLead: { zh: '{n} 站的印章都集齊了。', en: 'All {n} stamps collected.', ja: '{n}か所すべてのスタンプが揃いました。', ko: '{n}곳의 도장을 모두 모았어요.', vi: 'Bạn đã có đủ {n} con dấu.', th: 'สะสมตราครบทั้ง {n} จุดแล้ว' },
    askQian: { zh: '要求籤嗎？', en: 'Would you like to draw a fortune?', ja: 'おみくじを引きますか？', ko: '점괘를 뽑아 볼까요?', vi: 'Bạn có muốn xin xăm không?', th: 'อยากเสี่ยงเซียมซีไหม?' },
    askQianLead: { zh: '依你的路線，請到 {p} 求籤。', en: 'For your route, draw it at {p}.', ja: 'あなたのルートでは {p} で引きます。', ko: '내 코스는 {p}에서 뽑아요.', vi: 'Với lộ trình của bạn, hãy xin xăm tại {p}.', th: 'สำหรับเส้นทางของคุณ เสี่ยงได้ที่ {p}' },
    yesQian: { zh: '好，去求籤', en: 'Yes, let’s go', ja: 'はい、引きに行く', ko: '네, 뽑으러 가요', vi: 'Có, đi xin xăm', th: 'ไปเลย' },
    noQian: { zh: '先不用，看平安符', en: 'Not now — see amulets', ja: '今回はやめてお守りを見る', ko: '다음에 — 부적 보기', vi: 'Để sau — xem bùa bình an', th: 'ไว้ก่อน ดูเครื่องราง' },
    toQianTitle: { zh: '前往求籤處', en: 'Head to the fortune sticks', ja: 'おみくじ所へ', ko: '첨시좌로 이동', vi: 'Đến nơi xin xăm', th: 'ไปที่จุดเสี่ยงเซียมซี' },
    atQian: { zh: '我到了，開始求籤', en: 'I’m here — start', ja: '着いた、始める', ko: '도착했어요, 시작', vi: 'Tôi đã đến — bắt đầu', th: 'ถึงแล้ว เริ่มเลย' },
    shakeBlocks: { zh: '搖一搖手機擲筊', en: 'Shake your phone to throw the blocks', ja: 'スマホを振って筊を投げる', ko: '휴대폰을 흔들어 교배를 던져요', vi: 'Lắc điện thoại để gieo keo', th: 'เขย่าโทรศัพท์เพื่อโยนไม้ปวย' },
    shakeTube: { zh: '搖手機三下抽籤', en: 'Shake your phone three times to draw a stick', ja: 'スマホを3回振っておみくじを引く', ko: '휴대폰을 세 번 흔들어 제비를 뽑아요', vi: 'Lắc điện thoại ba lần để rút xăm', th: 'เขย่าโทรศัพท์สามครั้งเพื่อเสี่ยงเซียมซี' },
    shakeN: { zh: '已搖 {n} / 3 下', en: 'Shaken {n} / 3', ja: '{n} / 3 回', ko: '{n} / 3번 흔듦', vi: 'Đã lắc {n} / 3', th: 'เขย่าแล้ว {n} / 3' },
    orTap: { zh: '沒有感應？點這裡', en: 'No sensor? Tap here', ja: 'センサーなし？ここをタップ', ko: '센서가 없나요? 여기를 눌러요', vi: 'Không lắc được? Chạm vào đây', th: 'ไม่มีเซนเซอร์? แตะที่นี่' },
    tapThrow: { zh: '擲筊', en: 'Throw', ja: '投げる', ko: '던지기', vi: 'Gieo keo', th: 'โยน' },
    tapShake: { zh: '搖籤筒', en: 'Shake the tube', ja: '筒を振る', ko: '통 흔들기', vi: 'Lắc ống xăm', th: 'เขย่ากระบอก' },
    enableShake: { zh: '開啟「搖一搖」', en: 'Turn on shake', ja: '「振る」をオン', ko: '흔들기 켜기', vi: 'Bật lắc điện thoại', th: 'เปิดการเขย่า' },
    soundOn: { zh: '音效', en: 'Sound', ja: '効果音', ko: '효과음', vi: 'Âm thanh', th: 'เสียง' },
    readDone: { zh: '完成', en: 'Done', ja: '完了', ko: '완료', vi: 'Hoàn tất', th: 'เสร็จสิ้น' },
    voucherTitle: { zh: '為你推薦・9 折', en: 'Picked for you · 10% off', ja: 'おすすめ・10%オフ', ko: '추천 상품 · 10% 할인', vi: 'Gợi ý cho bạn · giảm 10%', th: 'แนะนำสำหรับคุณ · ลด 10%' },
    voucherLead: { zh: '依你的「{r}」路線挑選，結帳自動折扣（示範）。', en: 'Chosen for your {r} route; the discount applies at checkout (demo).', ja: '「{r}」ルートに合わせて選びました。会計で自動割引（デモ）。', ko: '‘{r}’ 코스에 맞춘 추천, 결제 시 자동 할인(데모).', vi: 'Chọn theo lộ trình {r}; tự giảm khi thanh toán (mô phỏng).', th: 'เลือกตามเส้นทาง {r} ส่วนลดคิดตอนชำระ (สาธิต)' },
    seeMore: { zh: '看更多商品', en: 'See more products', ja: '他の商品を見る', ko: '다른 상품 보기', vi: 'Xem thêm sản phẩm khác', th: 'ดูสินค้าอื่น' },
    payTitle: { zh: '購物車', en: 'Cart', ja: 'カート', ko: '장바구니', vi: 'Giỏ hàng', th: 'ตะกร้า' },
    cartEmpty: { zh: '購物車是空的', en: 'Your cart is empty', ja: 'カートは空です', ko: '장바구니가 비어 있어요', vi: 'Giỏ hàng đang trống', th: 'ตะกร้าว่าง' },
    cartEmptyLead: { zh: '想帶一份平安回家嗎？去看看平安符吧。', en: 'Take some peace home with you — have a look at the amulets.', ja: '平安を持ち帰りませんか？お守りを見てみましょう。', ko: '평안을 집에 가져가 볼까요? 부적을 둘러보세요.', vi: 'Mang bình an về nhà nhé — xem các loại bùa bình an.', th: 'พาความสงบกลับบ้าน ไปดูเครื่องรางกัน' },
    payMethod: { zh: '付款方式', en: 'Payment method', ja: 'お支払い方法', ko: '결제 수단', vi: 'Phương thức thanh toán', th: 'วิธีชำระเงิน' },
    payApple: { zh: 'Apple Pay', en: 'Apple Pay', ja: 'Apple Pay', ko: 'Apple Pay', vi: 'Apple Pay', th: 'Apple Pay' },
    payLine: { zh: 'LINE Pay', en: 'LINE Pay', ja: 'LINE Pay', ko: 'LINE Pay', vi: 'LINE Pay', th: 'LINE Pay' },
    payGoogle: { zh: 'Google Pay', en: 'Google Pay', ja: 'Google Pay', ko: 'Google Pay', vi: 'Google Pay', th: 'Google Pay' },
    payCardNm: { zh: '信用卡', en: 'Credit card', ja: 'クレジットカード', ko: '신용카드', vi: 'Thẻ tín dụng', th: 'บัตรเครดิต' },
    payCashNm: { zh: '到櫃台付現', en: 'Pay cash at the counter', ja: 'カウンターで現金払い', ko: '카운터에서 현금 결제', vi: 'Trả tiền mặt tại quầy', th: 'จ่ายเงินสดที่เคาน์เตอร์' },
    payCashSub: { zh: '出示 QR，在觀光服務處付款取貨', en: 'Show the QR at the visitor service counter to pay and collect', ja: '観光サービス処でQRを見せて支払い・受け取り', ko: '관광 서비스처에서 QR을 보여주고 결제·수령', vi: 'Đưa mã QR ở quầy dịch vụ du khách để trả tiền và nhận hàng', th: 'แสดง QR ที่จุดบริการนักท่องเที่ยวเพื่อชำระและรับของ' },
    payDemo: { zh: '示範用，不會真的扣款', en: 'Demo only — nothing is charged', ja: 'デモのため実際の請求はありません', ko: '데모용으로 실제 결제되지 않아요', vi: 'Chỉ mô phỏng — không trừ tiền thật', th: 'สาธิตเท่านั้น ไม่มีการตัดเงินจริง' },
    payNow: { zh: '確認付款', en: 'Pay now', ja: '支払う', ko: '결제하기', vi: 'Thanh toán', th: 'ชำระเงิน' },
    jieqianHint: { zh: '看不懂籤詩？可到東廂的解籤處請人解說（10:00–19:00）。', en: 'Need help with the poem? The fortune reading desk in the east wing can explain it (10:00–19:00).', ja: '籤詩が分からない時は東廂の解籤処で解説を（10:00–19:00）。', ko: '첨시가 어렵다면 동상의 해첨처에서 풀이를 받을 수 있어요(10:00–19:00).', vi: 'Chưa hiểu thẻ xăm? Đến nơi giải xăm ở Đông sương để được giải thích (10:00–19:00).', th: 'อ่านไม่เข้าใจ? ไปจุดแปลเซียมซีที่ปีกตะวันออกได้ (10:00–19:00)' },
    exitTiger: { zh: '參拜結束，請由左側的虎門離開。', en: 'When you’re done, leave by the Tiger Gate on the left.', ja: '参拝後は左側の虎門から出ます。', ko: '참배를 마치면 왼쪽 호문으로 나가요.', vi: 'Xong lễ, hãy ra bằng Hổ Môn bên trái.', th: 'ไหว้เสร็จแล้ว ออกทางประตูเสือด้านซ้าย' },
    pickupAt: { zh: '取貨地點：虎門旁的觀光服務處', en: 'Pick up at the visitor service counter by the Tiger Gate', ja: '受け取り：虎門そばの観光サービス処', ko: '수령: 호문 옆 관광 서비스처', vi: 'Nhận hàng tại quầy dịch vụ du khách cạnh Hổ Môn', th: 'รับของที่จุดบริการนักท่องเที่ยวข้างประตูเสือ' },
    fingerBlocks: { zh: '按住筊杯搖一搖，放手擲筊', en: 'Hold the blocks, shake, let go', ja: '筊を押さえて振り、離して投げる', ko: '교배를 잡고 흔든 뒤 놓으세요', vi: 'Chạm giữ keo, lắc rồi thả tay', th: 'แตะค้างที่ไม้ปวย เขย่าแล้วปล่อย' },
    fingerTube: { zh: '按住籤筒，搖三下', en: 'Hold the tube, shake 3 times', ja: '籤筒を押さえて3回振る', ko: '산통을 잡고 세 번 흔드세요', vi: 'Chạm giữ ống xăm, lắc 3 lần', th: 'แตะค้างที่กระบอก เขย่า 3 ครั้ง' },
    sensorNote: { zh: '在 Claude 預覽視窗中，瀏覽器不允許讀取手機動作感應，所以這裡改用手指搖；網站正式上線（獨立網址）後即可直接搖手機。', en: 'Inside the Claude preview the browser blocks the phone’s motion sensor, so shake with your finger here. On the live site (its own address) you can shake the phone itself.', ja: 'Claudeのプレビュー内ではブラウザがモーションセンサーを使わせないため、ここでは指で振ります。独自のURLで公開すればスマホを直接振れます。', ko: 'Claude 미리보기 안에서는 브라우저가 동작 센서를 막기 때문에 여기서는 손가락으로 흔들어요. 별도 주소로 공개하면 휴대폰을 직접 흔들 수 있어요.', vi: 'Trong khung xem trước của Claude, trình duyệt chặn cảm biến chuyển động nên ở đây dùng ngón tay để lắc. Khi web chạy ở địa chỉ riêng, bạn có thể lắc điện thoại thật.', th: 'ในหน้าตัวอย่างของ Claude เบราว์เซอร์บล็อกเซนเซอร์การเคลื่อนไหว จึงใช้นิ้วเขย่าแทน เมื่อเว็บออนไลน์ที่ที่อยู่ของตัวเอง จะเขย่าโทรศัพท์ได้จริง' },
    stopsUnit: { zh: '站', en: 'stops', ja: 'か所', ko: '곳', vi: 'điểm', th: 'จุด' }
  };
  for (const k in add) for (const l in add[k]) { L.t[l] = L.t[l] || {}; L.t[l][k] = add[k][l]; }

  /* tap descriptions for plan areas (reuse the facility texts where they exist) */
  const F = id => ((L.facilities || []).find(f => f.id === id) || {}).desc;
  L.areaDesc = {
    taisui: F('taisui'), jieqian: F('jieqian'), service: F('tourism'), candles: F('offering'), gyCenser: F('censer'), gyQian: F('qiantong'), gdQian: F('qiantong'),
    tgCenser: { zh: '圓通寶殿前的天公爐。拜完觀世音菩薩後，轉身面向天空朝拜天公。', en: 'The Heaven burner before the Main Hall. After Guanyin, turn around and face the sky to worship the Jade Emperor.', ja: '圓通宝殿前の天公炉。観世音菩薩の後、振り返って天に向かい天公を拝みます。', ko: '원통보전 앞의 천공로. 관세음보살 참배 후 돌아서 하늘을 향해 천공께 참배해요.', vi: 'Lư Thiên Công trước Chính điện. Lễ Quan Âm xong, quay người hướng lên trời bái Thiên Công.', th: 'กระถางเทียนกงหน้าวิหารหลัก ไหว้กวนอิมแล้วหันไปทางท้องฟ้าไหว้เทียนกง' },
    pond: { zh: '前埕西側的魚池，就在虎門出口的斜前方，池中有錦鯉悠游。', en: 'The fish pond on the west side of the forecourt, diagonally in front of the Tiger Gate exit, with koi gliding about.', ja: '前庭西側の池。虎門出口の斜め前にあり、錦鯉が泳いでいます。', ko: '앞마당 서쪽 연못으로, 호문 출구의 대각선 앞에 있으며 비단잉어가 헤엄쳐요.', vi: 'Hồ cá phía tây sân trước, chéo phía trước lối ra Hổ Môn, có cá koi bơi lội.', th: 'บ่อปลาฝั่งตะวันตกของลานหน้า เยื้องหน้าทางออกประตูเสือ มีปลาคาร์ปว่ายอยู่' },
    youxiang: { zh: '東廂的油香處，是添油香（捐獻香油錢）的地方。', en: 'In the east wing: the place to make donations (“adding oil and incense”).', ja: '東廂の油香処。お布施（香油銭）を納める場所です。', ko: '동상의 유향처로, 향유전(헌금)을 내는 곳이에요.', vi: 'Ở Đông sương: nơi công đức, góp tiền dầu hương.', th: 'ในปีกตะวันออก เป็นที่ทำบุญค่าน้ำมันและธูป' },
    kaishan: { zh: '鼓樓旁的開山廳。', en: 'The Founders’ Hall beside the Drum Tower.', ja: '鼓楼のそばの開山庁。', ko: '고루 옆의 개산청.', vi: 'Sảnh Khai Sơn cạnh lầu trống.', th: 'ห้องไคซานข้างหอกลอง' },
    westWing: { zh: '西廂：鼓樓、開山廳與太歲廳都在這一側。', en: 'West wing: the Drum Tower, Founders’ Hall and Tai Sui Hall are on this side.', ja: '西廂：鼓楼・開山庁・太歳庁がこちら側にあります。', ko: '서상: 고루·개산청·태세청이 이쪽에 있어요.', vi: 'Tây sương: lầu trống, sảnh Khai Sơn và sảnh Thái Tuế ở phía này.', th: 'ปีกตะวันตก: หอกลอง ห้องไคซาน และห้องไท่ซุ่ยอยู่ฝั่งนี้' },
    eastWing: { zh: '東廂：鐘樓、解籤處與油香處都在這一側。', en: 'East wing: the Bell Tower, fortune reading desk and donations office are on this side.', ja: '東廂：鐘楼・解籤処・油香処がこちら側にあります。', ko: '동상: 종루·해첨처·유향처가 이쪽에 있어요.', vi: 'Đông sương: lầu chuông, nơi giải xăm và nơi công đức ở phía này.', th: 'ปีกตะวันออก: หอระฆัง จุดแปลเซียมซี และจุดทำบุญอยู่ฝั่งนี้' }
  };
  L.team = ['卓紫睎', '阮玉映', '阮玉仁', '顏宇沛'];
})();

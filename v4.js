/* v4：依龍山寺官網參拜順序調整路線、三組籤筒、更多商品、新增介面文字。載入於 lang_extra.js 之後。
   官網參拜順序：龍門入 → 正殿觀世音菩薩（再拜文殊、普賢）→ 轉身拜天公 → 後殿神明依序（由右至左）→ 月老 → 虎門出。 */
(function () {
  const L = window.LS;

  /* ---------- 路線（依官網順序；後殿由右至左：文昌 → 天上聖母 → 關聖 → 月老 → 華佗） ---------- */
  Object.assign(L.routes.health, { stops: ['guanyin', 'tiangong', 'mazu', 'huatuo'], focus: 'huatuo', qian: 'guanyin' });
  Object.assign(L.routes.love, { stops: ['guanyin', 'tiangong', 'wenchang', 'mazu', 'guansheng', 'yuelao'], focus: 'yuelao', qian: 'yuelao' });
  Object.assign(L.routes.study, { stops: ['guanyin', 'tiangong', 'wenchang', 'mazu'], focus: 'wenchang', qian: 'guanyin' });
  Object.assign(L.routes.all, { stops: ['guanyin', 'tiangong', 'wenchang', 'mazu', 'guansheng', 'yuelao', 'huatuo'], focus: null, qian: 'guanyin' });
  L.routes.love.offers = {
    zh: ['鮮花素果 1 份（各站共用）', '喜糖或甜食 1 份（給月老）'], en: ['1 set of flowers & fruit (shared)', '1 bag of candy or sweets (for Yue Lao)'],
    ja: ['生花・果物 1 セット（共用）', '飴か甘いお菓子 1 つ（月老へ）'], ko: ['생화·과일 1세트(공용)', '사탕이나 단 과자 1개(월하노인께)'],
    vi: ['1 phần hoa tươi & trái cây (dùng chung)', '1 phần kẹo hoặc đồ ngọt (dâng Nguyệt Lão)'], th: ['ดอกไม้และผลไม้ 1 ชุด (ใช้ร่วมกัน)', 'ลูกอมหรือขนมหวาน 1 ชุด (ถวายเยวี่ยเหลา)']
  };
  L.routes.health.offers = {
    zh: ['鮮花素果 1 份（各站共用）'], en: ['1 set of flowers & fruit (shared)'], ja: ['生花・果物 1 セット（共用）'], ko: ['생화·과일 1세트(공용)'], vi: ['1 phần hoa tươi & trái cây (dùng chung)'], th: ['ดอกไม้และผลไม้ 1 ชุด (ใช้ร่วมกัน)']
  };
  L.routes.love.desc = { zh: '求良緣、感情順利；依序拜完各殿，最後到月老廳', en: 'For a good match — visit every hall in order, Yue Lao last', ja: '良縁・恋愛成就。各殿を順に参拝し、最後に月老庁へ', ko: '좋은 인연 — 각 전을 순서대로, 마지막에 월로청', vi: 'Cầu duyên — lễ lần lượt các điện, cuối cùng là Nguyệt Lão', th: 'ขอคู่ — ไหว้ทุกวิหารตามลำดับ แล้วจบที่เยวี่ยเหลา' };
  L.routes.study.desc = { zh: '考試、升學、學語言；重點在後殿東側文昌帝君', en: 'Exams and study — focus on Wenchang, east side of the Rear Hall', ja: '試験・進学・語学。後殿東側の文昌帝君が中心', ko: '시험·진학·어학 — 후전 동쪽 문창제군이 중심', vi: 'Thi cử, học hành — trọng tâm là Văn Xương ở phía đông hậu điện', th: 'สอบและการเรียน — เน้นเทพเหวินชางฝั่งตะวันออกของวิหารหลัง' };
  L.routes.all.desc = { zh: '依官網順序七站全巡，認識龍山寺主要神明', en: 'All seven stops in the official order', ja: '公式の順番で7か所を巡る', ko: '공식 순서대로 일곱 곳을 모두', vi: 'Đủ bảy điểm theo thứ tự chính thức của chùa', th: 'ครบเจ็ดจุดตามลำดับทางการของวัด' };

  /* 觀音：官網說明先拜觀世音，再拜文殊、普賢 */
  const gy = L.deities.guanyin.how;
  const add = { zh: '再依序拜兩旁的文殊菩薩、普賢菩薩', en: 'Then pay respects to Manjushri and Samantabhadra on either side', ja: '続いて両脇の文殊菩薩・普賢菩薩にも参拝', ko: '이어서 양옆의 문수보살·보현보살께도 참배', vi: 'Sau đó lễ Văn Thù và Phổ Hiền Bồ Tát hai bên', th: 'จากนั้นไหว้พระโพธิสัตว์เหวินซูและผู่เสียนสองข้าง' };
  for (const l in add) if (gy[l] && !gy[l].includes(add[l])) gy[l].push(add[l]);
  L.deities.tiangong.how = {
    zh: ['在正殿前轉身，面向廟外天空', '雙手合十，稟告姓名、生日、住址與來意', '鞠躬三拜'],
    en: ['In front of the Main Hall, turn around to face the sky', 'Palms together; state your name, birthday, address and purpose', 'Bow three times'],
    ja: ['本殿の前で振り返り、空に向かう', '合掌し、名前・生年月日・住所と目的を伝える', '三回お辞儀する'],
    ko: ['본전 앞에서 뒤돌아 하늘을 향합니다', '합장하고 이름·생일·주소와 목적을 고합니다', '세 번 절합니다'],
    vi: ['Trước chính điện, quay người hướng lên trời', 'Chắp tay, thưa họ tên, ngày sinh, địa chỉ và mục đích', 'Vái ba vái'],
    th: ['หน้าวิหารหลัก หันหลังมองท้องฟ้า', 'พนมมือ บอกชื่อ วันเกิด ที่อยู่ และจุดประสงค์', 'โค้งคำนับสามครั้ง']
  };

  /* ---------- 三組籤 ---------- */
  L.qianSets = {
    guanyin: { at: 'qiantong', glyph: '觀',
      name: { zh: '觀世音菩薩靈籤', en: 'Guanyin oracle', ja: '観世音菩薩霊籤', ko: '관세음보살 영첨', vi: 'Xăm Quan Âm', th: 'เซียมซีกวนอิม' },
      desc: { zh: '各種問題都可以問，是龍山寺主要的求籤處', en: 'For any question — the temple’s main fortune sticks', ja: 'どんな悩みも。龍山寺の主なおみくじ', ko: '어떤 질문이든 — 용산사의 대표 제비', vi: 'Hỏi mọi việc — nơi xin xăm chính của chùa', th: 'ถามได้ทุกเรื่อง — จุดเสี่ยงเซียมซีหลักของวัด' },
      where: { zh: '三川殿籤筒・面向觀世音', en: 'Front Hall stick holder, facing Guanyin', ja: '三川殿のおみくじ筒・観音に向かって', ko: '삼천전 제비통 · 관음을 향해', vi: 'Ống xăm Tam Xuyên Điện, hướng về Quan Âm', th: 'กระบอกเซียมซีวิหารซานชวน หันหน้าหากวนอิม' } },
    yuelao: { at: 'yuelao', glyph: '緣',
      name: { zh: '月下老人姻緣籤', en: 'Yue Lao love oracle', ja: '月下老人 縁結び籤', ko: '월하노인 인연첨', vi: 'Xăm nhân duyên Nguyệt Lão', th: 'เซียมซีความรักเยวี่ยเหลา' },
      desc: { zh: '專問感情：告白、約會、曖昧、復合、婚姻', en: 'Love only: confessing, dating, unclear relationships, getting back together, marriage', ja: '恋愛専用：告白・デート・曖昧・復縁・結婚', ko: '사랑 전용: 고백·데이트·썸·재회·결혼', vi: 'Chỉ hỏi tình duyên: tỏ tình, hẹn hò, mập mờ, quay lại, hôn nhân', th: 'เฉพาะความรัก: สารภาพ เดต คลุมเครือ คืนดี แต่งงาน' },
      where: { zh: '月老廳・先向月老擲筊請示', en: 'Yue Lao Hall — ask Yue Lao first', ja: '月老庁・まず月老に伺う', ko: '월로청 · 먼저 월하노인께 여쭙기', vi: 'Sảnh Nguyệt Lão — xin phép Nguyệt Lão trước', th: 'ศาลาเยวี่ยเหลา — ขออนุญาตเยวี่ยเหลาก่อน' } },
    guandi: { at: 'guansheng', glyph: '關',
      name: { zh: '關聖帝君靈籤', en: 'Guan Gong oracle', ja: '関聖帝君霊籤', ko: '관성제군 영첨', vi: 'Xăm Quan Thánh Đế Quân', th: 'เซียมซีเทพกวนอู' },
      desc: { zh: '問工作、事業、財運（官網：工作疑問可向關帝求籤）', en: 'Work, career and money questions', ja: '仕事・事業・金運の相談に', ko: '일·사업·재물운 질문', vi: 'Hỏi công việc, sự nghiệp, tài vận', th: 'ถามเรื่องงาน อาชีพ การเงิน' },
      where: { zh: '後殿西側・關聖帝君殿', en: 'Guan Gong Hall, west side of the Rear Hall', ja: '後殿西側・関聖帝君殿', ko: '후전 서쪽 · 관성제군전', vi: 'Điện Quan Thánh, phía tây hậu điện', th: 'วิหารกวนอู ฝั่งตะวันตกของวิหารหลัง' } }
  };

  /* ---------- 商品（示範價格）：平安符 A 系列、其他 B 系列 ---------- */
  L.products.push(
    { code: 'A05', price: 100, color: '#9E1B16', glyph: '香', kind: 'pouch', name: { zh: '香火袋', en: 'Incense pouch (xianghuo dai)', ja: '香火袋', ko: '향화대', vi: 'Túi hương hỏa', th: 'ถุงเซียงหั่ว' } },
    { code: 'A06', price: 80, color: '#2C6E49', glyph: '安', kind: 'card', name: { zh: '平安御守卡', en: 'Peace blessing card', ja: '平安お守りカード', ko: '평안 카드 부적', vi: 'Thẻ bùa bình an', th: 'การ์ดเครื่องรางแคล้วคลาด' } },
    { code: 'B05', price: 150, color: '#B8471F', glyph: '寺', kind: 'cards', name: { zh: '龍山寺明信片組', en: 'Longshan postcard set', ja: '龍山寺ポストカードセット', ko: '용산사 엽서 세트', vi: 'Bộ bưu thiếp chùa Long Sơn', th: 'ชุดโปสการ์ดวัดหลงซาน' } },
    { code: 'B06', price: 60, color: '#D99A16', glyph: '籤', kind: 'bookmark', name: { zh: '籤詩書籤', en: 'Fortune-poem bookmark', ja: '籤詩しおり', ko: '첨시 책갈피', vi: 'Kẹp sách thơ xăm', th: 'ที่คั่นหนังสือเซียมซี' } }
  );

  /* ---------- 介面文字（六語） ---------- */
  const K = {
    zh: { focusTag: '主祈', ovSkip: '龍山寺提醒：請依序參拜，經過其他神明也合十致意，不要跳過。拜完從虎門離開。', ovSummary: '{a} 位神明 · 供品 {b} 份 · 集章 {c} 個', ovPreview: '路線',
      fSet: '選一組籤', fSetLead: '一支籤只問一件事。依你想問的事選籤筒。', recFor: '推薦', fWhere: '地點', fGo: '到籤筒前了，開始',
      f2Lead: '面向神明，稟告姓名、生日、住址與想問的事，擲筊請示可否求籤。', yinAsk: '神明暫不同意，可以再誠心請示一次',
      f4Lead: '擲筊確認是不是這支籤：要連續三個聖筊。', streak: '聖筊 {n}/3', poemSrc: '籤詩與解籤依《龍山寺籤詩白話解籤彙編》。',
      rSummary: '綜合建議', rPoem: '籤詩', rPoemBh: '白話', rYi: '籤意', rJie: '解籤', rOrig: '中文原文與白話解籤', rAspects: '感情五問', dongpo: '東坡解',
      shopRec: '為你推薦', shopAmulets: '平安符', shopOther: '其他商品', viewAll: '查看全部', allTitle: '全部商品', fAll: '全部', fAmulet: '平安符', fGift: '紀念品',
      guoLu: '買了香火袋或平安符：先到司掌的神明前稟告，再到觀音爐上方順時針過爐三圈。', exitTiger: '參拜完畢由虎門離開，櫃台就在虎門前。' },
    en: { focusTag: 'Main wish', ovSkip: 'The temple asks you to worship in order and greet every deity you pass — don’t skip any. Leave by the Tiger Gate.', ovSummary: '{a} deities · {b} offering sets · {c} stamps', ovPreview: 'Route',
      fSet: 'Choose a set of sticks', fSetLead: 'One stick answers one question. Pick the set that fits what you want to ask.', recFor: 'Suggested', fWhere: 'Where', fGo: 'I’m at the sticks — start',
      f2Lead: 'Face the deity, state your name, birthday, address and question, then throw the blocks to ask if you may draw.', yinAsk: 'Not yet permitted — you may ask once more sincerely',
      f4Lead: 'Throw to confirm this is your stick: you need three “holy” answers in a row.', streak: 'Holy {n}/3', poemSrc: 'Poems and readings follow the Longshan oracle compilation.',
      rSummary: 'In short', rPoem: 'Poem', rPoemBh: 'Plain Chinese', rYi: 'Meaning', rJie: 'Reading', rOrig: 'Chinese original & explanation', rAspects: 'Five love questions', dongpo: 'Su Dongpo’s reading',
      shopRec: 'For you', shopAmulets: 'Amulets', shopOther: 'Other items', viewAll: 'View all', allTitle: 'All items', fAll: 'All', fAmulet: 'Amulets', fGift: 'Souvenirs',
      guoLu: 'Bought an incense pouch or amulet? Tell the deity in charge, then pass it clockwise three times over the Guanyin censer.', exitTiger: 'Leave by the Tiger Gate — the counter is right in front of it.' },
    ja: { focusTag: '主な祈願', ovSkip: '龍山寺のお願い：順番に参拝し、通りがかった神様にも合掌を。飛ばさないでください。最後は虎門から出ます。', ovSummary: '神様 {a} 柱・お供え {b} つ・スタンプ {c} 個', ovPreview: 'ルート',
      fSet: 'おみくじを選ぶ', fSetLead: '一本の籤で聞けるのは一つだけ。聞きたいことに合う筒を選んで。', recFor: 'おすすめ', fWhere: '場所', fGo: '筒の前に来た・はじめる',
      f2Lead: '神様に向かい、名前・生年月日・住所と聞きたいことを伝え、ポエで引いてよいか伺います。', yinAsk: 'まだ許しが出ません。もう一度心を込めて伺えます',
      f4Lead: 'この籤でよいか確認：聖筊が3回続けば確定です。', streak: '聖筊 {n}/3', poemSrc: '籤詩と解説は「龍山寺籤詩白話解籤彙編」に基づきます。',
      rSummary: 'まとめ', rPoem: '籤詩', rPoemBh: '現代語訳', rYi: '籤意', rJie: '解籤', rOrig: '中国語の原文と解説', rAspects: '恋愛の5項目', dongpo: '東坡解',
      shopRec: 'あなたへのおすすめ', shopAmulets: 'お守り', shopOther: 'その他の商品', viewAll: 'すべて見る', allTitle: 'すべての商品', fAll: 'すべて', fAmulet: 'お守り', fGift: '記念品',
      guoLu: '香火袋やお守りを買ったら：担当の神様に報告し、観音炉の上で時計回りに3回まわします。', exitTiger: '参拝後は虎門から。カウンターは虎門の前です。' },
    ko: { focusTag: '주 기원', ovSkip: '용산사 안내: 순서대로 참배하고 지나는 신께도 합장하세요. 건너뛰지 마세요. 마지막엔 호문으로 나갑니다.', ovSummary: '신 {a}분 · 공물 {b}개 · 도장 {c}개', ovPreview: '루트',
      fSet: '제비 고르기', fSetLead: '제비 하나에 질문 하나. 묻고 싶은 일에 맞는 통을 고르세요.', recFor: '추천', fWhere: '위치', fGo: '제비통 앞이에요 · 시작',
      f2Lead: '신을 향해 이름·생일·주소와 질문을 고하고, 자오베이로 뽑아도 되는지 여쭙니다.', yinAsk: '아직 허락되지 않았어요. 다시 정성껏 여쭐 수 있어요',
      f4Lead: '이 제비가 맞는지 확인: 성교가 3번 연속 나와야 합니다.', streak: '성교 {n}/3', poemSrc: '첨시와 풀이는 「용산사 첨시 백화 해첨 휘편」에 따릅니다.',
      rSummary: '요약', rPoem: '첨시', rPoemBh: '현대어 풀이', rYi: '첨의', rJie: '해첨', rOrig: '중국어 원문과 풀이', rAspects: '연애 5문항', dongpo: '동파 해설',
      shopRec: '추천 상품', shopAmulets: '부적', shopOther: '기타 상품', viewAll: '전체 보기', allTitle: '전체 상품', fAll: '전체', fAmulet: '부적', fGift: '기념품',
      guoLu: '향화대나 부적을 샀다면: 담당 신께 고한 뒤 관음향로 위에서 시계방향으로 세 번 돌리세요.', exitTiger: '참배 후 호문으로 나가세요. 카운터는 호문 앞입니다.' },
    vi: { focusTag: 'Cầu chính', ovSkip: 'Chùa nhắc: hãy lễ theo thứ tự, đi qua vị thần nào cũng chắp tay chào, đừng bỏ qua. Lễ xong ra bằng cổng Hổ Môn.', ovSummary: '{a} vị thần · {b} phần lễ · {c} con dấu', ovPreview: 'Lộ trình',
      fSet: 'Chọn loại xăm', fSetLead: 'Mỗi que xăm chỉ hỏi một việc. Chọn ống xăm hợp với điều bạn muốn hỏi.', recFor: 'Gợi ý', fWhere: 'Vị trí', fGo: 'Đã ở ống xăm — bắt đầu',
      f2Lead: 'Hướng về thần, thưa họ tên, ngày sinh, địa chỉ và điều muốn hỏi, rồi gieo keo xin phép được rút xăm.', yinAsk: 'Thần chưa cho phép — có thể thành tâm xin lại một lần nữa',
      f4Lead: 'Gieo keo xác nhận đúng que này: cần ba Thánh bôi liên tiếp.', streak: 'Thánh bôi {n}/3', poemSrc: 'Thơ xăm và lời giải theo tập giải xăm chùa Long Sơn.',
      rSummary: 'Tóm lại', rPoem: 'Thơ xăm', rPoemBh: 'Diễn giải', rYi: 'Ý xăm', rJie: 'Giải xăm', rOrig: 'Nguyên văn tiếng Trung và diễn giải', rAspects: 'Năm câu hỏi tình duyên', dongpo: 'Lời giải của Tô Đông Pha',
      shopRec: 'Gợi ý cho bạn', shopAmulets: 'Bùa bình an', shopOther: 'Sản phẩm khác', viewAll: 'Xem tất cả', allTitle: 'Tất cả sản phẩm', fAll: 'Tất cả', fAmulet: 'Bùa', fGift: 'Quà lưu niệm',
      guoLu: 'Đã mua túi hương hỏa hay bùa: thưa với vị thần phụ trách, rồi hơ qua lư hương Quan Âm ba vòng theo chiều kim đồng hồ.', exitTiger: 'Lễ xong ra cổng Hổ Môn — quầy ngay trước cổng.' },
    th: { focusTag: 'องค์หลัก', ovSkip: 'วัดขอให้ไหว้ตามลำดับ ผ่านเทพองค์ใดให้พนมมือทักทาย อย่าข้าม ไหว้เสร็จออกทางประตูเสือ', ovSummary: 'เทพ {a} องค์ · ของไหว้ {b} ชุด · ตรา {c} ดวง', ovPreview: 'เส้นทาง',
      fSet: 'เลือกชุดเซียมซี', fSetLead: 'ไม้หนึ่งอันถามได้หนึ่งเรื่อง เลือกกระบอกให้ตรงกับเรื่องที่อยากถาม', recFor: 'แนะนำ', fWhere: 'ตำแหน่ง', fGo: 'อยู่ที่กระบอกแล้ว เริ่มเลย',
      f2Lead: 'หันหน้าหาเทพ บอกชื่อ วันเกิด ที่อยู่ และเรื่องที่ถาม แล้วโยนไม้ปวยขออนุญาตเสี่ยงเซียมซี', yinAsk: 'ยังไม่ได้รับอนุญาต ตั้งจิตขออีกครั้งได้',
      f4Lead: 'โยนไม้ปวยยืนยันว่าใช่ไม้อันนี้: ต้องได้ปวยศักดิ์สิทธิ์สามครั้งติด', streak: 'ปวยศักดิ์สิทธิ์ {n}/3', poemSrc: 'บทกลอนและคำทำนายตามชุดคำแปลเซียมซีวัดหลงซาน',
      rSummary: 'สรุป', rPoem: 'บทกลอน', rPoemBh: 'คำแปลภาษาจีนปัจจุบัน', rYi: 'ความหมาย', rJie: 'คำทำนาย', rOrig: 'ต้นฉบับภาษาจีนและคำอธิบาย', rAspects: 'ห้าคำถามเรื่องรัก', dongpo: 'คำทำนายของซูตงพัว',
      shopRec: 'แนะนำสำหรับคุณ', shopAmulets: 'เครื่องราง', shopOther: 'สินค้าอื่น ๆ', viewAll: 'ดูทั้งหมด', allTitle: 'สินค้าทั้งหมด', fAll: 'ทั้งหมด', fAmulet: 'เครื่องราง', fGift: 'ของที่ระลึก',
      guoLu: 'ซื้อถุงเซียงหั่วหรือเครื่องรางแล้ว: บอกเทพที่ดูแล แล้ววนเหนือกระถางธูปกวนอิมตามเข็มนาฬิกาสามรอบ', exitTiger: 'ไหว้เสร็จออกทางประตูเสือ เคาน์เตอร์อยู่หน้าประตู' }
  };
  for (const l in K) Object.assign(L.t[l], K[l]);
})();

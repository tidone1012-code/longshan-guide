/* v9 — temple facilities on the 2D plan + motion option.
   Sources: lungshan.org.tw (如何參拜, 語音導覽), EBC news on 2026 lamp registration (lamp halls, 太歲廳),
   taiwan.net.tw (bronze dragon pillars 1918, 憨番抬廟角). 太歲廳 = 西廂 per worshippers' reports; 解籤處 exact spot not published. */
(function () {
  const L = window.LS;
  const add = {
    vMotion: { zh: '動態', en: 'Motion', ja: '動き', ko: '움직임', vi: 'Chuyển động', th: 'การเคลื่อนไหว' },
    motionOn: { zh: '自動旋轉', en: 'Rotate', ja: '自動回転', ko: '자동 회전', vi: 'Xoay tự động', th: 'หมุนอัตโนมัติ' },
    motionOff: { zh: '靜止', en: 'Still', ja: '静止', ko: '정지', vi: 'Đứng yên', th: 'หยุดนิ่ง' },
    facilities: { zh: '設施', en: 'Facilities', ja: '施設', ko: '시설', vi: 'Tiện ích', th: 'จุดบริการ' },
    approxPos: { zh: '官網未標示確切位置，請以現場指示為準。', en: 'The exact spot isn’t published by the temple — follow the signs on site.', ja: '正確な位置は公式に公表されていません。現地の案内に従ってください。', ko: '정확한 위치는 공식적으로 안내되지 않았어요. 현장 안내를 따라 주세요.', vi: 'Chùa chưa công bố vị trí chính xác — hãy theo biển chỉ dẫn tại chỗ.', th: 'วัดไม่ได้ระบุตำแหน่งที่แน่นอน โปรดดูป้ายที่หน้างาน' }
  };
  for (const k in add) for (const l in add[k]) { L.t[l] = L.t[l] || {}; L.t[l][k] = add[k][l]; }

  /* amulet counter = the temple's 觀光部 in front of the Tiger Gate */
  Object.assign(L.places.shop.name, { zh: '觀光部（平安符・香火袋）', en: 'Gift shop (amulets)', ja: '観光部（お守り）', ko: '관광부(부적)', vi: 'Quầy lưu niệm (bùa)', th: 'ร้านของที่ระลึก (เครื่องราง)' });

  /* pos/pts in model metres (X east, Y north) */
  L.facilities = [
    { id: 'lamps', glyph: '燈', pts: [[19.8, 60.4], [6.4, 60.4], [21.1, 50.4], [-19.8, 60.4]],
      name: { zh: '點燈（光明燈）', en: 'Lamp lighting', ja: '点灯（光明灯）', ko: '등 밝히기(광명등)', vi: 'Thắp đèn (Quang minh đăng)', th: 'จุดตะเกียง (กวงหมิงเติง)' },
      desc: { zh: '每年年底開放登記（現場或官網）。文昌殿光明燈→文昌殿；聖母殿光明燈→聖母殿；藥師燈→華佗廳、文昌殿；財神燈、吉祥燈→關聖帝君殿；平安燈懸掛於寺內外。', en: 'Registration opens each year-end, on site or online. Wenchang lamps hang in the Wenchang Hall, Holy Mother lamps in the Mazu Hall, Medicine Buddha lamps in the Hua Tuo and Wenchang halls, wealth and good-luck lamps in the Guan Gong Hall; peace lanterns hang around the temple.', ja: '毎年年末に受付（現地またはオンライン）。文昌殿光明灯は文昌殿、聖母殿光明灯は聖母殿、薬師灯は華佗庁と文昌殿、財神灯・吉祥灯は関聖帝君殿、平安灯は寺の内外に掲げられます。', ko: '매년 연말에 현장 또는 온라인으로 접수해요. 문창전 광명등은 문창전, 성모전 광명등은 성모전, 약사등은 화타청·문창전, 재신등·길상등은 관성제군전에 모시고, 평안등은 사찰 안팎에 걸어요.', vi: 'Đăng ký vào cuối mỗi năm (tại chùa hoặc trên web). Đèn Văn Xương đặt ở điện Văn Xương; đèn Thánh Mẫu ở điện Thánh Mẫu; đèn Dược Sư ở sảnh Hoa Đà và điện Văn Xương; đèn Tài Thần, Cát Tường ở điện Quan Thánh; đèn bình an treo trong và ngoài chùa.', th: 'เปิดลงทะเบียนทุกปลายปี (ที่วัดหรือออนไลน์) ตะเกียงเหวินชางอยู่ที่วิหารเหวินชาง ตะเกียงเจ้าแม่อยู่ที่วิหารมาจู่ ตะเกียงไภษัชยคุรุอยู่ที่ห้องฮัวโต๋และวิหารเหวินชาง ตะเกียงไฉ่ซิงและจี๋เสียงอยู่ที่วิหารกวนอู ส่วนโคมผิงอันแขวนรอบวัด' } },
    { id: 'taisui', glyph: '歲', rect: [-23, 27.5, -16.6, 46], near: true,
      name: { zh: '太歲廳', en: 'Tai Sui Hall', ja: '太歳庁', ko: '태세청', vi: 'Sảnh Thái Tuế', th: 'ห้องไท่ซุ่ย' },
      desc: { zh: '安奉太歲星君。每年可在此登記安太歲、消災祭解，時間依寺方每年公告。位於西側廂房（面向正殿的左手邊）。', en: 'Enshrines the Tai Sui star lords. Each year you can register here to “settle Tai Sui” or for the misfortune-clearing rite; dates follow the temple’s yearly notice. West wing — on your left as you face the Main Hall.', ja: '太歳星君を祀ります。毎年ここで安太歳や厄払い（消災祭解）を申し込めます（日程は寺の告知に従う）。西側の廂房、正殿に向かって左手です。', ko: '태세성군을 모셔요. 매년 이곳에서 안태세·소재제해를 신청할 수 있어요(일정은 사찰 공지). 서쪽 회랑, 정전을 바라보고 왼쪽이에요.', vi: 'Thờ các vị Thái Tuế tinh quân. Mỗi năm có thể đăng ký "an Thái Tuế" hoặc lễ giải hạn tại đây; thời gian theo thông báo của chùa. Ở dãy phía tây — bên tay trái khi nhìn vào Chính điện.', th: 'ประดิษฐานเทพไท่ซุ่ย ทุกปีลงทะเบียนแก้ชงหรือพิธีสะเดาะเคราะห์ได้ที่นี่ (ตามประกาศของวัด) อยู่ปีกตะวันตก ทางซ้ายเมื่อหันหน้าเข้าวิหารหลัก' } },
    { id: 'qiantong', glyph: '籤', pos: [4.6, 10.7],
      name: { zh: '籤筒・籤詩櫃', en: 'Fortune sticks & poem cabinet', ja: 'おみくじ筒・籤詩棚', ko: '제비통·첨시함', vi: 'Ống xăm & tủ thẻ xăm', th: 'กระบอกเซียมซีและตู้ใบเซียมซี' },
      desc: { zh: '觀世音靈籤在三川殿求取；籤詩櫃上備有《觀世音靈籤註解》。關帝籤在關聖帝君殿。', en: 'Guanyin fortune sticks are drawn in the Front Hall; the cabinet holds the poem slips and an explanation book. Guan Gong sticks are in the Guan Gong Hall.', ja: '観世音霊籤は三川殿で引きます。籤詩棚に解説書があります。関帝籤は関聖帝君殿。', ko: '관세음 영첨은 삼천전에서 뽑아요. 첨시함에 해설집이 있어요. 관제첨은 관성제군전에 있어요.', vi: 'Xin xăm Quan Âm ở Tam Xuyên Điện; tủ thẻ có sẵn sách giải. Xăm Quan Đế ở điện Quan Thánh.', th: 'เสี่ยงเซียมซีเจ้าแม่กวนอิมที่วิหารซานชวน ตู้ใบเซียมซีมีหนังสืออธิบาย ส่วนเซียมซีกวนอูอยู่ที่วิหารกวนอู' } },
    { id: 'jieqian', glyph: '解', pos: [-4.6, 10.7], approx: true,
      name: { zh: '解籤處', en: 'Fortune reading desk', ja: '解籤所', ko: '해첨처', vi: 'Nơi giải xăm', th: 'จุดแปลเซียมซี' },
      desc: { zh: '取得籤詩後看不懂，可請解籤人員協助。服務時間 10:00–19:00。', en: 'If the poem is unclear, ask the interpreters. Open 10:00–19:00.', ja: '籤詩が分からない時は解籤係に相談できます。10:00–19:00。', ko: '첨시가 어렵다면 해첨 담당자에게 물어보세요. 10:00–19:00.', vi: 'Nếu chưa hiểu thẻ xăm, nhờ người giải xăm giúp. Giờ phục vụ 10:00–19:00.', th: 'ถ้าอ่านใบเซียมซีไม่เข้าใจ ขอให้เจ้าหน้าที่ช่วยแปลได้ เวลา 10:00–19:00' } },
    { id: 'censer', glyph: '爐', pos: [0, 21.5], hidden: true,
      name: { zh: '觀音爐', en: 'Guanyin incense burner', ja: '観音炉', ko: '관음로', vi: 'Lư hương Quan Âm', th: 'กระถางธูปกวนอิม' },
      desc: { zh: '中庭的香爐，爐腳有「憨番抬廟角」雕塑。香火袋、紅線在這裡過爐。', en: 'The courtyard burner, with the famous figures straining to lift its corners. Pass amulets and red threads over its smoke here.', ja: '中庭の香炉。「憨番抬廟角」の像が四隅を支えます。お守りや赤い糸はここで炉にかざします。', ko: '중정의 향로로, 모서리를 떠받친 인물 조각이 유명해요. 부적과 붉은 실을 여기서 연기에 쐬어요.', vi: 'Lư hương giữa sân, có tượng người khiêng góc nổi tiếng. Hơ bùa và chỉ đỏ qua khói tại đây.', th: 'กระถางธูปกลางลาน มีรูปปั้นคนแบกมุมอันโด่งดัง นำถุงเครื่องรางและด้ายแดงมาผ่านควันที่นี่' } },
    { id: 'offering', glyph: '供', pos: [21.2, 3.2],
      name: { zh: '供品販賣處', en: 'Offerings stall', ja: '供物売り場', ko: '공양물 판매처', vi: 'Quầy bán lễ vật', th: 'จุดขายของไหว้' },
      desc: { zh: '進龍門後右手邊，可購買供品，另設公益商品專區。', en: 'Just inside the Dragon Gate on the right: buy offerings here; there is also a charity goods corner.', ja: '龍門を入って右手。供物を購入でき、公益商品コーナーもあります。', ko: '용문 안 오른쪽. 공양물을 살 수 있고 공익 상품 코너도 있어요.', vi: 'Ngay bên phải sau khi vào Long Môn: mua lễ vật, có cả góc hàng từ thiện.', th: 'อยู่ทางขวาหลังเข้าประตูมังกร ซื้อของไหว้ได้ และมีมุมสินค้าการกุศล' } },
    { id: 'wash', glyph: '洗', pos: [12.3, -3.3],
      name: { zh: '洗果台', en: 'Fruit-washing table', ja: '洗果台', ko: '과일 세척대', vi: 'Bàn rửa trái cây', th: 'โต๊ะล้างผลไม้' },
      desc: { zh: '在龍門前，可清洗水果供品並拿取供盤。', en: 'In front of the Dragon Gate: wash fruit offerings and pick up an offering plate.', ja: '龍門の前。果物の供物を洗い、供え皿を受け取れます。', ko: '용문 앞. 과일 공양물을 씻고 공양 접시를 가져가요.', vi: 'Trước Long Môn: rửa trái cây lễ và lấy đĩa đặt lễ vật.', th: 'หน้าประตูมังกร ล้างผลไม้ไหว้และหยิบถาดวางของไหว้' } },
    { id: 'tourism', glyph: '符', pos: [-21.2, 3.2],
      name: { zh: '觀光部', en: 'Gift shop', ja: '観光部', ko: '관광부', vi: 'Quầy lưu niệm', th: 'ร้านของที่ระลึก' },
      desc: { zh: '在虎門前，販售香火袋（平安符）與紀念品；買好後可到觀音爐過爐。', en: 'By the Tiger Gate: incense pouches (amulets) and souvenirs. Afterwards, pass them over the Guanyin burner.', ja: '虎門の前。香火袋（お守り）や記念品を販売。購入後は観音炉にかざします。', ko: '호문 앞. 향화대(부적)와 기념품을 팔아요. 산 뒤엔 관음로에 쐬어요.', vi: 'Trước Hổ Môn: bán túi hương (bùa bình an) và quà lưu niệm; mua xong mang tới lư hương Quan Âm hơ qua khói.', th: 'หน้าประตูเสือ ขายถุงเครื่องรางและของที่ระลึก ซื้อแล้วนำไปผ่านควันที่กระถางกวนอิม' } },
    { id: 'pillars', glyph: '', pts: [[-3.4, -0.9], [3.4, -0.9]], small: true,
      name: { zh: '銅鑄蟠龍柱', en: 'Bronze dragon pillars', ja: '銅鋳蟠龍柱', ko: '동주 반룡주', vi: 'Cột rồng đồng', th: 'เสามังกรสำริด' },
      desc: { zh: '三川殿正門前的一對龍柱，1918 年鑄造，是臺灣獨一無二的銅鑄龍柱。', en: 'The pair in front of the Front Hall’s central door, cast in 1918 — Taiwan’s only bronze dragon pillars.', ja: '三川殿正門前の一対。1918年鋳造、台湾唯一の銅製龍柱です。', ko: '삼천전 정문 앞의 한 쌍. 1918년에 주조된 대만 유일의 청동 용기둥이에요.', vi: 'Đôi cột trước cửa chính Tam Xuyên Điện, đúc năm 1918 — cột rồng bằng đồng duy nhất ở Đài Loan.', th: 'เสาคู่หน้าประตูกลางวิหารซานชวน หล่อเมื่อปี 1918 เป็นเสามังกรสำริดแห่งเดียวในไต้หวัน' } }
  ];
})();

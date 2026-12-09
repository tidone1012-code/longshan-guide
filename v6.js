/* v6：商品改為龍山寺線上商城實際販售品項（名稱、價格依官網 2026/11；圖片置於 p/ 資料夾）。 */
(function () {
  const L = window.LS;
  const C = { H: '#2F6B5A', L: '#B5532F', S: '#2F4F95', P: '#B08D4A', C: '#9B2C22', G: '#D9893A' };
  const G = { H: '華', L: '緣', S: '文', P: '觀', C: '關', G: '龍' };
  const raw = [
    ['H01', 50, 'pouch', '華佗仙師香火袋', 'Hua Tuo incense pouch', '華佗仙師 香火袋', '화타선사 향화대', 'Túi hương hỏa Hoa Đà', 'ถุงเซียงหั่วฮัวโต๋'],
    ['H02', 160, 'pouch', 'Q版華陀仙師神明福袋', 'Hua Tuo lucky bag (chibi)', 'Q版 華陀仙師 福袋', 'Q버전 화타선사 복주머니', 'Túi phúc Hoa Đà (chibi)', 'ถุงมงคลฮัวโต๋ (การ์ตูน)'],
    ['H03', 80, 'card', '藥師如來佛御守', 'Medicine Buddha omamori', '薬師如来 御守', '약사여래 부적', 'Bùa Dược Sư Như Lai', 'เครื่องรางพระไภษัชยคุรุ'],
    ['H04', 350, 'charm', '鋁合金藥師佛掛飾', 'Medicine Buddha hanging charm', '薬師仏 アルミ掛け飾り', '약사불 알루미늄 장식', 'Móc treo Dược Sư (hợp kim nhôm)', 'ที่แขวนพระไภษัชยคุรุ'],
    ['L01', 150, 'pouch', '月老神君緣滿娃包', 'Yue Lao “perfect match” doll pouch', '月老 縁満人形ポーチ', '월하노인 인연 인형 파우치', 'Túi búp bê Nguyệt Lão viên duyên', 'ถุงตุ๊กตาเยวี่ยเหลา'],
    ['L02', 160, 'pouch', 'Q版月老神君神明福袋', 'Yue Lao lucky bag (chibi)', 'Q版 月老 福袋', 'Q버전 월하노인 복주머니', 'Túi phúc Nguyệt Lão (chibi)', 'ถุงมงคลเยวี่ยเหลา (การ์ตูน)'],
    ['L03', 50, 'pouch', '姻緣袋-粉紅', 'Love pouch (pink)', '縁結び袋（ピンク）', '인연 주머니(분홍)', 'Túi nhân duyên (hồng)', 'ถุงคู่ครอง (ชมพู)'],
    ['L04', 300, 'charm', '囍結良緣鋁合金吊飾', '“Double happiness” charm', '囍結良縁 アルミ吊り飾り', '쌍희 인연 알루미늄 장식', 'Móc treo Song Hỷ kết duyên', 'ที่ห้อยซังฮี้'],
    ['S01', 160, 'pouch', 'Q版文昌帝君神明福袋', 'Wenchang lucky bag (chibi)', 'Q版 文昌帝君 福袋', 'Q버전 문창제군 복주머니', 'Túi phúc Văn Xương (chibi)', 'ถุงมงคลเหวินชาง (การ์ตูน)'],
    ['S02', 50, 'pouch', '龍山文昌袋-金榜題名', 'Wenchang pouch “top of the list”', '文昌袋「金榜題名」', '문창 주머니 「금방제명」', 'Túi Văn Xương “Kim bảng đề danh”', 'ถุงเหวินชาง “สอบติดอันดับ”'],
    ['S03', 150, 'pen', '棕色文昌筆(鋁合金)', 'Wenchang pen, brown', '文昌ペン（茶）', '문창 펜(갈색)', 'Bút Văn Xương (nâu)', 'ปากกาเหวินชาง (น้ำตาล)'],
    ['S04', 70, 'charm', '狀元及第粽', '“Top scholar” zongzi charm', '状元及第ちまき守り', '장원급제 쭝쯔 부적', 'Bùa bánh ú Trạng nguyên', 'เครื่องรางบ๊ะจ่างจอหงวน'],
    ['P01', 160, 'pouch', 'Q版觀世音菩薩神明福袋', 'Guanyin lucky bag (chibi)', 'Q版 観世音菩薩 福袋', 'Q버전 관세음보살 복주머니', 'Túi phúc Quan Âm (chibi)', 'ถุงมงคลกวนอิม (การ์ตูน)'],
    ['P02', 50, 'pouch', '龍山香火袋（紅）', 'Longshan incense pouch (red)', '龍山 香火袋（赤）', '용산 향화대(빨강)', 'Túi hương hỏa Long Sơn (đỏ)', 'ถุงเซียงหั่วหลงซาน (แดง)'],
    ['P03', 60, 'card', '平安卡', 'Peace card', '平安カード', '평안 카드', 'Thẻ bình an', 'การ์ดแคล้วคลาด'],
    ['P04', 100, 'charm', '觀音吊飾', 'Guanyin hanging charm', '観音 吊り飾り', '관음 장식', 'Móc treo Quan Âm', 'ที่ห้อยกวนอิม'],
    ['C01', 160, 'pouch', 'Q版關聖帝君神明福袋', 'Guan Gong lucky bag (chibi)', 'Q版 関聖帝君 福袋', 'Q버전 관성제군 복주머니', 'Túi phúc Quan Thánh (chibi)', 'ถุงมงคลกวนอู (การ์ตูน)'],
    ['C02', 50, 'pouch', '關聖帝君香火袋', 'Guan Gong incense pouch', '関聖帝君 香火袋', '관성제군 향화대', 'Túi hương hỏa Quan Thánh', 'ถุงเซียงหั่วกวนอู'],
    ['G01', 280, 'cards', '艋舺龍山寺筊杯', 'Longshan moon blocks (jiaobei)', '龍山寺 ポエ（筊杯）', '용산사 자오베이', 'Bộ keo âm dương chùa Long Sơn', 'ไม้ปวยวัดหลงซาน'],
    ['G02', 160, 'card', '龍山寺杯墊卡片-龍', 'Coaster card – Dragon', 'コースターカード「龍」', '코스터 카드-용', 'Thẻ lót ly – Rồng', 'การ์ดที่รองแก้ว-มังกร'],
    ['G03', 200, 'card', '龍躍光明悠遊卡', 'Dragon EasyCard (transit card)', '龍躍光明 悠遊カード', '용약광명 이지카드', 'Thẻ EasyCard Rồng', 'บัตร EasyCard มังกร'],
    ['G04', 230, 'charm', '燈籠磁鐵充電版', 'Lantern magnet (rechargeable light)', '提灯マグネット（充電式）', '등롱 자석(충전식)', 'Nam châm đèn lồng (sạc)', 'แม่เหล็กโคม (ชาร์จได้)'],
    ['G05', 200, 'cards', '台北．艋舺龍山寺 中日文對照', 'Longshan guidebook (Chinese–Japanese)', '台北・艋舺龍山寺（中日対訳）', '타이베이 용산사 안내서(중·일)', 'Sách chùa Long Sơn (Trung–Nhật)', 'หนังสือวัดหลงซาน (จีน–ญี่ปุ่น)'],
    ['G06', 380, 'cards', '龍山寺×快樂襪-龍', 'Longshan × Happy Socks – Dragon', '龍山寺×ハッピーソックス「龍」', '용산사×해피삭스-용', 'Tất Longshan × Happy Socks – Rồng', 'ถุงเท้า Longshan × Happy Socks'],
    ['G07', 170, 'charm', '平安淨露水 30ml', 'Peace purifying water 30 ml', '平安浄露水 30ml', '평안 정로수 30ml', 'Nước tịnh lộ bình an 30 ml', 'น้ำมนต์แคล้วคลาด 30 มล.']
  ];
  const langs = ['zh', 'en', 'ja', 'ko', 'vi', 'th'];
  L.products = raw.map(r => ({ code: r[0], price: r[1], kind: r[2], color: C[r[0][0]], glyph: G[r[0][0]], img: 'p/' + r[0] + '.webp', gift: r[0][0] === 'G', name: Object.fromEntries(langs.map((l, i) => [l, r[3 + i]])) }));
  L.routes.health.items = ['H02', 'H01'];
  L.routes.love.items = ['L01', 'L02'];
  L.routes.study.items = ['S01', 'S02'];
  L.routes.all.items = ['P01', 'P02'];

  const K = {
    zh: { backHome: '回到首頁', noThanks: '不用了，回首頁', skipToShop: '直接看平安符', resume: '繼續參拜：{r}', homeShort: '首頁', shopSrc: '商品名稱、價格與圖片取自艋舺龍山寺線上商城；9 折為示範優惠。', fCareer: '事業' },
    en: { backHome: 'Back to start', noThanks: 'No thanks, back to start', skipToShop: 'Go straight to amulets', resume: 'Continue: {r}', homeShort: 'Home', shopSrc: 'Item names, prices and photos from the Longshan Temple online shop; the 10% offer is a demo.', fCareer: 'Career' },
    ja: { backHome: 'トップに戻る', noThanks: '買わずにトップへ', skipToShop: 'お守りを見る', resume: '続きから：{r}', homeShort: 'トップ', shopSrc: '商品名・価格・写真は艋舺龍山寺オンラインショップより。10%オフはデモです。', fCareer: '仕事' },
    ko: { backHome: '처음으로', noThanks: '괜찮아요, 처음으로', skipToShop: '바로 부적 보기', resume: '이어서: {r}', homeShort: '홈', shopSrc: '상품명·가격·사진은 용산사 온라인 상점 기준이며, 10% 할인은 데모입니다.', fCareer: '사업' },
    vi: { backHome: 'Về trang đầu', noThanks: 'Không mua, về trang đầu', skipToShop: 'Xem bùa luôn', resume: 'Tiếp tục: {r}', homeShort: 'Trang đầu', shopSrc: 'Tên, giá và ảnh sản phẩm lấy từ cửa hàng online của chùa Long Sơn; giảm 10% là ưu đãi mẫu.', fCareer: 'Sự nghiệp' },
    th: { backHome: 'กลับหน้าแรก', noThanks: 'ไม่ซื้อ กลับหน้าแรก', skipToShop: 'ไปดูเครื่องรางเลย', resume: 'ไปต่อ: {r}', homeShort: 'หน้าแรก', shopSrc: 'ชื่อ ราคา และรูปสินค้าจากร้านออนไลน์วัดหลงซาน ส่วนลด 10% เป็นตัวอย่าง', fCareer: 'การงาน' }
  };
  for (const l in K) Object.assign(L.t[l], K[l]);
})();

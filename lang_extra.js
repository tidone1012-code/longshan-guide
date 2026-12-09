/* 龍山寺參拜導覽 — 越南文（vi）、泰文（th）與檢視模式文字。載入於 data.js 之後。 */
(function () {
  const L = window.LS;
  L.langs = [
    { id: 'zh', label: '繁中', short: '繁中' }, { id: 'en', label: 'English', short: 'EN' }, { id: 'ja', label: '日本語', short: '日本語' },
    { id: 'ko', label: '한국어', short: '한국어' }, { id: 'vi', label: 'Tiếng Việt', short: 'Việt' }, { id: 'th', label: 'ภาษาไทย', short: 'ไทย' }
  ];
  Object.assign(L.routes.health, { glyph: '健' }); Object.assign(L.routes.love, { glyph: '緣' }); Object.assign(L.routes.study, { glyph: '學' }); Object.assign(L.routes.all, { glyph: '全' });
  const put = (obj, map) => { for (const k in map) obj[k] = Object.assign(obj[k] || {}, map[k]); };

  /* ---------- 檢視模式（六語共用的新增鍵） ---------- */
  const viewKeys = {
    zh: { viewMenu: '檢視模式', vAngle: '視角', vOverview: '全景', vTop: '俯視平面', vTilt: '斜視', vText: '文字', labelsOn: '顯示殿名', labelsOff: '隱藏文字', dragHint: '拖曳旋轉 · 雙指或滾輪縮放', homeKicker: '艋舺龍山寺 · 3D 導覽地圖' },
    en: { viewMenu: 'View', vAngle: 'Angle', vOverview: 'Overview', vTop: 'Top-down', vTilt: 'Tilted', vText: 'Labels', labelsOn: 'Show hall names', labelsOff: 'Hide all text', dragHint: 'Drag to rotate · pinch or scroll to zoom', homeKicker: 'Mengjia Longshan Temple · 3D map' },
    ja: { viewMenu: '表示モード', vAngle: '視点', vOverview: '全景', vTop: '真上から', vTilt: '斜めから', vText: '文字', labelsOn: '建物名を表示', labelsOff: '文字を隠す', dragHint: 'ドラッグで回転 · ピンチ／ホイールで拡大', homeKicker: '艋舺龍山寺 · 3Dマップ' },
    ko: { viewMenu: '보기 모드', vAngle: '시점', vOverview: '전경', vTop: '위에서 평면', vTilt: '비스듬히', vText: '글자', labelsOn: '건물 이름 표시', labelsOff: '글자 숨기기', dragHint: '드래그로 회전 · 핀치/휠로 확대', homeKicker: '멍자 용산사 · 3D 지도' }
  };
  for (const l in viewKeys) Object.assign(L.t[l], viewKeys[l]);

  /* ---------- 介面：越南文 ---------- */
  L.t.vi = Object.assign({
    scanOpen: 'Quét QR để mở',
    brand: 'Hướng dẫn chùa Long Sơn', brandSub: 'Chùa Long Sơn Manh Giáp · web tại chỗ',
    ph1: 'Đến chùa', ph2: 'Lễ bái', ph3: 'Xin xăm', ph4: 'Bùa bình an',
    openedBy: 'Mở từ bảng QR ở cổng Long Môn',
    homeTitle: 'Hiểu rõ, đi đúng, mang về',
    homeLead: 'Chọn một lộ trình cầu nguyện, theo bản đồ 3D lễ từng vị thần và đóng dấu. Lễ xong thì xin xăm ở Tam Xuyên Điện, đọc giải xăm online và mang bùa bình an về nhà.',
    chooseLang: 'Chọn ngôn ngữ', start: 'Bắt đầu lễ bái',
    j1: 'Chọn lộ trình', j2: 'Lễ theo thứ tự & đóng dấu', j3: 'Gieo keo & xin xăm', j4: 'Giải xăm · bùa',
    routesTitle: 'Chọn lộ trình cầu nguyện', routesLead: 'Mỗi lộ trình có một thẻ đóng dấu màu riêng.',
    stops: 'điểm', choose: 'Chọn',
    ovTitle: 'Tổng quan lộ trình', ovWho: 'Số vị thần', ovOffer: 'Lễ vật', ovStamps: 'Con dấu',
    people: '', sets: 'phần', stampsUnit: '',
    ovOrder: 'Thứ tự lễ bái', ovOffers: 'Lễ vật gợi ý', ovIncense: 'Chùa Long Sơn đang giảm hương, chỉ giữ lư hương Quan Âm. Chỉ cần chắp tay khấn, lòng thành là đủ.',
    cardTake: 'Nhận thẻ đóng dấu', cardTakeLead: 'Đến quầy cạnh cổng Long Môn nhận một thẻ đóng dấu màu {c}. Lễ xong mỗi vị thần thì đóng một con dấu ở bàn dấu.',
    gotCard: 'Tôi đã có thẻ — bắt đầu', changeRoute: 'Đổi lộ trình',
    nextStop: 'Điểm tiếp theo', mapHint: 'Bản đồ chỉ sáng điểm tiếp theo. Đến nơi thì quét QR cạnh bàn đóng dấu.',
    arrived: 'Tôi đã đến · quét QR bàn dấu', progress: 'Tiến độ',
    scanTitle: 'Quét QR bàn đóng dấu', scanLead: 'Hướng camera vào mã QR cạnh bàn dấu của {d}.',
    scanSim: 'Mô phỏng quét thành công', scanNote: 'Bản demo không mở camera; bản chính thức sẽ mở camera điện thoại.',
    who: 'Vị thần này là ai?', how: 'Lễ thế nào?', offer: 'Lễ vật', stampIt: 'Đóng dấu vào thẻ',
    stamped: 'Đã đóng dấu', moreStops: 'Vẫn còn điểm tiếp', backToMap: 'Về bản đồ · điểm tiếp theo',
    noMore: 'Đây là điểm cuối', finishRoute: 'Hoàn thành lộ trình',
    doneTitle: 'Hoàn thành lộ trình!', doneLead: 'Đã đủ {n} con dấu. Mở khóa điểm cuối: xin xăm ở Tam Xuyên Điện.',
    goFortune: 'Đi xin xăm', viewCard: 'Xem thẻ kỷ niệm',
    fTitle: 'Xin xăm', fLocked: 'Lễ xong lộ trình rồi mới xin xăm. Hãy hoàn thành lộ trình trước.', fBackRoute: 'Về lộ trình',
    f1: 'Đến ống xăm', f2: 'Gieo keo xin phép', f3: 'Rút một que', f4: 'Gieo keo xác nhận', f5: 'Xem thẻ xăm',
    f1Lead: 'Đến trước ống xăm ở Tam Xuyên Điện. Khấn thầm họ tên, ngày sinh, địa chỉ và điều muốn hỏi.', f1Btn: 'Tôi đang ở ống xăm',
    f2Lead: 'Trước tiên gieo keo xin phép: có được xin xăm về việc này không? Ra Thánh bôi mới được rút.', throwBtn: 'Gieo keo',
    f3Lead: 'Lắc ống xăm, lấy que rơi ra và nhớ số.', drawBtn: 'Lắc ống & rút', stickNo: 'Số xăm',
    f4Lead: 'Gieo keo lần nữa để xác nhận: “Có phải que này không?”',
    sheng: 'Thánh bôi', shengM: 'Một sấp một ngửa: đồng ý', xiao: 'Tiếu bôi', xiaoM: 'Hai mặt phẳng: thần cười, hỏi lại', yin: 'Âm bôi', yinM: 'Hai mặt cong: không đồng ý',
    again: 'Gieo lại', redraw: 'Bỏ que lại, rút que khác', takeIt: 'Lấy que này',
    poemTitle: 'Xăm số {n}', poemNote: 'Thẻ xăm mẫu — bản chính thức sẽ dùng nguyên văn xăm Quan Âm của chùa Long Sơn.',
    readBtn: 'Giải xăm online',
    rTitle: 'Giải xăm', rMeaning: 'Ý nghĩa', rTip: 'Lời khuyên', rLangs: 'Ngôn ngữ giải xăm',
    rCouponTitle: 'Đã mở ưu đãi bùa bình an', rCouponLead: 'Theo lộ trình {r}: giảm 10% các món gợi ý.', rCouponBtn: 'Xem món gợi ý',
    shopTitle: 'Bùa bình an & quà lưu niệm', shopLead: 'Chọn trước trên điện thoại, đến quầy chỉ cần đưa QR — không phải chen trước tủ kính.',
    rec: 'Gợi ý theo lộ trình', off: 'Giảm 10%', add: 'Thêm', added: 'Đã thêm', code: 'Mã',
    cart: 'Danh sách', empty: 'Chưa chọn món nào', total: 'Tổng', checkout: 'Trả thế nào?',
    payTitle: 'Trả thế nào?', payCard: 'Thanh toán online', payCardM: 'Quẹt thẻ, trả xong nhận hàng ở quầy',
    payCash: 'QR trả tiền mặt', payCashM: 'Tạo QR đơn hàng, đưa ở quầy rồi trả tiền mặt',
    payConfirm: 'Xác nhận thanh toán (demo)', payNote: 'Bản demo: không trừ tiền thật và không thu số thẻ.',
    orderTitle: 'Đơn hàng', orderPaid: 'Đã thanh toán · nhận hàng ở quầy', orderCash: 'Chưa thanh toán · đưa mã này ở quầy và trả tiền mặt',
    orderNo: 'Mã đơn', amount: 'Số tiền', counter: 'Quầy nằm cạnh lối ra Hổ Môn, đã đánh dấu trên bản đồ.',
    toCard: 'Nhận thẻ kỷ niệm',
    cardTitle: 'Thẻ kỷ niệm của tôi', cardLead: 'Các con dấu hôm nay thành một tấm thẻ mang về. Đưa QR ở quầy quà để đổi thẻ in thật.',
    cardRoute: 'Lộ trình', cardDate: 'Ngày viếng', cardFortune: 'Xăm', cardRedeem: 'QR đổi thẻ',
    notYet: 'Chưa xong',
    aboutTitle: 'Cấu trúc website', aboutLead: 'Trang web điện thoại mở bằng QR trong chùa. Bốn giai đoạn và bốn chức năng chính đi theo hành trình: lễ bái → xin xăm → quà lưu niệm.',
    core: 'Chức năng chính', c1: 'Bản đồ 3D tương tác', c1m: 'Lễ theo thứ tự lộ trình và đóng dấu', c2: 'Xin xăm & giải xăm online', c2m: 'Giải xăm đa ngôn ngữ, kèm ưu đãi bùa', c3: 'Gợi ý quà & cửa hàng', c3m: 'Chọn trước, mua nhanh bằng QR', c4: 'Thẻ kỷ niệm', c4m: 'Con dấu thật thành thẻ sưu tầm',
    demo: 'Chế độ trình diễn (mở mọi bước)', reset: 'Bắt đầu lại', siteMap: 'Cấu trúc website', restart: 'Bắt đầu lại',
    sample: 'Dữ liệu mẫu', mapLoading: 'Đang tải bản đồ 3D…', mapFail: 'Thiết bị này không hiển thị được bản đồ 3D. Hãy đi theo hướng dẫn chữ.',
    yes: 'Có', no: 'Không', step: 'Bước', of: '/', reset3d: 'Toàn cảnh',
    viewMenu: 'Chế độ xem', vAngle: 'Góc nhìn', vOverview: 'Toàn cảnh', vTop: 'Nhìn từ trên xuống', vTilt: 'Nhìn nghiêng', vText: 'Chữ', labelsOn: 'Hiện tên các tòa', labelsOff: 'Tắt chữ', dragHint: 'Kéo để xoay · chụm ngón hoặc cuộn để phóng to', homeKicker: 'Chùa Long Sơn Manh Giáp · bản đồ 3D'
  });

  /* ---------- 介面：泰文 ---------- */
  L.t.th = Object.assign({
    scanOpen: 'สแกน QR เพื่อเปิด',
    brand: 'คู่มือวัดหลงซาน', brandSub: 'วัดหลงซานเมิ่งเจี่ย · เว็บในสถานที่',
    ph1: 'มาถึงวัด', ph2: 'ไหว้พระ', ph3: 'เสี่ยงเซียมซี', ph4: 'เครื่องราง',
    openedBy: 'เปิดจากป้าย QR ที่ประตูมังกร',
    homeTitle: 'เข้าใจง่าย เดินไม่หลง นำกลับบ้านได้',
    homeLead: 'เลือกเส้นทางขอพร เดินตามแผนที่ 3 มิติไหว้ทีละองค์และสะสมตราประทับ ไหว้ครบแล้วเสี่ยงเซียมซีที่วิหารซานชวน อ่านคำทำนายออนไลน์ แล้วนำเครื่องรางกลับบ้าน',
    chooseLang: 'เลือกภาษา', start: 'เริ่มไหว้พระ',
    j1: 'เลือกเส้นทาง', j2: 'ไหว้ตามลำดับและประทับตรา', j3: 'โยนไม้ปวยและเซียมซี', j4: 'คำทำนายและเครื่องราง',
    routesTitle: 'เลือกเส้นทางขอพร', routesLead: 'แต่ละเส้นทางมีการ์ดสะสมตราประทับคนละสี',
    stops: 'จุด', choose: 'เลือก',
    ovTitle: 'ภาพรวมเส้นทาง', ovWho: 'เทพที่ไหว้', ovOffer: 'ของไหว้', ovStamps: 'ตราประทับ',
    people: 'องค์', sets: 'ชุด', stampsUnit: 'ดวง',
    ovOrder: 'ลำดับการไหว้', ovOffers: 'ของไหว้ที่แนะนำ', ovIncense: 'วัดหลงซานลดการจุดธูป เหลือเพียงกระถางธูปกวนอิม พนมมือไหว้ด้วยใจศรัทธาก็เพียงพอ',
    cardTake: 'รับการ์ดสะสมตรา', cardTakeLead: 'รับการ์ดสะสมตรา{c}ที่เคาน์เตอร์ข้างประตูมังกร ไหว้เสร็จแต่ละองค์ให้ประทับตราที่โต๊ะตราประทับ',
    gotCard: 'ได้การ์ดแล้ว เริ่มเลย', changeRoute: 'เปลี่ยนเส้นทาง',
    nextStop: 'จุดถัดไป', mapHint: 'แผนที่จะแสดงเฉพาะจุดถัดไป เมื่อถึงแล้วให้สแกน QR ข้างโต๊ะตราประทับ',
    arrived: 'ถึงแล้ว · สแกน QR โต๊ะตราประทับ', progress: 'ความคืบหน้า',
    scanTitle: 'สแกน QR โต๊ะตราประทับ', scanLead: 'ส่องกล้องไปที่ QR ข้างโต๊ะตราประทับของ{d}',
    scanSim: 'จำลองการสแกนสำเร็จ', scanNote: 'เวอร์ชันสาธิตไม่เปิดกล้อง เวอร์ชันจริงจะเปิดกล้องโทรศัพท์',
    who: 'ท่านคือใคร?', how: 'ไหว้อย่างไร?', offer: 'ของไหว้', stampIt: 'ประทับตราบนการ์ด',
    stamped: 'ประทับแล้ว', moreStops: 'ยังมีจุดถัดไป', backToMap: 'กลับแผนที่ · ไปจุดถัดไป',
    noMore: 'นี่คือจุดสุดท้าย', finishRoute: 'จบเส้นทาง',
    doneTitle: 'ครบเส้นทางแล้ว!', doneLead: 'สะสมครบ {n} ดวง ปลดล็อกจุดสุดท้าย: เสี่ยงเซียมซีที่วิหารซานชวน',
    goFortune: 'ไปเสี่ยงเซียมซี', viewCard: 'ดูการ์ดที่ระลึก',
    fTitle: 'เสี่ยงเซียมซี', fLocked: 'ต้องไหว้ครบเส้นทางก่อนจึงจะเสี่ยงเซียมซีได้', fBackRoute: 'กลับไปที่เส้นทาง',
    f1: 'ไปที่กระบอกเซียมซี', f2: 'โยนไม้ปวยขออนุญาต', f3: 'เขย่าเซียมซี', f4: 'โยนไม้ปวยยืนยัน', f5: 'อ่านใบเซียมซี',
    f1Lead: 'ไปที่กระบอกเซียมซีในวิหารซานชวน ตั้งจิตบอกชื่อ วันเกิด ที่อยู่ และเรื่องที่อยากถาม', f1Btn: 'อยู่ที่กระบอกเซียมซีแล้ว',
    f2Lead: 'ก่อนอื่นโยนไม้ปวยขออนุญาตว่าเสี่ยงเซียมซีเรื่องนี้ได้ไหม ต้องได้ปวยศักดิ์สิทธิ์จึงจะเขย่าได้', throwBtn: 'โยนไม้ปวย',
    f3Lead: 'เขย่ากระบอกจนมีไม้หล่นออกมาหนึ่งอัน แล้วจำหมายเลขไว้', drawBtn: 'เขย่าเซียมซี', stickNo: 'หมายเลข',
    f4Lead: 'โยนไม้ปวยอีกครั้งเพื่อยืนยันว่า “ใช่ไม้อันนี้ไหม”',
    sheng: 'ปวยศักดิ์สิทธิ์', shengM: 'คว่ำหนึ่งหงายหนึ่ง: ใช่', xiao: 'ปวยหัวเราะ', xiaoM: 'หงายทั้งคู่: เทพยิ้ม ถามใหม่', yin: 'ปวยปฏิเสธ', yinM: 'คว่ำทั้งคู่: ไม่ใช่',
    again: 'โยนอีกครั้ง', redraw: 'ใส่ไม้คืนแล้วเขย่าใหม่', takeIt: 'รับไม้อันนี้',
    poemTitle: 'เซียมซีที่ {n}', poemNote: 'ใบเซียมซีตัวอย่าง เวอร์ชันจริงจะใช้ต้นฉบับเซียมซีกวนอิมของวัดหลงซาน',
    readBtn: 'อ่านคำทำนายออนไลน์',
    rTitle: 'คำทำนาย', rMeaning: 'ความหมาย', rTip: 'คำแนะนำ', rLangs: 'ภาษาของคำทำนาย',
    rCouponTitle: 'ปลดล็อกส่วนลดเครื่องรางแล้ว', rCouponLead: 'สำหรับเส้นทาง{r}: สินค้าแนะนำลด 10%', rCouponBtn: 'ดูสินค้าแนะนำ',
    shopTitle: 'เครื่องรางและของที่ระลึก', shopLead: 'เลือกในโทรศัพท์ก่อน แล้วแสดง QR ที่เคาน์เตอร์ ไม่ต้องเบียดหน้าตู้',
    rec: 'แนะนำตามเส้นทาง', off: 'ลด 10%', add: 'เพิ่ม', added: 'เพิ่มแล้ว', code: 'รหัส',
    cart: 'รายการ', empty: 'ยังไม่ได้เลือกสินค้า', total: 'รวม', checkout: 'จ่ายอย่างไร?',
    payTitle: 'จ่ายอย่างไร?', payCard: 'จ่ายออนไลน์', payCardM: 'รูดบัตร แล้วรับของที่เคาน์เตอร์',
    payCash: 'QR จ่ายเงินสด', payCashM: 'สร้าง QR คำสั่งซื้อ แสดงที่เคาน์เตอร์แล้วจ่ายเงินสด',
    payConfirm: 'ยืนยันการชำระ (สาธิต)', payNote: 'เป็นการสาธิต ไม่มีการตัดเงินจริงและไม่เก็บเลขบัตร',
    orderTitle: 'คำสั่งซื้อ', orderPaid: 'ชำระแล้ว · รับของที่เคาน์เตอร์', orderCash: 'ยังไม่ชำระ · แสดงที่เคาน์เตอร์และจ่ายเงินสด',
    orderNo: 'เลขคำสั่งซื้อ', amount: 'ยอดเงิน', counter: 'เคาน์เตอร์อยู่ข้างทางออกประตูเสือ มีเครื่องหมายบนแผนที่',
    toCard: 'รับการ์ดที่ระลึก',
    cardTitle: 'การ์ดที่ระลึกของฉัน', cardLead: 'ตราประทับวันนี้กลายเป็นการ์ดที่นำกลับได้ แสดง QR ที่ร้านของที่ระลึกเพื่อแลกการ์ดจริง',
    cardRoute: 'เส้นทางขอพร', cardDate: 'วันที่ไหว้', cardFortune: 'เซียมซี', cardRedeem: 'QR แลกการ์ด',
    notYet: 'ยังไม่เสร็จ',
    aboutTitle: 'โครงสร้างเว็บไซต์', aboutLead: 'หน้าเว็บมือถือที่เปิดด้วย QR ในวัด สี่ขั้นตอนและสี่ฟังก์ชันหลักตามการเดินทาง: ไหว้พระ → เซียมซี → ของที่ระลึก',
    core: 'ฟังก์ชันหลัก', c1: 'แผนที่ 3 มิติแบบโต้ตอบ', c1m: 'ไหว้ตามลำดับเส้นทางและสะสมตรา', c2: 'เซียมซีและคำทำนายออนไลน์', c2m: 'คำทำนายหลายภาษา พร้อมส่วนลดเครื่องราง', c3: 'สินค้าแนะนำและร้านค้า', c3m: 'เลือกก่อน ซื้อเร็วด้วย QR', c4: 'การ์ดที่ระลึก', c4m: 'ตราประทับจริงกลายเป็นการ์ดสะสม',
    demo: 'โหมดสาธิต (ปลดล็อกทุกขั้นตอน)', reset: 'เริ่มใหม่', siteMap: 'โครงสร้างเว็บไซต์', restart: 'เริ่มใหม่',
    sample: 'ข้อมูลตัวอย่าง', mapLoading: 'กำลังโหลดแผนที่ 3 มิติ…', mapFail: 'อุปกรณ์นี้แสดงแผนที่ 3 มิติไม่ได้ โปรดเดินตามคำแนะนำ',
    yes: 'มี', no: 'ไม่มี', step: 'ขั้นที่', of: '/', reset3d: 'มุมมองรวม',
    viewMenu: 'โหมดการดู', vAngle: 'มุมมอง', vOverview: 'มุมมองรวม', vTop: 'มองจากด้านบน', vTilt: 'มุมเอียง', vText: 'ตัวอักษร', labelsOn: 'แสดงชื่ออาคาร', labelsOff: 'ซ่อนตัวอักษร', dragHint: 'ลากเพื่อหมุน · ถ่างนิ้วหรือเลื่อนเพื่อซูม', homeKicker: 'วัดหลงซานเมิ่งเจี่ย · แผนที่ 3 มิติ'
  });

  /* ---------- 神明 ---------- */
  const D = {
    guanyin: {
      name: { vi: 'Quán Thế Âm Bồ Tát', th: 'พระโพธิสัตว์กวนอิม' },
      hall: { vi: 'Chính điện (Viên Thông Bảo Điện) · trước lư hương Quan Âm', th: 'วิหารหลัก (หยวนทงเป่าเตี้ยน) · หน้ากระถางธูปกวนอิม' },
      role: { vi: 'Vị thần chính của chùa, Bồ Tát đại từ đại bi lắng nghe mọi lời cầu. Mọi điều ước ở đây đều bắt đầu từ Ngài.', th: 'เทพประธานของวัด พระโพธิสัตว์แห่งความเมตตาผู้รับฟังทุกคำอธิษฐาน ทุกคำขอเริ่มต้นที่นี่' },
      how: { vi: ['Đứng trước lư hương Quan Âm, quay mặt về chính điện', 'Chắp tay, khấn thầm họ tên, ngày sinh và địa chỉ', 'Nói điều mong ước rồi vái ba vái'], th: ['ยืนหน้ากระถางธูปกวนอิม หันหน้าเข้าวิหารหลัก', 'พนมมือ บอกชื่อ วันเกิด และที่อยู่ในใจ', 'อธิษฐานแล้วโค้งคำนับสามครั้ง'] },
      offer: { vi: 'Hoa tươi, trái cây (đồ chay)', th: 'ดอกไม้สด ผลไม้ (ของเจ)' }
    },
    tiangong: {
      name: { vi: 'Thiên Công (Ngọc Hoàng Thượng Đế)', th: 'ทีกง (เง็กเซียนฮ่องเต้)' },
      hall: { vi: 'Quay người · hướng ra ngoài chùa (phía tiền điện)', th: 'หันหลังกลับ · หันออกนอกวัด (ทางวิหารหน้า)' },
      role: { vi: 'Vị thần tối cao của Đạo giáo, cai quản thiên giới. Bạn hướng lên trời để thưa với trời đất mình là ai và đến vì việc gì.', th: 'เทพสูงสุดของลัทธิเต๋าผู้ปกครองสวรรค์ หันหน้าสู่ท้องฟ้าเพื่อบอกฟ้าดินว่าเราเป็นใครและมาด้วยเรื่องอะไร' },
      how: { vi: ['Tại chỗ cũ, quay người nhìn ra bầu trời ngoài chùa', 'Chắp tay, thưa họ tên và mục đích đến', 'Vái ba vái'], th: ['ที่จุดเดิม หันหลังมองท้องฟ้านอกวัด', 'พนมมือ บอกชื่อและจุดประสงค์', 'โค้งคำนับสามครั้ง'] },
      offer: { vi: 'Không cần lễ vật riêng', th: 'ไม่ต้องเตรียมของไหว้เพิ่ม' }
    },
    mazu: {
      name: { vi: 'Thiên Thượng Thánh Mẫu (Mazu)', th: 'เจ้าแม่มาจู่' },
      hall: { vi: 'Hậu điện, chính giữa · điện Thiên Thượng Thánh Mẫu', th: 'วิหารหลัง ตรงกลาง · วิหารเจ้าแม่มาจู่' },
      role: { vi: 'Nữ thần biển. Người di dân vượt biển sang Đài Loan cầu Bà phù hộ bình an; nay Bà che chở người đi xa và gia đình.', th: 'เทพธิดาแห่งท้องทะเล ผู้อพยพที่ข้ามทะเลมาไต้หวันขอพรให้ปลอดภัย ปัจจุบันคุ้มครองการเดินทางและครอบครัว' },
      how: { vi: ['Đi vòng ra sau chính điện, hướng về giữa hậu điện', 'Chắp tay, khấn họ tên và điều ước', 'Vái ba vái'], th: ['เดินอ้อมไปหลังวิหารหลัก หันหน้าเข้ากลางวิหารหลัง', 'พนมมือ บอกชื่อและคำขอ', 'โค้งคำนับสามครั้ง'] },
      offer: { vi: 'Hoa tươi, trái cây, bánh quy', th: 'ดอกไม้สด ผลไม้ ขนม' }
    },
    wenchang: {
      name: { vi: 'Văn Xương Đế Quân', th: 'เทพเหวินชาง (บุ๋นเชียงเต้กุน)' },
      hall: { vi: 'Hậu điện, phía đông · điện Văn Xương', th: 'วิหารหลัง ฝั่งตะวันออก · วิหารเหวินชาง' },
      role: { vi: 'Vị thần coi việc học hành, thi cử. Học sinh thường mang bản sao phiếu báo thi đến cầu đầu óc sáng suốt.', th: 'เทพแห่งการศึกษาและการสอบ นักเรียนมักนำสำเนาบัตรสอบมาขอพรให้สมองแจ่มใส' },
      how: { vi: ['Hướng về điện Văn Xương', 'Khấn họ tên, tên kỳ thi và ngày thi', 'Có thể đặt bản sao phiếu báo thi lên bàn thờ, vái ba vái'], th: ['หันหน้าเข้าวิหารเหวินชาง', 'บอกชื่อ ชื่อการสอบ และวันสอบ', 'วางสำเนาบัตรสอบบนโต๊ะบูชาได้ แล้วโค้งคำนับสามครั้ง'] },
      offer: { vi: 'Hành (thông minh), cần tây (chăm chỉ), củ cải (may mắn), bánh bao & bánh ú (đỗ đạt)', th: 'ต้นหอม (ฉลาด) ขึ้นฉ่าย (ขยัน) หัวไชเท้า (โชคดี) ซาลาเปาและบ๊ะจ่าง (สอบผ่าน)' }
    },
    huatuo: {
      name: { vi: 'Hoa Đà Tiên Sư', th: 'หมอเทวดาฮัวโต๋' },
      hall: { vi: 'Dãy phía đông · sảnh Hoa Đà', th: 'ปีกตะวันออก · ศาลาฮัวโต๋' },
      role: { vi: 'Danh y thời Đông Hán, được thờ như thần y. Cầu sức khỏe, mau khỏi bệnh hoặc người thân phẫu thuật bình an.', th: 'แพทย์ชื่อดังสมัยฮั่นตะวันออก บูชาเป็นเทพแห่งการแพทย์ ขอพรให้สุขภาพดี หายป่วย หรือคนในครอบครัวผ่าตัดปลอดภัย' },
      how: { vi: ['Hướng về sảnh Hoa Đà', 'Khấn họ tên và người, tình trạng sức khỏe muốn cầu', 'Vái ba vái'], th: ['หันหน้าเข้าศาลาฮัวโต๋', 'บอกชื่อและคนที่อยากขอพรให้สุขภาพดี', 'โค้งคำนับสามครั้ง'] },
      offer: { vi: 'Hoa tươi, trái cây', th: 'ดอกไม้สด ผลไม้' }
    },
    guansheng: {
      name: { vi: 'Quan Thánh Đế Quân', th: 'เทพกวนอู' },
      hall: { vi: 'Hậu điện, phía tây · điện Quan Thánh', th: 'วิหารหลัง ฝั่งตะวันตก · วิหารกวนอู' },
      role: { vi: 'Danh tướng Quan Vũ thời Tam Quốc, biểu tượng của trung nghĩa. Che chở sự nghiệp, buôn bán và các mối quan hệ ngay thẳng.', th: 'กวนอู ขุนพลสมัยสามก๊ก สัญลักษณ์แห่งความซื่อสัตย์ คุ้มครองการงาน การค้า และความสัมพันธ์ที่ซื่อตรง' },
      how: { vi: ['Hướng về điện Quan Thánh', 'Khấn họ tên và điều ước', 'Vái ba vái'], th: ['หันหน้าเข้าวิหารกวนอู', 'บอกชื่อและคำขอ', 'โค้งคำนับสามครั้ง'] },
      offer: { vi: 'Hoa tươi, trái cây', th: 'ดอกไม้สด ผลไม้' }
    },
    yuelao: {
      name: { vi: 'Nguyệt Hạ Lão Nhân (Ông Tơ)', th: 'เทพเยวี่ยเหลา (เทพแห่งความรัก)' },
      hall: { vi: 'Dãy phía tây · sảnh Nguyệt Lão', th: 'ปีกตะวันตก · ศาลาเยวี่ยเหลา' },
      role: { vi: 'Vị thần se duyên, dùng sợi chỉ đỏ buộc những người có duyên với nhau — một trong những Nguyệt Lão được viếng nhiều nhất Đài Loan.', th: 'เทพผู้ผูกด้ายแดงให้คู่ที่มีบุพเพ เป็นเยวี่ยเหลาที่มีคนมาไหว้มากที่สุดแห่งหนึ่งในไต้หวัน' },
      how: { vi: ['Lễ các điểm trước rồi mới đến sảnh Nguyệt Lão', 'Tự giới thiệu: họ tên, ngày sinh, địa chỉ và người mình mong gặp', 'Gieo keo được ba Thánh bôi liên tiếp thì nhận chỉ đỏ bên cạnh', 'Hơ chỉ đỏ trên lư hương Quan Âm, xoay ba vòng theo chiều kim đồng hồ rồi mang theo người'], th: ['ไหว้จุดก่อนหน้าให้ครบก่อนมาที่ศาลาเยวี่ยเหลา', 'แนะนำตัว: ชื่อ วันเกิด ที่อยู่ และลักษณะคนที่หวัง', 'โยนไม้ปวยได้ปวยศักดิ์สิทธิ์สามครั้งติดจึงรับด้ายแดงได้', 'นำด้ายแดงวนเหนือกระถางธูปกวนอิมตามเข็มนาฬิกาสามรอบ แล้วพกติดตัว'] },
      offer: { vi: 'Kẹo cưới, đồ ngọt', th: 'ลูกอม ขนมหวาน' }
    }
  };
  for (const id in D) for (const f in D[id]) Object.assign(L.deities[id][f], D[id][f]);

  /* ---------- 地點、殿名 ---------- */
  put(L.places, {
    gate: { name: Object.assign(L.places.gate.name, { vi: 'Bảng QR cổng Long Môn', th: 'ป้าย QR ประตูมังกร' }) },
    qiantong: { name: Object.assign(L.places.qiantong.name, { vi: 'Ống xăm · Tam Xuyên Điện', th: 'กระบอกเซียมซี · วิหารซานชวน' }) },
    jieqian: { name: Object.assign(L.places.jieqian.name, { vi: 'Quầy giải xăm', th: 'ช่องแปลเซียมซี' }) },
    shop: { name: Object.assign(L.places.shop.name, { vi: 'Quầy bùa bình an', th: 'เคาน์เตอร์เครื่องราง' }) },
    tiger: { name: Object.assign(L.places.tiger.name, { vi: 'Lối ra Hổ Môn', th: 'ทางออกประตูเสือ' }) }
  });
  const H = [['Tam Xuyên Điện', 'วิหารซานชวน'], ['Long Môn · vào', 'ประตูมังกร · ทางเข้า'], ['Hổ Môn · ra', 'ประตูเสือ · ทางออก'], ['Chính điện', 'วิหารหลัก'], ['Hậu điện', 'วิหารหลัง'], ['Lầu chuông', 'หอระฆัง'], ['Lầu trống', 'หอกลอง'], ['Thác Tịnh Tâm', 'น้ำตกจิงซิน'], ['Sơn môn', 'ซุ้มประตูใหญ่']];
  L.halls.forEach((h, i) => { h.name.vi = H[i][0]; h.name.th = H[i][1]; });

  /* ---------- 路線 ---------- */
  const RT = {
    health: { name: ['Sức khỏe', 'สุขภาพ'], colorName: ['xanh lá', 'สีเขียว'], desc: ['Cầu sức khỏe, mau bình phục cho bản thân hoặc gia đình', 'ขอให้ตนเองและครอบครัวสุขภาพแข็งแรง หายป่วยไว'],
      offers: [['1 phần hoa tươi & trái cây (dùng chung cho Quan Âm và Mazu)'], ['ดอกไม้และผลไม้ 1 ชุด (ใช้ร่วมกันสำหรับกวนอิมและมาจู่)']] },
    love: { name: ['Tình duyên', 'ความรัก'], colorName: ['đỏ', 'สีแดง'], desc: ['Cầu nhân duyên tốt, tình cảm suôn sẻ — điểm cuối là Nguyệt Lão', 'ขอคู่ครองที่ดีและความรักราบรื่น — ปลายทางคือเยวี่ยเหลา'],
      offers: [['1 phần hoa tươi & trái cây', '1 phần kẹo hoặc đồ ngọt (dâng Nguyệt Lão)'], ['ดอกไม้และผลไม้ 1 ชุด', 'ลูกอมหรือขนมหวาน 1 ชุด (ถวายเยวี่ยเหลา)']] },
    study: { name: ['Học hành', 'การเรียน'], colorName: ['vàng', 'สีเหลือง'], desc: ['Thi cử, nhập học, học ngoại ngữ — điểm cuối là Văn Xương', 'สอบ เข้าเรียนต่อ เรียนภาษา — ปลายทางคือเทพเหวินชาง'],
      offers: [['1 phần hoa tươi & trái cây', '1 phần lễ Văn Xương (hành, cần tây, củ cải, bánh bao & bánh ú)'], ['ดอกไม้และผลไม้ 1 ชุด', 'ของไหว้เหวินชาง 1 ชุด (ต้นหอม ขึ้นฉ่าย หัวไชเท้า ซาลาเปาและบ๊ะจ่าง)']] },
    all: { name: ['Toàn diện', 'ครบทุกด้าน'], colorName: ['đỏ son', 'สีชาด'], desc: ['Đi đủ bảy điểm, gặp các vị thần quan trọng nhất của chùa', 'ครบเจ็ดจุด รู้จักเทพสำคัญที่สุดของวัด'],
      offers: [['1 phần hoa tươi & trái cây (dùng chung mọi điểm)'], ['ดอกไม้และผลไม้ 1 ชุด (ใช้ร่วมกันทุกจุด)']] }
  };
  for (const id in RT) { const r = L.routes[id], x = RT[id]; ['name', 'colorName', 'desc'].forEach(f => { r[f].vi = x[f][0]; r[f].th = x[f][1]; }); r.offers.vi = x.offers[0]; r.offers.th = x.offers[1]; }

  /* ---------- 商品 ---------- */
  const P = { A01: ['Bùa bình an Quan Âm', 'เครื่องรางกวนอิม'], A02: ['Bùa sức khỏe', 'เครื่องรางสุขภาพ'], A03: ['Túi chỉ đỏ Nguyệt Lão', 'ถุงด้ายแดงเยวี่ยเหลา'], A04: ['Bùa học hành Văn Xương', 'เครื่องรางการเรียนเหวินชาง'],
    B01: ['Bộ thẻ kỷ niệm chùa Long Sơn', 'ชุดการ์ดที่ระลึกวัดหลงซาน'], B02: ['Móc treo cầu phúc', 'พวงห้อยขอพร'], B03: ['Bút Văn Xương', 'ปากกาเหวินชาง'], B04: ['Vòng tay bình an', 'สร้อยข้อมือแคล้วคลาด'] };
  L.products.forEach(p => { p.name.vi = P[p.code][0]; p.name.th = P[p.code][1]; });

  /* ---------- 示範籤詩 ---------- */
  const Q = [
    [['Thượng thượng', 'ดีเลิศ'], ['Thời cơ đã chín, việc bạn cố gắng sẽ có kết quả tốt. Giữ lòng thành và thuận theo dòng chảy.', 'ถึงเวลาแล้ว สิ่งที่พยายามจะออกดอกออกผล รักษาความจริงใจและไปตามจังหวะ'], ['Việc muốn làm thì có thể bắt đầu.', 'เรื่องที่อยากทำ เริ่มได้เลย']],
    [['Thượng', 'ดี'], ['Đường tuy vòng vèo nhưng rẽ qua sẽ gặp quý nhân. Kiên nhẫn một chút, câu trả lời ở phía sau.', 'ทางอาจคดเคี้ยว แต่จะพบผู้อุปถัมภ์ตรงหัวโค้ง อดทนอีกนิด คำตอบอยู่ข้างหน้า'], ['Hãy hỏi và lắng nghe người bên cạnh.', 'ถามและฟังคนรอบตัวให้มาก']],
    [['Trung', 'ปานกลาง'], ['Mọi việc còn đang thành hình, đừng vội quyết. Chia áp lực thành từng bước nhỏ.', 'เรื่องยังก่อตัวอยู่ อย่ารีบตัดสินใจ แบ่งความกดดันเป็นขั้นเล็ก ๆ'], ['Lập kế hoạch trước, một tuần sau xem lại.', 'วางแผนก่อน แล้วทบทวนอีกครั้งในหนึ่งสัปดาห์']],
    [['Trung bình', 'มั่นคง'], ['Không cần tìm đâu xa, những gì đang có đã rất quý. Vun đắp đều đặn sẽ có thu hoạch.', 'ไม่ต้องไขว่คว้าไกล สิ่งที่มีอยู่มีค่ามากแล้ว ดูแลอย่างสม่ำเสมอจะได้ผล'], ['Trân trọng người và cơ hội trước mắt.', 'ให้คุณค่ากับคนและโอกาสตรงหน้า']],
    [['Hạ', 'ระวัง'], ['Bây giờ chưa phải lúc lên đường. Nghỉ ngơi, chuẩn bị; đến lúc thì đường sẽ mở.', 'ตอนนี้ยังไม่ใช่เวลาออกเดินทาง พักและเตรียมตัว เมื่อถึงเวลาทางจะเปิดเอง'], ['Tạm hoãn quyết định lớn, chăm sóc bản thân.', 'ชะลอการตัดสินใจใหญ่ และดูแลสุขภาพ']],
    [['Thượng', 'ดี'], ['Bạn có duyên với nơi này. Mang tâm nguyện hôm nay về nhà, điều tốt sẽ theo bạn.', 'คุณมีวาสนากับที่นี่ นำความตั้งใจวันนี้กลับบ้าน สิ่งดีจะตามมา'], ['Viết điều ước hôm nay ra giấy và giữ lại.', 'เขียนคำอธิษฐานวันนี้เก็บไว้']]
  ];
  L.poems.forEach((p, i) => { const q = Q[i]; p.level.vi = q[0][0]; p.level.th = q[0][1]; p.mean.vi = q[1][0]; p.mean.th = q[1][1]; p.tip.vi = q[2][0]; p.tip.th = q[2][1]; });
})();

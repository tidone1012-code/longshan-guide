/* v5：新視覺色系（黃土金、朱橙、青綠、群青）、殿宇介紹（點地圖建築）、新介面文字。載入於 v4.js 之後。 */
(function () {
  const L = window.LS;

  /* ---------- 路線色：健康＝青綠、愛情＝朱橙、學業＝群青（逢考必過）、整體＝黃土金 ---------- */
  Object.assign(L.routes.health, { color: '#2F6B5A', ink: '#FFF8EC', en: 'HEALTH' });
  Object.assign(L.routes.love, { color: '#B5532F', ink: '#FFF8EC', en: 'LOVE' });
  Object.assign(L.routes.study, { color: '#2F4F95', ink: '#FFF8EC', en: 'STUDY' });
  Object.assign(L.routes.all, { color: '#B08D4A', ink: '#2B1D10', en: 'COMPLETE' });
  L.routes.study.colorName = { zh: '藍色', en: 'blue', ja: '青', ko: '파란색', vi: 'xanh lam', th: 'สีน้ำเงิน' };
  L.routes.all.colorName = { zh: '金色', en: 'gold', ja: '金色', ko: '금색', vi: 'vàng kim', th: 'สีทอง' };
  L.routes.health.colorName = { zh: '青綠色', en: 'green', ja: '緑', ko: '초록색', vi: 'xanh lục', th: 'สีเขียว' };
  L.routes.love.colorName = { zh: '朱紅色', en: 'vermilion', ja: '朱色', ko: '주홍색', vi: 'đỏ son', th: 'สีชาด' };
  const pc = { A01: '#B08D4A', A02: '#2F6B5A', A03: '#B5532F', A04: '#2F4F95', A05: '#9B2C22', A06: '#2F6B5A', B01: '#9B2C22', B02: '#B5532F', B03: '#2F4F95', B04: '#2F6B5A', B05: '#D9893A', B06: '#B08D4A' };
  L.products.forEach(p => { if (pc[p.code]) p.color = pc[p.code]; });

  /* ---------- 殿宇介紹（點選地圖上的建築名稱） ---------- */
  const HD = [
    ['龍山寺的正門前殿。龍門、虎門分列兩側，殿前有銅鑄蟠龍柱，籤筒也在這裡。', 'The front hall and main entrance, flanked by the Dragon and Tiger Gates. Its bronze dragon pillars stand out front, and the fortune sticks are here.', '龍山寺の正面にある前殿。左右に龍門・虎門があり、銅の蟠龍柱が立ちます。おみくじ筒もここ。', '용산사의 정문인 전전. 양옆에 용문·호문이 있고 앞에는 구리 반룡주가 서 있으며 제비통도 여기 있습니다.', 'Tiền điện, cổng chính của chùa; hai bên là Long Môn và Hổ Môn, phía trước có cột rồng đúc đồng. Ống xăm cũng ở đây.', 'วิหารหน้าและทางเข้าหลัก ขนาบด้วยประตูมังกรและประตูเสือ มีเสามังกรสำริดด้านหน้า และกระบอกเซียมซีอยู่ที่นี่'],
    ['右側入口。參拜「右進左出」，請由龍門進入，進門勿踩門檻。', 'The entrance on the right. Worship goes “in on the right, out on the left” — enter here and don’t step on the threshold.', '右側の入口。「右から入り左から出る」のが作法。敷居を踏まないように。', '오른쪽 입구. 참배는 「오른쪽으로 들어가 왼쪽으로 나옴」 — 여기로 들어가며 문턱을 밟지 마세요.', 'Lối vào bên phải. Lễ chùa “vào phải ra trái” — đi vào từ đây, đừng giẫm lên bậc cửa.', 'ทางเข้าด้านขวา ไหว้ตามหลัก “เข้าขวาออกซ้าย” เข้าทางนี้และอย่าเหยียบธรณีประตู'],
    ['左側出口。參拜完畢由此離開，平安符與香火袋櫃台就在附近。', 'The exit on the left. Leave here when you’re done; the amulet and incense-pouch counter is close by.', '左側の出口。参拝後はここから。お守り・香火袋のカウンターが近くにあります。', '왼쪽 출구. 참배를 마치면 이리로 나가며, 부적·향화대 카운터가 근처에 있습니다.', 'Lối ra bên trái. Lễ xong ra từ đây; quầy bùa và túi hương hỏa ở ngay gần.', 'ทางออกด้านซ้าย ไหว้เสร็จออกทางนี้ เคาน์เตอร์เครื่องรางและถุงเซียงหั่วอยู่ใกล้ ๆ'],
    ['正殿，供奉主神觀世音菩薩，兩旁為文殊、普賢菩薩。重簷歇山屋頂，殿前石雕蟠龍柱。', 'The Main Hall of Guanyin, the principal deity, with Manjushri and Samantabhadra beside her. Double-eaved roof and carved stone dragon pillars.', '本殿。主神の観世音菩薩、両脇に文殊・普賢菩薩。二重の入母屋屋根と石彫りの龍柱。', '본전. 주신 관세음보살과 양옆의 문수·보현보살을 모십니다. 겹처마 팔작지붕과 돌조각 용기둥.', 'Chính điện thờ Quan Thế Âm, hai bên là Văn Thù và Phổ Hiền. Mái hai tầng, cột rồng đá chạm.', 'วิหารหลักประดิษฐานพระโพธิสัตว์กวนอิม ขนาบด้วยเหวินซูและผู่เสียน หลังคาสองชั้นและเสามังกรหินแกะสลัก'],
    ['後殿供奉道教神明：中央天上聖母，東側文昌帝君，西側關聖帝君，依序由右至左參拜。', 'The Rear Hall of Taoist deities: Mazu in the centre, Wenchang to the east, Guan Gong to the west — worship right to left.', '後殿は道教の神々。中央に天上聖母、東に文昌帝君、西に関聖帝君。右から左へ順に参拝。', '후전은 도교의 신들: 가운데 천상성모, 동쪽 문창제군, 서쪽 관성제군. 오른쪽에서 왼쪽으로 참배.', 'Hậu điện thờ các thần Đạo giáo: giữa là Thiên Thượng Thánh Mẫu, đông là Văn Xương, tây là Quan Thánh — lễ từ phải sang trái.', 'วิหารหลังของเทพลัทธิเต๋า: ตรงกลางเจ้าแม่มาจู่ ตะวันออกเหวินชาง ตะวันตกกวนอู ไหว้จากขวาไปซ้าย'],
    ['東側鐘樓，與鼓樓相對，「晨鐘暮鼓」。屋頂為少見的轎頂造型。', 'The east bell tower, paired with the drum tower — “bells at dawn, drums at dusk”. Note its rare sedan-chair roof.', '東の鐘楼。鼓楼と対になり「朝の鐘、夕の太鼓」。珍しい輿（こし）形の屋根。', '동쪽 종루. 고루와 짝을 이루며 「아침 종, 저녁 북」. 보기 드문 가마 모양 지붕.', 'Lầu chuông phía đông, đối xứng với lầu trống — “chuông sớm trống chiều”. Mái hình kiệu hiếm thấy.', 'หอระฆังฝั่งตะวันออก คู่กับหอกลอง “ระฆังยามเช้า กลองยามเย็น” หลังคารูปเกี้ยวที่หาดูยาก'],
    ['西側鼓樓，與鐘樓相對，同為轎頂造型。', 'The west drum tower, the bell tower’s twin, with the same sedan-chair roof.', '西の鼓楼。鐘楼と対で、同じ輿形の屋根。', '서쪽 고루. 종루와 짝이며 같은 가마 모양 지붕.', 'Lầu trống phía tây, cặp với lầu chuông, cũng mái hình kiệu.', 'หอกลองฝั่งตะวันตก คู่กับหอระฆัง หลังคารูปเกี้ยวเช่นกัน'],
    ['前埕東側的淨心瀑布與水池（1996 年建），池中有錦鯉，是入寺前沉澱心情的地方。', 'The Purifying Waterfall and koi pond on the east forecourt (built 1996) — a place to calm the mind before entering.', '前庭東側の浄心の滝と池（1996年）。錦鯉が泳ぎ、参拝前に心を静める場所。', '앞마당 동쪽의 정심폭포와 연못(1996년). 비단잉어가 있으며 들어가기 전 마음을 가라앉히는 곳.', 'Thác Tịnh Tâm và hồ cá chép ở sân trước phía đông (xây 1996) — nơi lắng lòng trước khi vào chùa.', 'น้ำตกจิงซินและบ่อปลาคาร์ปที่ลานหน้าฝั่งตะวันออก (สร้างปี 1996) ที่สงบใจก่อนเข้าวัด'],
    ['寺前牌樓式山門，三間四柱、二重簷，是進入龍山寺的第一道門。', 'The gateway arch in front — three bays, four pillars, double eaves — the first gate into Longshan.', '寺の前の牌楼式山門。三間四柱・二重の軒で、龍山寺への最初の門。', '절 앞의 패루식 산문. 세 칸 네 기둥 겹처마로, 용산사로 들어가는 첫 문.', 'Sơn môn kiểu cổng chào trước chùa — ba gian bốn cột, mái hai tầng — cổng đầu tiên vào chùa.', 'ซุ้มประตูหน้าวัด สามช่องสี่เสา หลังคาสองชั้น ประตูแรกสู่วัดหลงซาน']
  ];
  const langs = ['zh', 'en', 'ja', 'ko', 'vi', 'th'];
  L.halls.forEach((h, i) => { h.desc = {}; langs.forEach((l, j) => { h.desc[l] = HD[i][j]; }); });

  /* ---------- 介面文字 ---------- */
  const K = {
    zh: { vDist: '距離', dNear: '近景', dMid: '標準', dFar: '遠景', estTime: '約 {n} 分鐘', previewRoute: '預覽路線', stopPreview: '停止預覽', vLight: '光線', day: '白天', night: '夜晚・點燈', tapHint: '點選建築名稱看介紹', close: '關閉', inRoute: '路線第 {n} 站', chooseSeal: '選', swipeHint: '左右滑動選擇', stopsUnit: '站', routeLabel: '祈願路線', north: '北', sectionHow: '怎麼拜', amuletSel: '精選' },
    en: { vDist: 'Distance', dNear: 'Close', dMid: 'Standard', dFar: 'Far', estTime: 'about {n} min', previewRoute: 'Preview route', stopPreview: 'Stop preview', vLight: 'Light', day: 'Day', night: 'Night · lanterns', tapHint: 'Tap a building name to learn about it', close: 'Close', inRoute: 'Stop {n} on your route', chooseSeal: 'Go', swipeHint: 'Swipe to choose', stopsUnit: 'stops', routeLabel: 'Wish route', north: 'N', sectionHow: 'How to pray', amuletSel: 'Picks' },
    ja: { vDist: '距離', dNear: '近景', dMid: '標準', dFar: '遠景', estTime: '約 {n} 分', previewRoute: 'ルートをプレビュー', stopPreview: 'プレビュー停止', vLight: '光', day: '昼', night: '夜・灯り', tapHint: '建物名をタップして紹介を見る', close: '閉じる', inRoute: 'ルートの第 {n} 地点', chooseSeal: '選', swipeHint: '左右にスワイプして選ぶ', stopsUnit: 'か所', routeLabel: '願いのルート', north: '北', sectionHow: '参拝のしかた', amuletSel: '厳選' },
    ko: { vDist: '거리', dNear: '가까이', dMid: '표준', dFar: '멀리', estTime: '약 {n}분', previewRoute: '루트 미리보기', stopPreview: '미리보기 중지', vLight: '조명', day: '낮', night: '밤 · 등불', tapHint: '건물 이름을 눌러 소개 보기', close: '닫기', inRoute: '루트 {n}번째 장소', chooseSeal: '선', swipeHint: '좌우로 넘겨 선택', stopsUnit: '곳', routeLabel: '소원 루트', north: '북', sectionHow: '참배 방법', amuletSel: '추천' },
    vi: { vDist: 'Khoảng cách', dNear: 'Gần', dMid: 'Vừa', dFar: 'Xa', estTime: 'khoảng {n} phút', previewRoute: 'Xem trước lộ trình', stopPreview: 'Dừng xem trước', vLight: 'Ánh sáng', day: 'Ban ngày', night: 'Ban đêm · thắp đèn', tapHint: 'Chạm tên tòa nhà để xem giới thiệu', close: 'Đóng', inRoute: 'Điểm thứ {n} trên lộ trình', chooseSeal: 'Chọn', swipeHint: 'Vuốt ngang để chọn', stopsUnit: 'điểm', routeLabel: 'Lộ trình', north: 'B', sectionHow: 'Lễ thế nào', amuletSel: 'Chọn lọc' },
    th: { vDist: 'ระยะ', dNear: 'ใกล้', dMid: 'ปกติ', dFar: 'ไกล', estTime: 'ประมาณ {n} นาที', previewRoute: 'ดูตัวอย่างเส้นทาง', stopPreview: 'หยุดดูตัวอย่าง', vLight: 'แสง', day: 'กลางวัน', night: 'กลางคืน · จุดโคม', tapHint: 'แตะชื่ออาคารเพื่อดูข้อมูล', close: 'ปิด', inRoute: 'จุดที่ {n} ในเส้นทาง', chooseSeal: 'เลือก', swipeHint: 'ปัดซ้ายขวาเพื่อเลือก', stopsUnit: 'จุด', routeLabel: 'เส้นทางขอพร', north: 'น', sectionHow: 'ไหว้อย่างไร', amuletSel: 'คัดสรร' }
  };
  for (const l in K) Object.assign(L.t[l], K[l]);
})();

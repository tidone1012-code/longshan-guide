/* v8 — strings for the full-screen phone flow (map sheet, scan screen, stamp art) */
(function () {
  const L = window.LS;
  const add = {
    youAreHere: { zh: '你在這裡', en: 'You are here', ja: '現在地', ko: '현재 위치', vi: 'Bạn đang ở đây', th: 'คุณอยู่ที่นี่' },
    showMap: { zh: '地圖', en: 'Map', ja: '地図', ko: '지도', vi: 'Bản đồ', th: 'แผนที่' },
    closeMap: { zh: '關閉地圖', en: 'Close map', ja: '地図を閉じる', ko: '지도 닫기', vi: 'Đóng bản đồ', th: 'ปิดแผนที่' },
    moreInfo: { zh: '展開詳細', en: 'Show details', ja: '詳しく見る', ko: '자세히 보기', vi: 'Xem chi tiết', th: 'ดูรายละเอียด' },
    lessInfo: { zh: '收起', en: 'Show less', ja: '閉じる', ko: '접기', vi: 'Thu gọn', th: 'ย่อ' },
    scanOk: { zh: '已確認', en: 'Confirmed', ja: '確認しました', ko: '확인됨', vi: 'Đã xác nhận', th: 'ยืนยันแล้ว' },
    scanning: { zh: '正在尋找 QR Code…', en: 'Looking for the code…', ja: 'QRコードを探しています…', ko: 'QR 코드를 찾는 중…', vi: 'Đang tìm mã QR…', th: 'กำลังค้นหา QR…' },
    posUpdated: { zh: '已蓋「{d}」章，位置已更新', en: '{d} stamped. Your position is updated.', ja: '「{d}」で押印しました。現在地を更新しました', ko: '{d} 도장 완료. 위치를 업데이트했어요', vi: 'Đã đóng dấu {d}. Vị trí của bạn đã cập nhật.', th: 'ประทับตรา {d} แล้ว อัปเดตตำแหน่งแล้ว' },
    stopNo: { zh: '第 {n} 站', en: 'Stop {n}', ja: '第{n}所', ko: '{n}번째', vi: 'Điểm {n}', th: 'จุดที่ {n}' },
    stopUnitShort: { zh: '站', en: 'stop', ja: '所', ko: '곳', vi: 'điểm', th: 'จุด' },
    templeName: { zh: '艋舺龍山寺', en: 'Bangka Lungshan Temple', ja: '艋舺龍山寺', ko: '멍자 룽산사', vi: 'Chùa Long Sơn Mạnh Giáp', th: 'วัดหลงซาน ม่งเจี่ย' },
    walkTo: { zh: '前往', en: 'Walk to', ja: '次の目的地', ko: '이동할 곳', vi: 'Đi đến', th: 'เดินไปที่' },
    stampsGot: { zh: '集章', en: 'stamps', ja: 'スタンプ', ko: '도장', vi: 'con dấu', th: 'ตราประทับ' },
    tapHall: { zh: '點地圖上的殿宇，可看神明介紹。', en: 'Tap a hall on the map to see who is worshipped there.', ja: '地図の殿をタップすると神様の紹介が見られます。', ko: '지도에서 전각을 누르면 신에 대한 소개가 나와요.', vi: 'Chạm vào một điện trên bản đồ để xem giới thiệu vị thần.', th: 'แตะอาคารบนแผนที่เพื่อดูข้อมูลเทพเจ้า' },
    stampNow: { zh: '蓋章完成！', en: 'Stamped!', ja: '押印しました！', ko: '도장 완료!', vi: 'Đã đóng dấu!', th: 'ประทับตราแล้ว!' },
    finishHere: { zh: '最後一站完成，前往求籤', en: 'Last stop done — on to the fortune sticks', ja: '最後の参拝完了。おみくじへ', ko: '마지막 참배 완료 — 점괘 뽑으러 가요', vi: 'Xong điểm cuối — đi xin xăm', th: 'จุดสุดท้ายเสร็จแล้ว ไปเสี่ยงเซียมซี' },
    keepsakeSub: { zh: '祈願紀念郵票', en: 'Wish-route keepsake stamp', ja: '祈願記念切手', ko: '기원 기념 우표', vi: 'Tem kỷ niệm lộ trình', th: 'แสตมป์ที่ระลึกเส้นทางขอพร' },
    startHere: { zh: '從龍門進入', en: 'Enter by the Dragon Gate', ja: '龍門から入る', ko: '용문으로 입장', vi: 'Vào từ cổng Long Môn', th: 'เข้าทางประตูมังกร' }
  };
  for (const k in add) for (const l in add[k]) { L.t[l] = L.t[l] || {}; L.t[l][k] = add[k][l]; }
  /* short hall caption for the stamp art (vertical) */
  L.hallShort = { guanyin: '正殿', tiangong: '前埕', mazu: '後殿', wenchang: '後殿', guansheng: '後殿', yuelao: '月老廳', huatuo: '華佗廳' };
  /* art used on each route stamp */
  L.routeArt = { health: 'tower', love: 'moon', study: 'pagoda', all: 'hall' };
})();

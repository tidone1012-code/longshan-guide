/* v10 — four wish routes: 愛情 · 金錢 · 學業 · 整體 (整體 covers peace and health).
   金錢: 關聖帝君 is worshipped as the martial god of wealth; the temple enshrines its 財神燈 in the 關聖帝君殿. */
(function () {
  const L = window.LS, R = L.routes;
  const money = {
    stops: ['guanyin', 'tiangong', 'mazu', 'guansheng'], focus: 'guansheng', qian: 'guandi',
    glyph: '財', color: '#B08D4A', ink: '#2B1D10', en: 'WEALTH', items: ['C02', 'C01'],
    name: { zh: '金錢', en: 'Wealth', ja: '金運', ko: '재물', vi: 'Tài lộc', th: 'การเงิน' },
    desc: { zh: '求財運、事業與生意順利；重點在後殿西側的關聖帝君（武財神，財神燈即安奉於此）', en: 'For money, career and business — focus on Guan Gong, the martial god of wealth, on the west side of the Rear Hall', ja: '金運・仕事・商売繁盛。後殿西側の関聖帝君（武財神。財神灯もここに祀られます）が中心', ko: '재물·직장·사업운 — 후전 서쪽의 관성제군(무재신, 재신등도 이곳에 모심)이 중심', vi: 'Cầu tài lộc, sự nghiệp, buôn bán — trọng tâm là Quan Thánh Đế Quân (Võ Tài Thần) ở phía tây hậu điện, nơi đặt đèn Tài Thần', th: 'ขอโชคลาภ การงาน และการค้า — เน้นกวนอู (เทพแห่งโชคลาภฝ่ายบู๊) ฝั่งตะวันตกของวิหารหลัง ที่ประดิษฐานตะเกียงไฉ่ซิง' },
    offers: { zh: ['鮮花素果 1 份（各站共用）'], en: ['1 set of flowers & fruit (shared)'], ja: ['生花・果物 1 セット（共用）'], ko: ['생화·과일 1세트(공용)'], vi: ['1 phần hoa tươi & trái cây (dùng chung)'], th: ['ดอกไม้และผลไม้ 1 ชุด (ใช้ร่วมกัน)'] },
    colorName: { zh: '金色', en: 'gold', ja: '金色', ko: '금색', vi: 'vàng kim', th: 'สีทอง' }
  };
  Object.assign(R.all, {
    color: '#2F6B5A', ink: '#FFF8EC',
    colorName: { zh: '青綠色', en: 'green', ja: '緑', ko: '초록색', vi: 'xanh lục', th: 'สีเขียว' },
    desc: { zh: '依官網順序七站全巡，平安、健康、事業、姻緣、學業一次祈求', en: 'All seven stops in the official order — peace, health, career, love and study in one visit', ja: '公式の順番で7か所。平安・健康・仕事・良縁・学業をまとめて祈願', ko: '공식 순서대로 일곱 곳 — 평안·건강·일·인연·학업을 한 번에', vi: 'Đủ bảy điểm theo thứ tự của chùa — cầu bình an, sức khỏe, sự nghiệp, tình duyên, học hành trong một lần', th: 'ครบเจ็ดจุดตามลำดับของวัด — ขอพรเรื่องความสงบ สุขภาพ การงาน ความรัก และการเรียนในครั้งเดียว' }
  });
  const tag = {
    love: { zh: '求良緣・感情順利', en: 'A good match, a happy heart', ja: '良縁・恋愛成就', ko: '좋은 인연·사랑', vi: 'Cầu duyên, tình cảm êm ấm', th: 'ขอคู่ ความรักราบรื่น' },
    money: { zh: '求財運・事業順利', en: 'Wealth, career, business', ja: '金運・仕事・商売', ko: '재물·직장·사업', vi: 'Tài lộc, sự nghiệp, buôn bán', th: 'โชคลาภ การงาน การค้า' },
    study: { zh: '考試・升學・學語言', en: 'Exams and study', ja: '試験・進学・語学', ko: '시험·진학·어학', vi: 'Thi cử, học hành', th: 'การสอบและการเรียน' },
    all: { zh: '平安・健康・全方位', en: 'Peace, health — everything', ja: '平安・健康・すべて', ko: '평안·건강·모든 소원', vi: 'Bình an, sức khỏe, trọn vẹn', th: 'ความสงบ สุขภาพ ครบทุกด้าน' }
  };
  for (const k in tag) (k === 'money' ? money : R[k]).tag = tag[k];
  L.routes = { love: R.love, money, study: R.study, all: R.all };
  L.routeArt = { love: 'moon', money: 'tower', study: 'pagoda', all: 'hall' };
})();

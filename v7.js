/* v7：神明介紹卡（圖片與簡介依艋舺龍山寺官網「神明介紹」頁整理）。 */
(function () {
  const L = window.LS;
  const base = 'https://www.lungshan.org.tw/tw/';
  L.godInfo = {
    guanyin: { img: 'g/guanyin.webp', url: base + '02_1_1_gods.php', fact: {
      zh: '俗稱觀音佛祖、觀音媽，為西方三聖之一。二戰時正殿被炸毀，唯觀音神像完好無損。',
      en: 'Also called Guanyin Fozu, one of the Three Saints of the Western Pure Land. When the Main Hall was bombed in WWII, her statue survived intact.',
      ja: '観音仏祖とも呼ばれ、西方三聖の一尊。第二次大戦で本殿が全壊した際も、観音像だけは無事でした。',
      ko: '관음불조라고도 불리며 서방삼성의 한 분. 2차 대전 때 본전이 폭격으로 무너졌지만 관음상만은 온전했습니다.',
      vi: 'Còn gọi là Quan Âm Phật Tổ, một trong Tây Phương Tam Thánh. Thế chiến II chính điện bị bom phá hủy nhưng tượng Quan Âm vẫn nguyên vẹn.',
      th: 'เรียกอีกชื่อว่ากวนอิมฮุดโจ๊ว หนึ่งในสามองค์แห่งแดนสุขาวดี สงครามโลกครั้งที่ 2 วิหารหลักถูกระเบิด แต่รูปเคารพกวนอิมยังอยู่ครบ' } },
    mazu: { img: 'g/mazu.webp', url: base + '02_2_5_gods.php', fact: {
      zh: '又稱媽祖、天后，是華人最具代表性的海神。駕前有千里眼、順風耳兩位護衛。',
      en: 'Also called Mazu or Tianhou, the best-known sea goddess in Chinese culture, guarded by Thousand-Mile Eye and Wind-Following Ear.',
      ja: '媽祖・天后とも呼ばれる海の女神。千里眼と順風耳の二神が脇を守ります。',
      ko: '마조·천후라고도 하는 대표적인 바다의 여신. 천리안과 순풍이 두 호위신이 곁을 지킵니다.',
      vi: 'Còn gọi là Mazu, Thiên Hậu — nữ thần biển tiêu biểu của người Hoa; hai bên có Thiên Lý Nhãn và Thuận Phong Nhĩ hộ vệ.',
      th: 'เรียกว่ามาจู่หรือเทียนโฮ่ว เทพธิดาแห่งทะเลที่โดดเด่นที่สุดของชาวจีน มีเทพตาทิพย์และหูทิพย์คอยอารักขา' } },
    wenchang: { img: 'g/wenchang.webp', url: base + '02_2_1_gods.php', fact: {
      zh: '亦稱梓潼帝君，掌管文章、學業與仕途，與關聖帝君、大魁星君、朱熹、呂洞賓合稱「五文昌」。',
      en: 'Also called Zitong Dijun, he oversees writing, study and careers — one of the “Five Wenchang” with Guan Gong, Kuixing, Zhu Xi and Lü Dongbin.',
      ja: '梓潼帝君とも。文章・学業・出世を司り、関聖帝君・大魁星君・朱熹・呂洞賓と並び「五文昌」と称されます。',
      ko: '재동제군이라고도 하며 글·학업·관직을 관장합니다. 관성제군·대괴성군·주희·여동빈과 함께 「오문창」이라 불립니다.',
      vi: 'Còn gọi là Tử Đồng Đế Quân, cai quản văn chương, học hành, quan lộ; cùng Quan Thánh, Đại Khôi Tinh Quân, Chu Hy, Lã Động Tân hợp xưng “Ngũ Văn Xương”.',
      th: 'อีกชื่อคือจื่อถงตี้จวิน ดูแลงานเขียน การเรียน และหน้าที่การงาน เป็นหนึ่งใน “ห้าเหวินชาง”' } },
    guansheng: { img: 'g/guansheng.webp', url: base + '02_2_15_gods.php', fact: {
      zh: '即三國蜀漢關羽（字雲長），歷代追封，尊為「武聖」；因生前善於理財，商界奉為守護神。',
      en: 'Guan Yu of Shu Han in the Three Kingdoms, honoured by emperors as the “Martial Saint”. Said to be good with money, he is also the patron of merchants.',
      ja: '三国時代・蜀漢の関羽（字は雲長）。「武聖」と尊ばれ、理財に長けたことから商売の守護神でもあります。',
      ko: '삼국시대 촉한의 관우(자는 운장). 「무성」으로 받들며, 재물 관리에 능해 상인들의 수호신이기도 합니다.',
      vi: 'Chính là Quan Vũ (tự Vân Trường) nhà Thục Hán, được tôn là “Võ Thánh”; vì giỏi quản lý tiền bạc nên giới buôn bán thờ làm thần hộ mệnh.',
      th: 'คือกวนอู (ชื่อรองหยุนฉาง) แห่งจ๊กก๊ก ได้รับยกย่องเป็น “เทพแห่งการยุทธ์” และพ่อค้าบูชาเป็นเทพผู้คุ้มครอง' } },
    huatuo: { img: 'g/huatuo.webp', url: base + '02_2_17_gods.php', fact: {
      zh: '字元化，東漢三國時名醫，精通醫理，尤擅藥方與針灸，後世尊為神醫；信眾多來祈求病痛得解。',
      en: 'Hua Tuo, a physician of the late Han famed for prescriptions and acupuncture, revered as a divine healer; people come to pray for relief from illness.',
      ja: '字は元化。後漢末の名医で、処方と鍼灸に優れ「神医」と尊ばれます。病の回復を願う参拝者が多く訪れます。',
      ko: '자는 원화. 후한 말의 명의로 처방과 침구에 뛰어나 「신의」로 모셔지며, 병의 회복을 비는 이들이 많이 찾습니다.',
      vi: 'Tự Nguyên Hóa, danh y cuối Đông Hán, giỏi bốc thuốc và châm cứu, được tôn là thần y; nhiều người đến cầu khỏi bệnh.',
      th: 'ชื่อรองหยวนฮว่า แพทย์ชื่อดังปลายราชวงศ์ฮั่น เก่งเรื่องตำรับยาและการฝังเข็ม ได้รับยกย่องเป็นหมอเทวดา' } },
    yuelao: { img: 'g/yuelao.webp', url: base + '02_2_19_gods.php', fact: {
      zh: '亦稱月下老人，主司婚姻。依姻緣簿以紅線牽繫有緣的男女，促成良緣。',
      en: 'Also called the Old Man under the Moon, god of marriage. Following his book of destinies, he ties matched couples together with a red thread.',
      ja: '月下老人とも。結婚を司り、縁結びの帳簿に従って赤い糸で縁ある男女を結びます。',
      ko: '월하노인이라고도 하며 혼인을 관장합니다. 인연 장부에 따라 붉은 실로 인연 있는 남녀를 이어 줍니다.',
      vi: 'Còn gọi là Nguyệt Hạ Lão Nhân, cai quản hôn nhân; theo sổ nhân duyên, dùng chỉ đỏ se kết những người có duyên.',
      th: 'เรียกว่าเฒ่าใต้แสงจันทร์ ดูแลเรื่องการแต่งงาน ใช้ด้ายแดงผูกคู่ที่มีวาสนาตามสมุดบุพเพ' } },
    tiangong: { img: null, url: null, fact: {
      zh: '即玉皇上帝，道教最高神。龍山寺沒有天公神像，參拜時在正殿前轉身面向天空敬拜。',
      en: 'The Jade Emperor, highest god of Taoism. There is no statue — you simply turn to face the sky in front of the Main Hall.',
      ja: '玉皇上帝、道教の最高神。像はなく、本殿の前で振り返って空に向かって拝みます。',
      ko: '옥황상제, 도교의 최고신. 신상은 없고 본전 앞에서 뒤돌아 하늘을 향해 참배합니다.',
      vi: 'Tức Ngọc Hoàng Thượng Đế, thần tối cao của Đạo giáo. Không có tượng — chỉ cần quay người hướng lên trời trước chính điện.',
      th: 'คือเง็กเซียนฮ่องเต้ เทพสูงสุดของลัทธิเต๋า ไม่มีรูปเคารพ เพียงหันหน้าสู่ท้องฟ้าหน้าวิหารหลัก' } }
  };
  L.hallGod = { 3: 'guanyin', 4: 'mazu' };
  const K = {
    zh: { remove: '移除', officialSite: '龍山寺官網介紹', imgSrc: '圖片：艋舺龍山寺官網', insideHall: '殿內主祀', fitMap: '看全圖' },
    en: { remove: 'Remove', officialSite: 'Temple website', imgSrc: 'Photo: Longshan Temple website', insideHall: 'Enshrined here', fitMap: 'Fit map' },
    ja: { remove: '削除', officialSite: '龍山寺公式サイト', imgSrc: '写真：艋舺龍山寺公式サイト', insideHall: '主祭神', fitMap: '全体表示' },
    ko: { remove: '삭제', officialSite: '용산사 공식 소개', imgSrc: '사진: 용산사 공식 사이트', insideHall: '주신', fitMap: '전체 보기' },
    vi: { remove: 'Xóa', officialSite: 'Giới thiệu trên web chùa', imgSrc: 'Ảnh: website chùa Long Sơn', insideHall: 'Thờ chính', fitMap: 'Xem toàn bản đồ' },
    th: { remove: 'ลบ', officialSite: 'เว็บไซต์วัด', imgSrc: 'ภาพ: เว็บไซต์วัดหลงซาน', insideHall: 'ประดิษฐานหลัก', fitMap: 'ดูทั้งแผนที่' }
  };
  for (const l in K) Object.assign(L.t[l], K[l]);
})();

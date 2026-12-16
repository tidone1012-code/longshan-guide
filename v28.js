/* v28 (bản thử nghiệm 2) — 金錢／愛情／學業 cùng một khung 8 trạm:
   1 三川殿 → 2 圓通寶殿 → 3 天公爐 → 4 主神 → 5 求籤 → 6 解籤 → 7 請平安符 → 8 觀音爐過爐 → 虎門
   + video hướng dẫn sau khi chọn lộ trình, + chữ phủ lên video theo ngôn ngữ và lộ trình. */
(function () {
  const L = window.LS, R = L.routes;

  /* ---------- routes: 4 stamped stops + the shared 4-step ending ---------- */
  R.money.stops = ['sanchuan', 'guanyin', 'tiangong', 'guansheng']; R.money.focus = 'guansheng'; R.money.qian = 'guandi';
  R.love.stops = ['sanchuan', 'guanyin', 'tiangong', 'yuelao']; R.love.focus = 'yuelao'; R.love.qian = 'guanyin';
  R.study.stops = ['sanchuan', 'guanyin', 'tiangong', 'wenchang']; R.study.focus = 'wenchang'; R.study.qian = 'guanyin';
  L.tail = ['qian', 'jieqian', 'amulet', 'guolu'];

  R.money.desc = { zh: '求財運、事業與生意順利；第 4 站到關聖帝君殿拜武財神關公，第 5 站就在殿旁抽關帝籤', en: 'For money, career and business — stop 4 is Guan Gong, the martial god of wealth, and stop 5 draws a Guan Gong fortune right beside his hall', ja: '金運・仕事・商売繁盛。第4か所は関聖帝君殿で武財神・関公に参拝、第5か所はそのそばで関帝籤を引きます', ko: '재물·직장·사업운 — 4번째는 관성제군전에서 무재신 관공께 참배, 5번째는 바로 옆에서 관제첨을 뽑아요', vi: 'Cầu tài lộc, sự nghiệp, buôn bán — trạm 4 lạy Quan Thánh Đế Quân (Võ Tài Thần) ở điện Quan Thánh, trạm 5 rút xăm Quan Thánh ngay bên cạnh', th: 'ขอโชคลาภ การงาน และการค้า — จุดที่ 4 ไหว้กวนอู เทพเจ้าแห่งโชคลาภฝ่ายบู๊ ที่วิหารกวนเซิ่งตี้จวิน จุดที่ 5 เสี่ยงเซียมซีกวนอูข้างวิหาร' };
  R.love.desc = { zh: '求良緣、感情順利；第 4 站到月老廳擲筊求紅線，最後與平安符一起到觀音爐過爐', en: 'For a good match — stop 4 is Yue Lao for a red thread; at the end it is passed over the Guanyin burner with your amulet', ja: '良縁・恋愛成就。第4か所の月老庁で赤い糸を授かり、最後にお守りと一緒に観音炉へ', ko: '좋은 인연 — 4번째 월로청에서 붉은 실을 받고, 마지막에 부적과 함께 관음로에 과로', vi: 'Cầu duyên — trạm 4 xin chỉ đỏ ở Nguyệt Lão, cuối đường hơ chỉ đỏ cùng bùa qua lư Quan Âm', th: 'ขอคู่ — จุดที่ 4 ขอด้ายแดงที่เยวี่ยเหลา ตอนท้ายนำไปผ่านกระถางกวนอิมพร้อมเครื่องราง' };
  R.study.desc = { zh: '考試、升學、學語言；第 2 站向文殊菩薩求智慧，第 4 站到後殿東側文昌帝君殿', en: 'Exams and study — ask Manjushri for wisdom at stop 2, then Wenchang in the Rear Hall at stop 4', ja: '試験・進学・語学。第2か所で文殊菩薩に知恵を、第4か所は後殿東側の文昌帝君殿', ko: '시험·진학·어학 — 2번째에서 문수보살께 지혜를, 4번째는 후전 동쪽 문창제군전', vi: 'Thi cử, học hành — trạm 2 cầu trí tuệ ở Văn Thù Bồ Tát, trạm 4 là điện Văn Xương Đế Quân', th: 'การสอบและการเรียน — จุดที่ 2 ขอปัญญาจากพระมัญชุศรี จุดที่ 4 วิหารเหวินชาง' };
  R.all.desc = { zh: '依官網順序全巡各殿，平安、健康、事業、姻緣、學業一次祈求', en: 'Every hall in the official order — peace, health, career, love and study in one visit', ja: '公式の順番で全殿を巡り、平安・健康・仕事・良縁・学業をまとめて祈願', ko: '공식 순서대로 모든 전을 — 평안·건강·일·인연·학업을 한 번에', vi: 'Lễ đủ các điện theo thứ tự của chùa — cầu bình an, sức khỏe, sự nghiệp, tình duyên, học hành một lần', th: 'ไหว้ครบทุกวิหารตามลำดับของวัด — ขอพรทุกด้านในครั้งเดียว' };

  L.routeNotes.money = {
    guansheng: { zh: '關聖帝君被奉為武財神，是金錢路線的重點：向關公說明姓名、住址與求財的心願。參拜後，就在殿旁的關聖帝君籤詩座求籤。', en: 'Guan Gong is honoured as the martial god of wealth — the heart of the wealth route. Tell him your name, address and your wish for prosperity, then draw your fortune at his stick stand beside the hall.', ja: '関聖帝君は武財神として祀られ、金運ルートの要です。名前・住所と願いを伝え、参拝後はそばの関帝籤詩座でおみくじを。', ko: '관성제군은 무재신으로 모셔져요. 재물 루트의 핵심이에요. 이름·주소와 재물 소원을 아뢴 뒤, 옆의 관제첨 자리에서 제비를 뽑아요.', vi: 'Quan Thánh Đế Quân được thờ là Võ Tài Thần — trọng tâm của con đường tài lộc. Hãy thưa tên, địa chỉ và điều cầu về tài lộc; lạy xong thì rút xăm ngay ở chỗ xăm Quan Thánh bên cạnh điện.', th: 'กวนอูได้รับการบูชาเป็นเทพเจ้าแห่งโชคลาภฝ่ายบู๊ เป็นหัวใจของเส้นทางโชคลาภ บอกชื่อ ที่อยู่ และคำขอ แล้วเสี่ยงเซียมซีที่แท่นข้างวิหาร' },
  };
  L.routeNotes.love = {
    yuelao: { zh: '向月老說明姓名、生日、住址與心願；連續三個聖筊就能取紅線。紅線先收好；若請了平安符，最後會和平安符一起到觀音爐過爐。', en: 'Tell Yue Lao your name, birthday, address and wish. Three holy blocks in a row and you may take a red thread — keep it safe; if you get an amulet, you pass them over the Guanyin burner together at the end.', ja: '月老に名前・誕生日・住所・願いを伝え、聖筊が三回続けば赤い糸を授かれます。糸は大切にしまい、お守りを受けたら最後に一緒に観音炉へ。', ko: '월하노인께 이름·생일·주소·소원을 아뢰고 성교가 세 번 연속 나오면 붉은 실을 받아요. 잘 보관했다가 부적을 받으면 마지막에 함께 관음로에 과로해요.', vi: 'Thưa với Nguyệt Lão tên, ngày sinh, địa chỉ và mong ước; ba keo thánh liên tiếp là được lấy chỉ đỏ. Cất chỉ đỏ kỹ — nếu thỉnh bùa bình an, cuối đường sẽ hơ cả hai qua lư Quan Âm.', th: 'บอกเยวี่ยเหลาชื่อ วันเกิด ที่อยู่ และคำขอ ได้เซิ่งเจียวสามครั้งติดกันจึงรับด้ายแดง เก็บไว้ก่อน ถ้ารับเครื่องราง ตอนท้ายจะนำไปผ่านกระถางกวนอิมพร้อมกัน' }
  };

  /* ---------- the four shared ending steps ---------- */
  L.tailInfo = {
    qian: { seal: '籤' },
    jieqian: { seal: '解', place: 'jieqian',
      name: { zh: '解籤', en: 'Read your fortune', ja: '解籤', ko: '해첨', vi: 'Giải xăm', th: 'อ่านคำทำนาย' },
      hall: { zh: '東廂・解籤處（10:00–19:00）', en: 'East wing · fortune reading desk (10:00–19:00)', ja: '東廂・解籤処（10:00–19:00）', ko: '동상 · 해첨처(10:00–19:00)', vi: 'Đông sương · nơi giải xăm (10:00–19:00)', th: 'ปีกตะวันออก · จุดแปลเซียมซี (10:00–19:00)' } },
    amulet: { seal: '符', place: 'shop',
      name: { zh: '請平安符', en: 'Get an amulet', ja: 'お守りを受ける', ko: '부적 받기', vi: 'Thỉnh bùa bình an', th: 'รับเครื่องราง' },
      hall: { zh: '虎門旁・觀光服務處', en: 'By the Tiger Gate · visitor service counter', ja: '虎門そば・観光サービス処', ko: '호문 옆 · 관광 서비스처', vi: 'Cạnh Hổ Môn · quầy dịch vụ du khách', th: 'ข้างประตูเสือ · จุดบริการนักท่องเที่ยว' } },
    guolu: { seal: '爐', place: 'censer',
      name: { zh: '觀音爐過爐', en: 'Pass it over the Guanyin burner', ja: '観音炉にかざす', ko: '관음로 과로', vi: 'Hơ bùa qua lư Quan Âm', th: 'ผ่านกระถางธูปกวนอิม' },
      hall: { zh: '中庭・圓通寶殿前', en: 'Courtyard · in front of the Main Hall', ja: '中庭・圓通宝殿の前', ko: '중정 · 원통보전 앞', vi: 'Sân giữa · trước Chính điện', th: 'ลานกลาง · หน้าวิหารหลัก' } }
  };
  L.tailInfo.qian.name = { zh: '求籤', en: 'Draw a fortune', ja: 'おみくじ', ko: '첨 뽑기', vi: 'Rút xăm', th: 'เสี่ยงเซียมซี' };

  /* ---------- UI strings ---------- */
  const add = {
    later: { zh: '之後', en: 'later', ja: 'このあと', ko: '이후', vi: 'sau đó', th: 'ต่อไป' },
    stageDone: { zh: '前 {n} 站參拜完成！', en: 'The first {n} stops are done!', ja: '最初の{n}か所が完了！', ko: '첫 {n}곳 참배 완료!', vi: 'Đã xong {n} trạm đầu!', th: 'ไหว้ครบ {n} จุดแรกแล้ว!' },
    masAsk: { zh: '前 {n} 站都蓋好章了！第 {k} 站：到{p}求籤，我教你擲筊～', en: 'The first {n} stops are stamped! Stop {k}: draw a fortune at {p} — I’ll show you how to throw the blocks.', ja: '最初の{n}か所はスタンプ完了！第{k}か所：{p}でおみくじ。ポエの投げ方を教えるね。', ko: '첫 {n}곳 도장 완료! {k}번째: {p}에서 첨을 뽑아요. 교배 던지는 법을 알려 줄게요.', vi: 'Đã đóng dấu {n} trạm đầu! Trạm {k}: đến {p} rút xăm — mình chỉ bạn cách gieo keo nhé.', th: 'ประทับตราครบ {n} จุดแรกแล้ว! จุดที่ {k}: เสี่ยงเซียมซีที่ {p} เดี๋ยวสอนโยนไม้ปวย' },
    noQian: { zh: '不求籤，直接請平安符', en: 'Skip the fortune — go to amulets', ja: 'おみくじはやめてお守りへ', ko: '첨은 건너뛰고 부적으로', vi: 'Bỏ qua xin xăm — đến thỉnh bùa', th: 'ข้ามเซียมซี ไปรับเครื่องราง' },
    toGuolu: { zh: '第 {n} 站：觀音爐過爐', en: 'Stop {n}: the Guanyin burner', ja: '第{n}か所：観音炉へ', ko: '{n}번째: 관음로 과로', vi: 'Trạm {n}: hơ bùa qua lư Quan Âm', th: 'จุดที่ {n}: กระถางกวนอิม' },
    guoluTitle: { zh: '觀音爐過爐', en: 'Pass it over the Guanyin burner', ja: '観音炉にかざす', ko: '관음로 과로', vi: 'Hơ bùa qua lư Quan Âm', th: 'ผ่านกระถางธูปกวนอิม' },
    masGuolu: { zh: '請到的平安符要先「過爐」才算開光喔！拿到觀音爐上方，順時針繞三圈～', en: 'An amulet needs to be passed over the burner to come alive! Hold it above the Guanyin burner and circle it clockwise three times.', ja: 'お守りは炉にかざして初めて力が宿るよ！観音炉の上で時計回りに三回まわしてね。', ko: '부적은 과로를 해야 효력이 생겨요! 관음로 위에서 시계 방향으로 세 바퀴 돌려요.', vi: 'Bùa phải “hơ qua lư” mới linh nhé! Cầm bùa phía trên lư Quan Âm, quơ thuận chiều kim đồng hồ ba vòng.', th: 'เครื่องรางต้องผ่านกระถางธูปก่อนถึงจะศักดิ์สิทธิ์! ถือไว้เหนือกระถางกวนอิม แล้ววนตามเข็มนาฬิกาสามรอบ' },
    masGuoluLove: { zh: '紅線和平安符一起拿到觀音爐上方，順時針繞三圈，好姻緣就帶著走囉～', en: 'Hold the red thread and your amulet together above the Guanyin burner and circle them clockwise three times.', ja: '赤い糸とお守りを一緒に観音炉の上で、時計回りに三回まわしてね。', ko: '붉은 실과 부적을 함께 관음로 위에서 시계 방향으로 세 바퀴 돌려요.', vi: 'Cầm chỉ đỏ cùng bùa phía trên lư Quan Âm, quơ thuận chiều kim đồng hồ ba vòng nhé.', th: 'ถือด้ายแดงกับเครื่องรางไว้เหนือกระถางกวนอิม แล้ววนตามเข็มนาฬิกาสามรอบ' },
    guoluSteps: { zh: ['先在心裡向觀世音菩薩稟告：這是今天請的平安符', '平舉在觀音爐上方，讓香煙經過', '順時針方向繞爐三圈，默念心願', '過爐後隨身攜帶，例如放進包包或皮夾'], en: ['Silently tell Guanyin this is the amulet you received today', 'Hold it level above the Guanyin burner, in the smoke', 'Circle it clockwise three times while making your wish', 'Keep it with you afterwards — in your bag or wallet'], ja: ['観世音菩薩に、今日受けたお守りだと心の中で伝える', '観音炉の上に水平に持ち、煙にくぐらせる', '時計回りに三回まわしながら願う', 'その後は鞄や財布に入れて持ち歩く'], ko: ['관세음보살께 오늘 받은 부적이라고 마음속으로 아뢰요', '관음로 위에 평평하게 들어 향 연기를 쐬어요', '시계 방향으로 세 바퀴 돌리며 소원을 빌어요', '그다음 가방이나 지갑에 넣어 몸에 지녀요'], vi: ['Thầm thưa với Quan Âm: đây là lá bùa con thỉnh hôm nay', 'Cầm ngang phía trên lư Quan Âm, cho khói hương đi qua', 'Quơ thuận chiều kim đồng hồ ba vòng, thầm nguyện', 'Sau đó mang theo bên mình, ví dụ trong túi hoặc ví'], th: ['บอกเจ้าแม่กวนอิมในใจว่านี่คือเครื่องรางที่รับวันนี้', 'ถือในแนวราบเหนือกระถางกวนอิมให้ควันผ่าน', 'วนตามเข็มนาฬิกาสามรอบพร้อมอธิษฐาน', 'จากนั้นพกติดตัวไว้ในกระเป๋าหรือกระเป๋าสตางค์'] },
    guoluTap: { zh: '點香爐，繞一圈', en: 'Tap the burner to circle once', ja: '炉をタップして一周', ko: '향로를 눌러 한 바퀴', vi: 'Chạm lư hương để quơ một vòng', th: 'แตะกระถางเพื่อวนหนึ่งรอบ' },
    guoluN: { zh: '已繞 {n} / 3 圈', en: 'Circled {n} / 3', ja: '{n} / 3 周', ko: '{n} / 3바퀴', vi: 'Đã quơ {n} / 3 vòng', th: 'วนแล้ว {n} / 3 รอบ' },
    guoluDone: { zh: '過爐完成！請由左側的虎門離開，把好運帶回家。', en: 'Done! Leave by the Tiger Gate on the left and take the good luck home.', ja: '完了！左側の虎門から出て、福を持ち帰りましょう。', ko: '과로 완료! 왼쪽 호문으로 나가 복을 가지고 가요.', vi: 'Xong rồi! Hãy ra bằng Hổ Môn bên trái và mang may mắn về nhà.', th: 'เรียบร้อย! ออกทางประตูเสือด้านซ้าย แล้วพาโชคดีกลับบ้าน' },
    fingerBlocks: { zh: '筊杯已合起，手指往上滑就擲出', en: 'The blocks are held together — swipe up to throw', ja: '筊は合わさっています。上にスワイプして投げる', ko: '교배가 모아져 있어요. 위로 밀어 던져요', vi: 'Hai keo đã chụm lại — vuốt lên để gieo', th: 'ไม้ปวยประกบกันแล้ว ปัดขึ้นเพื่อโยน' },
    mouseBlocks: { zh: '按住筊杯往上拖，放開就擲出', en: 'Drag the blocks upward and let go to throw', ja: '筊を上へドラッグして離すと投げる', ko: '교배를 위로 끌었다 놓으면 던져요', vi: 'Kéo keo lên rồi thả để gieo', th: 'ลากไม้ปวยขึ้นแล้วปล่อยเพื่อโยน' },
    guoluDrag: { zh: '按住平安符，繞香爐順時針畫三圈', en: 'Hold the amulet and circle the burner clockwise 3 times', ja: 'お守りを押さえたまま、炉の周りを時計回りに3周', ko: '부적을 누른 채 향로 둘레를 시계 방향으로 세 바퀴', vi: 'Giữ lá bùa, quơ quanh lư hương theo chiều kim đồng hồ 3 vòng', th: 'กดค้างที่เครื่องราง แล้ววนรอบกระถางตามเข็มนาฬิกา 3 รอบ' },
    mHome: { zh: '回到 3D 導覽地圖', en: 'Back to the 3D map', ja: '3D案内図に戻る', ko: '3D 안내 지도로', vi: 'Về bản đồ 3D', th: 'กลับไปแผนที่ 3D' },
    dlgTap: { zh: '點一下繼續', en: 'Tap to continue', ja: 'タップで次へ', ko: '탭하여 계속', vi: 'Chạm để tiếp tục', th: 'แตะเพื่อไปต่อ' },
    /* v34: guidance between stops, switch / restart route */
    goal: { zh: '目的地', en: 'Go here', ja: '目的地', ko: '목적지', vi: 'Điểm đến', th: 'จุดหมาย' },
    guideFirst: { zh: '從右手邊的龍門進來，第 1 站就是{d}（{h}）。跟著地圖上的紅線走，到了按下面的按鈕掃 QR！', en: 'Come in through the Dragon Gate on the right — stop 1 is {d} ({h}). Follow the red line on the map, then tap the button below to scan the QR!', ja: '右手の龍門から入ると、1か所目は{d}（{h}）。地図の赤い線をたどって、着いたら下のボタンでQRを読んでね！', ko: '오른쪽 용문으로 들어오면 첫 번째는 {d}({h})예요. 지도의 빨간 선을 따라가서, 도착하면 아래 버튼으로 QR을 스캔해요!', vi: 'Vào bằng Long Môn bên phải, trạm 1 là {d} ({h}). Đi theo đường đỏ trên bản đồ, tới nơi thì bấm nút bên dưới để quét QR nhé!', th: 'เข้าทางประตูมังกรด้านขวา จุดที่ 1 คือ{d} ({h}) เดินตามเส้นสีแดงบนแผนที่ ถึงแล้วกดปุ่มด้านล่างเพื่อสแกน QR!' },
    guideNext: { zh: '第 {p} 站完成！下一站是第 {n} 站：{d}（{h}）。跟著紅線走過去，到了再掃 QR～', en: 'Stop {p} done! Next is stop {n}: {d} ({h}). Follow the red line there, then scan the QR.', ja: '{p}か所目クリア！次は{n}か所目：{d}（{h}）。赤い線に沿って行って、着いたらQRを読んでね。', ko: '{p}번째 완료! 다음은 {n}번째: {d}({h}). 빨간 선을 따라가서 도착하면 QR을 스캔해요.', vi: 'Xong trạm {p}! Tiếp theo là trạm {n}: {d} ({h}). Đi theo đường đỏ, tới nơi thì quét QR nhé.', th: 'จุดที่ {p} เสร็จแล้ว! ต่อไปคือจุดที่ {n}: {d} ({h}) เดินตามเส้นสีแดง ถึงแล้วสแกน QR' },
    guideGo: { zh: '下一站：第 {n} 站 {d}（{h}）。跟著紅線走過去，到了再掃 QR～', en: 'Next: stop {n}, {d} ({h}). Follow the red line, then scan the QR there.', ja: '次は{n}か所目：{d}（{h}）。赤い線に沿って行き、着いたらQRを読んでね。', ko: '다음: {n}번째 {d}({h}). 빨간 선을 따라가서 QR을 스캔해요.', vi: 'Trạm tiếp theo: trạm {n} – {d} ({h}). Đi theo đường đỏ, tới nơi thì quét QR.', th: 'ต่อไป: จุดที่ {n} {d} ({h}) เดินตามเส้นสีแดง แล้วสแกน QR' },
    mRestart: { zh: '這條路線從頭開始', en: 'Restart this route', ja: 'このルートを最初から', ko: '이 루트 처음부터', vi: 'Làm lại con đường này từ đầu', th: 'เริ่มเส้นทางนี้ใหม่' },
    askSwitchT: { zh: '換成「{r}」路線？', en: 'Switch to the “{r}” route?', ja: '「{r}」ルートに変えますか？', ko: '「{r}」 루트로 바꿀까요?', vi: 'Đổi sang con đường 「{r}」?', th: 'เปลี่ยนเป็นเส้นทาง「{r}」?' },
    askSwitchP: { zh: '「{c}」目前已蓋 {n} 章。重新開始後，進度和紀念卡都會從頭來過。', en: 'You have {n} stamps on “{c}”. Starting again resets your progress and keepsake card.', ja: '「{c}」はスタンプ{n}個。やり直すと進み具合と記念カードは最初からになります。', ko: '「{c}」에서 도장 {n}개를 모았어요. 다시 시작하면 진행과 기념 카드가 처음부터예요.', vi: 'Bạn đã đóng {n} dấu ở 「{c}」. Làm lại thì tiến trình và thẻ kỷ niệm sẽ bắt đầu từ đầu.', th: 'ประทับตราแล้ว {n} ดวงใน「{c}」 เริ่มใหม่จะล้างความคืบหน้าและการ์ด' },
    askSameT: { zh: '「{r}」路線還沒走完', en: 'You’re partway through “{r}”', ja: '「{r}」ルートは途中です', ko: '「{r}」 루트를 진행 중이에요', vi: 'Bạn đang đi dở con đường 「{r}」', th: 'คุณยังเดินเส้นทาง「{r}」ไม่จบ' },
    askSameP: { zh: '要接著走，還是從頭開始？', en: 'Carry on where you left off, or start over?', ja: '続きから？それとも最初から？', ko: '이어서 할까요, 처음부터 할까요?', vi: 'Đi tiếp hay làm lại từ đầu?', th: 'ทำต่อ หรือเริ่มใหม่?' },
    btnCont: { zh: '接著走', en: 'Carry on', ja: '続きから', ko: '이어서', vi: 'Đi tiếp', th: 'ทำต่อ' },
    btnRestart: { zh: '從頭開始', en: 'Start over', ja: '最初から', ko: '처음부터', vi: 'Làm lại từ đầu', th: 'เริ่มใหม่' },
    btnSwitch: { zh: '換路線，重新開始', en: 'Switch and start over', ja: '変えて最初から', ko: '바꾸고 처음부터', vi: 'Đổi đường, làm lại', th: 'เปลี่ยนและเริ่มใหม่' },
    btnCancel: { zh: '取消', en: 'Cancel', ja: 'キャンセル', ko: '취소', vi: 'Huỷ', th: 'ยกเลิก' },
    gdDone: { zh: '第 {p} 站完成！', en: 'Stop {p} done!', ja: '{p}か所目クリア！', ko: '{p}번째 완료!', vi: 'Xong trạm {p}!', th: 'จุดที่ {p} เสร็จแล้ว!' },
    gdStart: { zh: '出發囉！', en: 'Let’s go!', ja: '出発！', ko: '출발!', vi: 'Xuất phát nào!', th: 'ออกเดินทาง!' },
    gdNext: { zh: '下一站・第 {n} 站', en: 'Next · stop {n}', ja: '次・{n}か所目', ko: '다음 · {n}번째', vi: 'Trạm tiếp theo · trạm {n}', th: 'ต่อไป · จุดที่ {n}' },
    gdHowFirst: { zh: '從右手邊的龍門進來，跟著地圖上的紅線走，到了按「掃 QR」。', en: 'Enter by the Dragon Gate on the right, follow the red line on the map, and tap “scan QR” when you arrive.', ja: '右手の龍門から入り、地図の赤い線をたどって、着いたら「QRを読む」を押してね。', ko: '오른쪽 용문으로 들어와 지도의 빨간 선을 따라가고, 도착하면 「QR 스캔」을 눌러요.', vi: 'Vào bằng Long Môn bên phải, đi theo đường đỏ trên bản đồ, tới nơi thì bấm “quét QR”.', th: 'เข้าทางประตูมังกรด้านขวา เดินตามเส้นสีแดงบนแผนที่ ถึงแล้วกด “สแกน QR”' },
    gdHow: { zh: '跟著地圖上的紅線走過去，到了按「掃 QR」。', en: 'Follow the red line on the map and tap “scan QR” when you arrive.', ja: '地図の赤い線をたどって、着いたら「QRを読む」を押してね。', ko: '지도의 빨간 선을 따라가서, 도착하면 「QR 스캔」을 눌러요.', vi: 'Đi theo đường đỏ trên bản đồ, tới nơi thì bấm “quét QR”.', th: 'เดินตามเส้นสีแดงบนแผนที่ ถึงแล้วกด “สแกน QR”' },
    gdHelp: { zh: '小龍提示：這一步要做什麼', en: 'Little Dragon: what to do now', ja: '小龍のヒント：今やること', ko: '샤오룽 힌트: 지금 할 일', vi: 'Tiểu Long nhắc: bước này làm gì', th: 'เสี่ยวหลงบอก: ตอนนี้ต้องทำอะไร' },
    gdHowQian: { zh: '每一站都拜完了！走到籤筒前，再按下面的按鈕開始擲筊求籤。', en: 'Every stop is done! Walk to the fortune-stick stand, then tap the button below to start.', ja: '全部お参りできたね！おみくじ台まで行って、下のボタンで始めよう。', ko: '모든 곳을 참배했어요! 제비뽑기 통 앞으로 가서 아래 버튼을 눌러 시작해요.', vi: 'Đã lạy đủ các trạm! Đi tới chỗ ống xăm rồi bấm nút bên dưới để bắt đầu xin keo, rút xăm.', th: 'ไหว้ครบทุกจุดแล้ว! เดินไปที่กระบอกเซียมซี แล้วกดปุ่มด้านล่างเพื่อเริ่ม' },
    arrivedAt: { zh: '已到「{d}」· 掃 QR 蓋章', en: 'I’m at {d} · scan the QR', ja: '{d}に着いた · QRを読む', ko: '{d} 도착 · QR 스캔', vi: 'Đã tới {d} · quét QR', th: 'ถึง{d}แล้ว · สแกน QR' },
    scanWhere: { zh: '先走到地圖上發光的「目的地」，到了才能掃印章台的 QR', en: 'Walk to the glowing “Go here” spot on the map first — the QR is at the stamp table there', ja: '地図で光る「目的地」まで行ってから、そこのスタンプ台のQRを読み取ってね', ko: '지도에서 빛나는 「목적지」까지 가야 그곳 도장대의 QR을 스캔할 수 있어요', vi: 'Hãy đi tới “Điểm đến” đang sáng trên bản đồ trước — mã QR nằm ở bàn đóng dấu tại đó', th: 'เดินไปยัง “จุดหมาย” ที่เรืองแสงบนแผนที่ก่อน แล้วสแกน QR ที่โต๊ะประทับตราตรงนั้น' },
    tipThrowT: { zh: '擲筊小撇步', en: 'Tip: throwing the blocks', ja: '擲筊のコツ', ko: '자오베이 던지는 법', vi: 'Mẹo xin keo', th: 'เคล็ดลับโยนไม้ปวย' },
    tipThrow: { zh: '拿起手機輕輕往上一甩，就能擲筊！也可以按住筊杯往上滑，放開就擲出。', en: 'Give your phone a light upward flick to throw the blocks! Or hold the blocks, swipe up and let go.', ja: 'スマホを軽く上に振るだけで擲筊できるよ！筊杯を押さえて上にスワイプしてもOK。', ko: '휴대폰을 위로 살짝 흔들면 자오베이가 던져져요! 자오베이를 누른 채 위로 밀어도 돼요.', vi: 'Hất nhẹ điện thoại lên là xin keo được! Hoặc giữ đôi keo, vuốt lên rồi thả tay.', th: 'สะบัดโทรศัพท์ขึ้นเบา ๆ ก็โยนไม้ปวยได้! หรือกดไม้ปวยค้าง ปัดขึ้นแล้วปล่อย' },
    tipTubeT: { zh: '搖籤小撇步', en: 'Tip: shaking the sticks', ja: '搖籤のコツ', ko: '산가지 흔드는 법', vi: 'Mẹo rút xăm', th: 'เคล็ดลับเขย่าเซียมซี' },
    tipTube: { zh: '像搖籤筒一樣搖一搖手機，籤就會跳出來！也可以用手指上下滑動籤筒。', en: 'Shake your phone like a stick cup and a stick will jump out! You can also swipe the cup up and down.', ja: 'おみくじ筒みたいにスマホを振ると、籤が飛び出すよ！指で筒を上下にスワイプしてもOK。', ko: '산통처럼 휴대폰을 흔들면 산가지가 튀어나와요! 손가락으로 통을 위아래로 밀어도 돼요.', vi: 'Lắc điện thoại như lắc ống xăm là que xăm sẽ nhảy ra! Hoặc dùng ngón tay vuốt ống xăm lên xuống.', th: 'เขย่าโทรศัพท์เหมือนเขย่ากระบอก ไม้เซียมซีจะเด้งออกมา! หรือใช้นิ้วปัดกระบอกขึ้นลง' },
    tipShakeT: { zh: '求籤小撇步：直接搖手機！', en: 'Tip: just use your phone!', ja: 'コツ：スマホを振るだけ！', ko: '팁: 휴대폰을 흔들기만 하면 돼요!', vi: 'Mẹo: cứ lắc điện thoại là được!', th: 'เคล็ดลับ: เขย่าโทรศัพท์ได้เลย!' },
    tipShake: { zh: '接下來擲筊、搖籤都可以直接用手機：擲筊時把手機輕輕往上一甩，搖籤時像搖籤筒一樣搖一搖。', en: 'From here on you can throw the blocks and shake the sticks with your phone: flick it up lightly to throw the blocks, and shake it like a stick cup to draw a stick.', ja: 'この先の擲筊と搖籤はスマホでOK。擲筊は軽く上に振り、搖籤はおみくじ筒のように振ってね。', ko: '이제 자오베이와 산가지 모두 휴대폰으로 할 수 있어요. 자오베이는 위로 살짝 튕기듯, 산가지는 산통처럼 흔들어요.', vi: 'Từ giờ xin keo và rút xăm đều làm bằng điện thoại: xin keo thì hất nhẹ điện thoại lên, rút xăm thì lắc như lắc ống xăm.', th: 'จากนี้โยนไม้ปวยและเขย่าเซียมซีด้วยโทรศัพท์ได้เลย: โยนไม้ปวยให้สะบัดขึ้นเบา ๆ เขย่าเซียมซีให้เขย่าเหมือนกระบอก' },
    tipShakeAlt: { zh: '不想搖也沒關係，用手指滑也可以。', en: 'Prefer not to shake? Swiping with your finger works too.', ja: '振らなくても、指でスワイプしてもOK。', ko: '흔들기 싫다면 손가락으로 밀어도 돼요.', vi: 'Không muốn lắc cũng được, vuốt bằng ngón tay vẫn dùng được.', th: 'ไม่อยากเขย่าก็ใช้นิ้วปัดได้' },
    /* growing keepsake card (v33) */
    lcTake: { zh: '領取參拜紀念卡', en: 'Your keepsake card', ja: '参拝記念カードを受け取る', ko: '참배 기념 카드 받기', vi: 'Nhận thẻ kỷ niệm', th: 'รับการ์ดที่ระลึก' },
    lcTakeSub: { zh: '每到一站蓋章，卡片就會長出新的圖案；走完全程，就是一張完整的龍山寺。', en: 'Every stamp adds a new picture to the card — finish the route to complete Lungshan Temple.', ja: 'スタンプを押すたびに絵が増え、全部回ると龍山寺の絵が完成します。', ko: '도장을 찍을 때마다 카드에 그림이 하나씩 생겨요. 끝까지 돌면 룽산사가 완성돼요.', vi: 'Mỗi trạm đóng dấu, thẻ sẽ hiện thêm hoạ tiết mới; đi hết hành trình là có trọn bức Long Sơn Tự.', th: 'ประทับตราแต่ละจุด การ์ดจะมีลวดลายใหม่ เดินครบเส้นทางจะได้ภาพวัดหลงซานที่สมบูรณ์' },
    lcGo: { zh: '開始參拜', en: 'Start', ja: 'はじめる', ko: '시작하기', vi: 'Bắt đầu', th: 'เริ่มเลย' },
    lcStamped: { zh: '第 {n} 站・{p} 蓋章完成', en: 'Stop {n} · {p} stamped', ja: '{n}か所目・{p} 押印完了', ko: '{n}번째 · {p} 도장 완료', vi: 'Trạm {n} · {p} đã đóng dấu', th: 'จุดที่ {n} · {p} ประทับตราแล้ว' },
    lcNew: { zh: '紀念卡出現了新的圖案！', en: 'A new picture appeared on your card!', ja: 'カードに新しい絵が現れました！', ko: '카드에 새 그림이 나타났어요!', vi: 'Thẻ kỷ niệm vừa hiện thêm hoạ tiết mới!', th: 'การ์ดมีลวดลายใหม่ปรากฏขึ้น!' },
    lcDone: { zh: '紀念卡完成了！', en: 'Your keepsake card is complete!', ja: '記念カードが完成しました！', ko: '기념 카드가 완성됐어요!', vi: 'Thẻ kỷ niệm đã hoàn chỉnh!', th: 'การ์ดที่ระลึกเสร็จสมบูรณ์!' },
    lcFlip: { zh: '點卡片看背面', en: 'Tap the card to see the back', ja: 'カードをタップで裏面', ko: '카드를 누르면 뒷면', vi: 'Chạm vào thẻ để xem mặt sau', th: 'แตะการ์ดเพื่อดูด้านหลัง' },
    lcGoOn: { zh: '繼續參拜', en: 'Continue', ja: '続ける', ko: '계속하기', vi: 'Tiếp tục', th: 'ไปต่อ' },
    lcGrow: { zh: '已蓋 {n}/{m} 章・每蓋一章，卡片就多一個圖案', en: '{n}/{m} stamped · every stamp adds a picture', ja: '{n}/{m} 押印・押すたびに絵が増えます', ko: '{n}/{m} 도장 · 도장마다 그림이 늘어요', vi: 'Đã đóng {n}/{m} dấu · mỗi dấu thêm một hoạ tiết', th: 'ประทับแล้ว {n}/{m} · ทุกตราเพิ่มลวดลาย' },
    /* keepsake card (poster when every stop is done) */
    keepTitle: { zh: '艋舺龍山寺・參拜紀念', en: 'Bangka Lungshan Temple · Visit keepsake', ja: '艋舺龍山寺・参拝記念', ko: '맹갑 룽산사 · 참배 기념', vi: 'Chùa Long Sơn Manh Giáp · Kỷ niệm viếng chùa', th: 'วัดหลงซานเมิ่งเจี่ย · ที่ระลึกการไหว้' },
    keepStops: { zh: '完成 {n} 站', en: '{n} stops completed', ja: '{n}か所 達成', ko: '{n}곳 완료', vi: 'Hoàn thành {n} trạm', th: 'ครบ {n} จุด' },
    keepSave: { zh: '儲存紀念卡', en: 'Save keepsake card', ja: '記念カードを保存', ko: '기념 카드 저장', vi: 'Lưu thẻ kỷ niệm', th: 'บันทึกการ์ดที่ระลึก' },
    keepHold: { zh: '長按圖片即可儲存', en: 'Press and hold the picture to save it', ja: '画像を長押しで保存', ko: '이미지를 길게 눌러 저장', vi: 'Nhấn giữ ảnh để lưu', th: 'กดค้างที่รูปเพื่อบันทึก' },
    keepLock: { zh: '集滿 {n} 站，就能解鎖紀念卡', en: 'Collect all {n} stamps to unlock the keepsake card', ja: '{n}か所すべて集めると記念カードが開きます', ko: '{n}곳을 모두 모으면 기념 카드가 열려요', vi: 'Đủ {n} trạm sẽ mở khóa thẻ kỷ niệm', th: 'สะสมครบ {n} จุดเพื่อปลดล็อกการ์ดที่ระลึก' },
    /* video */
    vSkip: { zh: '跳過', en: 'Skip', ja: 'スキップ', ko: '건너뛰기', vi: 'Bỏ qua', th: 'ข้าม' },
    vReplay: { zh: '再看一次', en: 'Watch again', ja: 'もう一度', ko: '다시 보기', vi: 'Xem lại', th: 'ดูอีกครั้ง' },
    vGo: { zh: '開始我的路線', en: 'Start my route', ja: 'ルートを始める', ko: '내 코스 시작', vi: 'Bắt đầu lộ trình', th: 'เริ่มเส้นทาง' },
    vWatch: { zh: '看參拜教學影片', en: 'Watch the how-to-pray video', ja: '参拝ガイド動画を見る', ko: '참배 안내 영상 보기', vi: 'Xem video hướng dẫn bái lễ', th: 'ดูวิดีโอวิธีไหว้' },
    vPlay: { zh: '播放', en: 'Play', ja: '再生', ko: '재생', vi: 'Phát', th: 'เล่น' },
    vPause: { zh: '暫停', en: 'Pause', ja: '一時停止', ko: '일시정지', vi: 'Tạm dừng', th: 'หยุด' }
  };
  for (const k in add) for (const l in add[k]) { L.t[l] = L.t[l] || {}; L.t[l][k] = add[k][l]; }

  /* ---------- how-to-pray video: localized text laid over the English captions ---------- */
  const T6 = (zh, en, ja, ko, vi, th) => ({ zh, en, ja, ko, vi, th });
  L.howto = {
    src: 'v/howto.mp4?v=2', poster: 'v/poster.jpg?v=2', music: 'v/howto_music.mp3', target: 60, dur: 93.46, introEnd: 4.1, outroStart: 89.1,
    title: T6('參拜教學', 'How to Pray', '参拝ガイド', '참배 안내', 'Cách bái lễ', 'วิธีไหว้'),
    steps: T6('5 個步驟', '5 steps', '5ステップ', '5단계', '5 bước', '5 ขั้นตอน'),
    thanks: T6('感謝參拜！', 'Thank you!', 'ありがとう！', '감사합니다!', 'Cảm ơn bạn!', 'ขอบคุณ!'),
    temple: T6('艋舺龍山寺', 'Lungshan Temple', '艋舺龍山寺', '룽산사', 'Chùa Long Sơn', 'วัดหลงซาน'),
    pill: T6('第 {n} 步', 'STEP {n}', 'ステップ {n}', '{n}단계', 'BƯỚC {n}', 'ขั้นที่ {n}'),
    route: T6('{r}路線', '{r} route', '{r}ルート', '{r} 코스', 'Lộ trình {r}', 'เส้นทาง{r}'),
    stepTitles: [
      T6('由龍門進入', 'Dragon Gate', '龍門から入る', '용문으로 입장', 'Vào Long Môn', 'ประตูมังกร'),
      T6('怎麼拜', 'How to Pray', '拝み方', '참배 방법', 'Cách khấn vái', 'วิธีไหว้'),
      T6('參拜順序', 'Order of Worship', '参拝の順番', '참배 순서', 'Thứ tự bái lễ', 'ลำดับการไหว้'),
      T6('過爐', 'Guolu', '炉にかざす', '과로', 'Hơ qua lư', 'ผ่านกระถางธูป'),
      T6('由虎門離開', 'Tiger Gate', '虎門から出る', '호문으로 퇴장', 'Ra Hổ Môn', 'ประตูเสือ')
    ],
    /* [from, to, step, caption, route-specific line (optional)] — times in seconds */
    cues: [
      [4.1, 9.8, 1, T6('從右手邊的龍門進入', 'Enter through the Dragon Gate on the right', '右手の龍門から入る', '오른쪽 용문으로 들어가요', 'Vào bằng Long Môn bên phải', 'เข้าทางประตูมังกรด้านขวา')],
      [9.8, 13.6, 1, T6('在洗果台清洗供品', 'Rinse your offerings', '洗果台で供物を洗う', '세과대에서 공양물을 씻어요', 'Rửa lễ vật ở bồn rửa', 'ล้างของไหว้ที่อ่างล้าง'), 'offers'],
      [13.6, 16.4, 1, T6('拿一個供盤，擺好供品', 'Take a tray and set your offerings on it', '供え盆に供物を並べる', '쟁반에 공양물을 올려요', 'Lấy khay, bày lễ vật lên', 'หยิบถาดแล้ววางของไหว้')],
      [16.4, 18.9, 1, T6('從龍門走進廟裡', 'Now go in through the Dragon Gate', '龍門をくぐって境内へ', '용문을 지나 안으로', 'Đi vào qua Long Môn', 'เดินเข้าทางประตูมังกร')],
      [18.9, 23.1, 2, T6('雙手合十，靜下心來', 'Palms together, calm your mind', '手を合わせ、心を静める', '두 손을 모으고 마음을 가라앉혀요', 'Chắp tay, tĩnh tâm', 'พนมมือ ทำใจให้สงบ')],
      [23.1, 28.9, 2, T6('向神明說姓名、生日、住址和心願', 'Tell the deity your name, birthday, address and wish', '名前・誕生日・住所と願いを伝える', '이름·생일·주소와 소원을 아뢰요', 'Thưa tên, ngày sinh, địa chỉ và mong ước', 'บอกชื่อ วันเกิด ที่อยู่ และคำขอ'), 'wish'],
      [28.9, 33.1, 3, T6('第一位：觀世音菩薩', 'First: Guanyin', 'まず観世音菩薩', '먼저 관세음보살', 'Đầu tiên: Quan Âm', 'องค์แรก: กวนอิม')],
      [33.1, 36.25, 3, T6('再拜文殊菩薩', 'Then: Manjushri', '次に文殊菩薩', '이어서 문수보살', 'Tiếp: Văn Thù Bồ Tát', 'ต่อด้วย: พระมัญชุศรี'), 'manju'],
      [36.25, 39.4, 3, T6('再拜普賢菩薩', 'Then: Samantabhadra', '次に普賢菩薩', '이어서 보현보살', 'Tiếp: Phổ Hiền Bồ Tát', 'ต่อด้วย: พระสมันตภัทร')],
      [39.4, 41.9, 3, T6('轉身向外', 'Turn around', '振り返る', '뒤로 돌아요', 'Quay người ra ngoài', 'หันหลังกลับ')],
      [41.9, 45.75, 3, T6('面向天空，拜天公', 'Face the sky, pray to Tiangong', '天に向かい天公を拝む', '하늘을 향해 천공께', 'Hướng lên trời, lạy Thiên Công', 'หันสู่ฟ้า ไหว้เทียนกง')],
      [45.75, 49.6, 3, T6('到後殿，依序參拜', 'Rear Hall, in order', '後殿を順に参拝', '후전을 순서대로', 'Hậu điện, lễ theo thứ tự', 'วิหารหลัง ไหว้ตามลำดับ'), 'main'],
      [49.6, 55.75, 3, T6('華佗廳 → 太歲廳', 'Hua Tuo Hall → Taisui Hall', '華佗庁 → 太歳庁', '화타청 → 태세청', 'Sảnh Hoa Đà → Sảnh Thái Tuế', 'ห้องฮัวโต๋ → ห้องไท่ส่วย')],
      [55.75, 59.4, 3, T6('有特別的心願？繞完一圈再細說', 'Special prayer? Do it after the circuit', '特別な願いは一巡してから', '특별한 소원은 한 바퀴 돈 뒤에', 'Có điều cầu riêng? Lễ hết một vòng rồi thưa kỹ', 'มีคำขอพิเศษ? ไหว้ครบรอบก่อน'), 'special'],
      [59.4, 63.0, 4, T6('請了紅線或香火袋？', 'Red thread or incense bag?', '赤い糸や香火袋を受けたら', '붉은 실이나 향화대를 받았다면', 'Xin chỉ đỏ hay túi hương?', 'ได้ด้ายแดงหรือถุงหอม?'), 'item'],
      [63.0, 65.9, 4, T6('先向神明稟告', 'Tell the deity your request', 'まず神様に報告', '먼저 신께 아뢰요', 'Thưa với thần trước', 'บอกเทพเจ้าก่อน')],
      [65.9, 68.75, 4, T6('拿到觀音爐上方', 'Hold it above the Guanyin censer', '観音炉の上にかざす', '관음로 위로 들어요', 'Cầm lên phía trên lư Quan Âm', 'ยกขึ้นเหนือกระถางกวนอิม')],
      [68.75, 76.9, 4, T6('順時針繞三圈', 'Circle clockwise × 3', '時計回りに三周', '시계 방향으로 세 바퀴', 'Quơ thuận chiều × 3 vòng', 'วนตามเข็มนาฬิกา × 3')],
      [76.9, 80.0, 5, T6('由左側的虎門離開', 'Exit through the Tiger Gate', '左の虎門から出る', '왼쪽 호문으로 나가요', 'Ra bằng Hổ Môn bên trái', 'ออกทางประตูเสือด้านซ้าย')],
      [80.0, 84.5, 5, T6('把煩惱留下', 'Leave misfortune behind', '厄はここに置いて', '액운은 두고 가요', 'Để lại điều xui', 'ทิ้งเรื่องร้ายไว้')],
      [84.5, 89.1, 5, T6('把好運帶回家', 'Take good fortune home', '福を持ち帰る', '복을 가지고 가요', 'Mang may mắn về nhà', 'พาโชคดีกลับบ้าน')]
    ],
    /* route-specific second lines */
    extra: {
      wish: {
        money: T6('例：事業順利、財源廣進', 'e.g. a thriving career and steady income', '例：仕事運・金運アップ', '예: 사업 번창, 재물운', 'VD: sự nghiệp thuận lợi, tài lộc dồi dào', 'เช่น การงานรุ่งเรือง เงินทองไหลมา'),
        love: T6('例：遇見對的人、感情順利', 'e.g. meeting the right person', '例：良い出会い・恋愛成就', '예: 좋은 인연을 만나기', 'VD: gặp đúng người, tình cảm êm ấm', 'เช่น เจอคนที่ใช่'),
        study: T6('例：考試順利、金榜題名', 'e.g. passing your exams', '例：試験合格', '예: 시험 합격', 'VD: thi cử đỗ đạt', 'เช่น สอบผ่าน'),
        all: T6('例：全家平安健康', 'e.g. health and peace for the family', '例：家内安全・健康', '예: 가족의 평안과 건강', 'VD: cả nhà bình an, mạnh khỏe', 'เช่น ครอบครัวสุขภาพดี')
      },
      manju: { study: T6('★ 學業路線：向文殊菩薩求智慧', '★ Study route: ask Manjushri for wisdom', '★ 学業ルート：文殊菩薩に知恵を', '★ 학업 코스: 문수보살께 지혜를', '★ Lộ trình học hành: cầu trí tuệ', '★ เส้นทางการเรียน: ขอปัญญา') },
      main: {
        money: T6('★ 你的第 4 站：關聖帝君殿（武財神）', '★ Your stop 4: Guan Gong, god of wealth', '★ 第4か所：関聖帝君殿（武財神）', '★ 4번째: 관성제군전(무재신)', '★ Trạm 4: Quan Thánh Đế Quân (Võ Tài Thần)', '★ จุดที่ 4: วิหารกวนอู (เทพแห่งโชคลาภ)'),
        love: T6('★ 你的第 4 站：月老廳', '★ Your stop 4: Yue Lao', '★ 第4か所：月老庁', '★ 4번째: 월로청', '★ Trạm 4: Nguyệt Lão', '★ จุดที่ 4: เยวี่ยเหลา'),
        study: T6('★ 你的第 4 站：文昌帝君殿', '★ Your stop 4: Wenchang Hall', '★ 第4か所：文昌帝君殿', '★ 4번째: 문창제군전', '★ Trạm 4: Văn Xương Đế Quân', '★ จุดที่ 4: วิหารเหวินชาง')
      },
      special: {
        money: T6('第 5 站就在關聖帝君殿旁抽關帝籤', 'Stop 5: a Guan Gong fortune, right by his hall', '第5か所はそのそばで関帝籤', '5번째: 바로 옆에서 관제첨', 'Trạm 5: rút xăm Quan Thánh ngay cạnh điện', 'จุดที่ 5: เซียมซีกวนอูข้างวิหาร'),
        love: T6('繞完一圈再到月老廳擲筊求紅線', 'Then ask Yue Lao for a red thread', 'その後、月老庁で赤い糸を', '그다음 월로청에서 붉은 실을', 'Rồi đến Nguyệt Lão xin chỉ đỏ', 'แล้วไปขอด้ายแดงที่เยวี่ยเหลา'),
        study: T6('第 5 站到三川殿抽觀音籤', 'Stop 5: draw a Guanyin fortune', '第5か所で観音籤を', '5번째: 관음첨 뽑기', 'Trạm 5: rút xăm Quan Âm', 'จุดที่ 5: เซียมซีกวนอิม')
      },
      item: {
        money: T6('★ 第 7 站請平安符（錢母）', '★ Stop 7: an amulet or lucky coin', '★ 第7か所でお守り（銭母）', '★ 7번째: 부적(전모)', '★ Trạm 7: bùa / đồng tiền may mắn', '★ จุดที่ 7: เครื่องราง/เหรียญนำโชค'),
        love: T6('★ 紅線＋第 7 站的平安符一起過爐', '★ Red thread + your amulet together', '★ 赤い糸とお守りを一緒に', '★ 붉은 실과 부적을 함께', '★ Chỉ đỏ + bùa ở trạm 7 cùng hơ', '★ ด้ายแดงกับเครื่องรางพร้อมกัน'),
        study: T6('★ 第 7 站請平安符（文昌筆）', '★ Stop 7: an amulet or Wenchang pen', '★ 第7か所でお守り（文昌筆）', '★ 7번째: 부적(문창필)', '★ Trạm 7: bùa / bút Văn Xương', '★ จุดที่ 7: เครื่องราง/ปากกาเหวินชาง'),
        all: T6('★ 請了平安符，最後一起過爐', '★ Get an amulet, then pass it over the burner', '★ お守りを受けたら最後に炉へ', '★ 부적을 받고 마지막에 과로', '★ Thỉnh bùa rồi hơ qua lư ở cuối', '★ รับเครื่องรางแล้วผ่านกระถางตอนท้าย')
      }
    }
  };
})();

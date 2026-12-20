// 2027 瑞士＋意大利 17日鐵道之旅 — 行程資料檔（2026/12/19 瑞士全段定案）
// 日後修改行程、加餐廳或加酒店資料，直接編輯呢個檔案就得！

window.TRIP_DATA = {
  lastUpdated: '2026.12.19 · 周杰倫MV朝聖線',
  tripStartISO: '2027-03-25T00:45:00+08:00',

  stays: [
    { id: 'grindelwald', name: '格林德瓦', en: 'Grindelwald', country: 'CH', nights: 3, dates: '3/25 – 3/28', startDay: 1, x: 155, y: 118, highlight: '黃金列車入谷、少女峰、First 懸崖步道＆冬季雪橇／飛索、布里恩茨湖遊船＆《愛的迫降》碼頭', tip: '揀火車站周邊（Dorfstrasse 主街）最方便去 Coop 同搭 First 纜車，或揀 Terminal 隔離直上少女峰；務必揀「South / Eiger View」' },
    { id: 'zermatt', name: '策馬特', en: 'Zermatt', country: 'CH', nights: 2, dates: '3/28 – 3/30', startDay: 4, x: 245, y: 148, highlight: '馬特洪峰日照金山、Gornergrat、冰川天堂（3/30 上晝可補景，13:37 先出發去庫爾！）', tip: '無車小鎮，大部分酒店提供免費電動車車站接送（提早 email 預約）；想喺房睇日照金山必揀 Matterhorn View' },
    { id: 'chur', name: '庫爾', en: 'Chur', country: 'CH', nights: 1, dates: '3/30 – 3/31', startDay: 6, x: 355, y: 110, highlight: '3/31 朝早 08:17 搭伯連納景觀列車跨國入意大利最佳接駁點、瑞士最古老古城', tip: '過境 1 晚（18:22 到、翌朝 08:17 早車），首選火車站步行 5–8 分鐘內酒店' },
    { id: 'milan', name: '米蘭', en: 'Milan', country: 'IT', nights: 2, dates: '3/31 – 4/02', startDay: 7, x: 445, y: 135, highlight: '伯連納線入意大利首站；4/01 大教堂登頂、🎬《米蘭的小鐵匠》、《最後的晚餐》／購物', tip: '短留 2 晚住 Milano Centrale 西面／南面光猛區最慳搬喼時間，地鐵 4 站到大教堂' },
    { id: 'venice', name: '威尼斯', en: 'Venice', country: 'IT', nights: 3, dates: '4/02 – 4/05', startDay: 9, x: 555, y: 108, highlight: 'Day 9 可順遊維羅納；聖馬可廣場清晨 🎬《黑色毛衣》《四面楚歌》、貢多拉、4/04 跳島彩色島', tip: '最大避坑＝避免抬大喼上落多條石橋！首選車站出門「零過橋」或碼頭旁本島酒店' },
    { id: 'florence', name: '佛羅倫斯', en: 'Florence', country: 'IT', nights: 2, dates: '4/05 – 4/07', startDay: 12, x: 650, y: 142, highlight: '4/05 🎬《算什麼男人》老橋下午順光＆米開朗基羅廣場日落；4/06 百花大教堂、烏菲茲／大衛像', tip: '住 Firenze S.M.N. 火車站至百花大教堂之間，拖行李 5 分鐘到，步行去景點均約 10 分鐘內' },
    { id: 'rome', name: '羅馬', en: 'Rome', country: 'IT', nights: 3, dates: '4/07 – 4/10', startDay: 14, x: 755, y: 162, highlight: '🎬《以父之名》永恆之城：4/07 市中心；4/08 鬥獸場＋古羅馬廣場；4/09 梵蒂岡＋聖天使橋黃昏', tip: '避開正貼住 Termini 車站邊緣較雜小巷！首選 Via Nazionale / Repubblica / Monti 區或萬神殿一帶' }
  ],

  jayChouSpots: [
    { city: '米蘭 Milan', timing: 'Day 7 傍晚 / Day 8', songs: '《米蘭的小鐵匠》(2002)', detail: '米蘭大教堂（Duomo）＆大教堂廣場（歌名同背景取景地，去廣場影相＋聽歌感受氛圍最正）', day: 8, map: 'Piazza del Duomo Milan' },
    { city: '維羅納 Verona', timing: 'Day 9 中途順停 3–4h！', songs: '《算什麼男人》(2014)', detail: '正喺米蘭→威尼斯高鐵正中間！打卡茱麗葉故居陽台＆周董親手解鎖「愛情鎖牆」、佩特拉橋、老城堡紅磚橋', day: 9, map: 'Casa di Giulietta Verona' },
    { city: '威尼斯 Venice', timing: 'Day 9 – Day 11', songs: '《黑色毛衣》《四面楚歌》《逆鱗》《竊愛》', detail: '聖馬可廣場＆總督宮拱廊（清晨 07:30–08:30 影空鏡＆牽周迅奔跑位）、大運河貢多拉＆手工面具店', day: 10, map: 'Piazza San Marco Venice' },
    { city: '佛羅倫斯 Florence', timing: 'Day 12 – Day 13', songs: '《算什麼男人》(2014) ＋ IG 同款', detail: '老橋（Ponte Vecchio）＆阿諾河畔（下午先係順光最靚！）、米開朗基羅廣場紅瓦＋百花圓頂日落全景', day: 12, map: 'Ponte Vecchio Florence' },
    { city: '羅馬 Rome', timing: 'Day 14 – Day 16', songs: '《以父之名》(2003)', detail: '永恆之城《教父》史詩氣場：行古羅馬廣場、鬥獸場、萬神殿石板街巷、聖天使橋黃昏剪影時戴耳機播呢首超正！', day: 14, map: 'Castel Sant Angelo Rome' }
  ],

  hotelsByCity: [
    {
      cityId: 'grindelwald',
      cityName: '格林德瓦 Grindelwald',
      country: 'CH',
      nights: '3 晚（3/25 四 – 3/28 日）',
      priceUnit: '/ 3晚連稅費',
      budgetLabel: '實查有房 · 6 Airbnb ＋ 4 酒店',
      urgency: '🔥 頭 3 晚優先鎖定 · 撞正復活節',
      areaTip: '揀 Grindelwald 火車站周邊（Dorfstrasse 主街）最方便去 Coop、食飯同搭 First 纜車；或揀 Grindelwald Terminal 隔離方便搭艾格快線上少女峰。訂房務必確認寫明「South / Eiger View（望艾格峰）」。',
      extraTip: '揀樓小提示：3/26 係 Good Friday，如揀 Airbnb 記得 3/25（四）19:00 前去主街 Coop 買定 3/26 食材！酒店總價已計埋當地旅遊稅約 HKD 284。',
      hotels: [
        // 🏡 Airbnb 整間公寓（6 間實查）
        {
          id: 'ab-jungfrau', kind: 'airbnb', name: 'JUNGFRAU 市中心公寓', tag: '性價比之王', tier: '🏡 Airbnb 公寓',
          priceNum: 4767, priceText: 'HKD 4,767', rating: '4.94★ (315)', cancel: '2027/02/23 前免費取消',
          desc: '市中心近火車站／纜車／餐廳、有廚房、可寄放行李、超讚房東（連服務費＋清潔費）',
          directUrl: 'https://www.airbnb.com.hk/rooms/28321480?adults=2&check_in=2027-03-25&check_out=2027-03-28&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Grindelwald Station Switzerland'
        },
        {
          id: 'ab-quiet-eiger', kind: 'airbnb', name: '寧靜艾格峰單間公寓', tag: '5.0★ 滿分', tier: '🏡 Airbnb 公寓',
          priceNum: 5439, priceText: 'HKD 5,439', rating: '5.0★', cancel: '2027/03/20 前免費取消',
          desc: '望艾格峰景、環境清幽、一房一廳（連服務費＋清潔費，取消期限好鬆）',
          directUrl: 'https://www.airbnb.com.hk/rooms/1658626307482012621?adults=2&check_in=2027-03-25&check_out=2027-03-28&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Grindelwald Switzerland'
        },
        {
          id: 'ab-neuenhaus', kind: 'airbnb', name: 'Chalet Neuenhaus「城市」公寓', tag: '最實用', tier: '🏡 Airbnb 公寓',
          priceNum: 6583, priceText: 'HKD 6,583', rating: '4.97★ (308)', cancel: '2027/02/23 前免費取消',
          desc: '前 10% 旅客最愛、近 Coop 超市及餐廳、有廚房＋洗衣機及乾衣機',
          directUrl: 'https://www.airbnb.com.hk/rooms/53092267?adults=2&check_in=2027-03-25&check_out=2027-03-28&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Coop Supermarkt Grindelwald'
        },
        {
          id: 'ab-penthouse', kind: 'airbnb', name: '頂樓景觀公寓', tag: '景觀控首選', tier: '🏡 Airbnb 公寓',
          priceNum: 7037, priceText: 'HKD 7,037', rating: '4.92★ (126)', cancel: '2027/02/23 前免費取消',
          desc: '一房一廳、私人露台直望艾格峰北壁、有廚房、超讚房東',
          directUrl: 'https://www.airbnb.com.hk/rooms/781073833041943820?adults=2&check_in=2027-03-25&check_out=2027-03-28&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Grindelwald Switzerland'
        },
        {
          id: 'ab-eigerview1', kind: 'airbnb', name: 'Eiger View 1', tag: '可寄放行李', tier: '🏡 Airbnb 公寓',
          priceNum: 7222, priceText: 'HKD 7,222', rating: '4.97★ (34)', cancel: '2027/03/11 前免費取消',
          desc: '艾格峰景觀、位置方便、可寄放行李、超讚房東',
          directUrl: 'https://www.airbnb.com.hk/rooms/1687548892131886590?adults=2&check_in=2027-03-25&check_out=2027-03-28&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Grindelwald Switzerland'
        },
        {
          id: 'ab-edelweiss', kind: 'airbnb', name: 'Edelweiss 小屋 2 人公寓', tag: '超平備選', tier: '🏡 Airbnb 公寓',
          priceNum: 4059, priceText: 'HKD 4,059', rating: '4.96★ (201)', cancel: '訂房前確認條款',
          desc: '整間一房公寓、高口碑平價選擇（3 晚連費最低價）',
          directUrl: 'https://www.airbnb.com.hk/rooms/2370171?adults=2&check_in=2027-03-25&check_out=2027-03-28&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Grindelwald Switzerland'
        },
        // 🏨 實查酒店（4 間）
        {
          id: 'ht-tschuggen', kind: 'hotel', name: 'Hotel Tschuggen (2★)', tag: '最抵艾格峰景', tier: '🏨 實查酒店',
          priceNum: 5793, priceText: 'HKD 5,793', priceSub: '艾格峰景（普通房 HKD 5,102）', rating: '4.6/5 (688)',
          breakfast: '包自助早餐', cancel: '2027/03/11 前免費取消',
          desc: 'Dorfstrasse 主街、行 350m 到火車站及 First 纜車、送小鎮泳池／溜冰場入場',
          directUrl: 'https://jungfrauregion.swisshotels.com/en/hotels/bernese-oberland/grindelwald/hotel-tschuggen?currency=CHF',
          directLabel: '瑞士旅遊局官網', map: 'Hotel Tschuggen Grindelwald'
        },
        {
          id: 'ht-eigerlodge', kind: 'hotel', name: 'Eiger Lodge Chic (2★ Sup)', tag: '上少女峰最爽', tier: '🏨 實查酒店',
          priceNum: 6156, priceText: 'HKD 6,156', priceSub: 'CHF 677.20 全包（露台房加約 HKD 550）', rating: '2★ Superior',
          breakfast: '包早餐', cancel: '2027/03/21 前免費取消',
          desc: '正喺 Grindelwald Terminal 艾格快線纜車站隔離、設計新淨',
          directUrl: 'https://www.eigerlodge.ch/en/',
          directLabel: 'Eiger Lodge 官網', map: 'Eiger Lodge Grindelwald'
        },
        {
          id: 'ht-bernerhof', kind: 'hotel', name: 'Hotel Bernerhof (3★)', tag: '老牌主街三星', tier: '🏨 實查酒店',
          priceNum: 7157, priceText: 'HKD 7,157', priceSub: '免費取消（不可退改艾格小景 HKD 6,572）', rating: '4.5/5 (1,005)',
          breakfast: '包自助早餐', cancel: '2027/03/11 前免費取消',
          desc: '老牌主街三星酒店、行幾分鐘到火車站，口碑穩定',
          directUrl: 'https://jungfrauregion.swisshotels.com/en/hotels/bernese-oberland/grindelwald/hotel-bernerhof?currency=CHF',
          directLabel: '瑞士旅遊局官網', map: 'Hotel Bernerhof Grindelwald'
        },
        {
          id: 'ht-cabana', kind: 'hotel', name: 'Hotel Cabana (3★)', tag: '取消最寬鬆', tier: '🏨 實查酒店',
          priceNum: 7033, priceText: 'HKD 7,033', rating: '4.7/5 (462)',
          breakfast: '不包早餐', cancel: '入住當日前免費取消',
          desc: '行 400m 到火車站、取消條款極寬鬆',
          directUrl: 'https://jungfrauregion.swisshotels.com/en/hotels/bernese-oberland/grindelwald/hotel-cabana?currency=CHF',
          directLabel: '瑞士旅遊局官網', map: 'Hotel Cabana Grindelwald'
        },
        // ✨ 高預算蜜月升級參考（4 間）
        { id: 'h-sunstar', kind: 'upgrade', name: 'Sunstar Hotel Grindelwald', tier: '✨ 高預算升級參考', desc: 'First 纜車站對面，記得揀向南露台房望艾格峰', map: 'Sunstar Hotel Grindelwald' },
        { id: 'h-spinne', kind: 'upgrade', name: 'Hotel Spinne', tier: '✨ 高預算升級參考', desc: '車站行 5 分鐘，露天溫水無邊際池直望雪山', map: 'Hotel Spinne Grindelwald' },
        { id: 'h-belvedere', kind: 'upgrade', name: 'Belvedere Swiss Quality Hotel', tier: '✨ 高預算升級參考', desc: '露天鹽水按摩池直望艾格峰、提供免費車站接送', map: 'Belvedere Swiss Quality Hotel Grindelwald' },
        { id: 'h-glacier', kind: 'upgrade', name: 'Boutique Hotel Glacier', tier: '✨ 高預算升級參考', desc: '設計感強、餐廳口碑極出色', map: 'Boutique Hotel Glacier Grindelwald' }
      ]
    },
    {
      cityId: 'zermatt',
      cityName: '策馬特 Zermatt',
      country: 'CH',
      nights: '2 晚（3/28 日 – 3/30 二）',
      priceUnit: '/ 2晚',
      budgetLabel: '12/19 實查有房 · 5 Airbnb ＋ 4 酒店',
      urgency: '🔥 復活節＋滑雪尾季，極搶手',
      areaTip: '無車小鎮，大部分酒店提供免費電動車火車站接送（提早 email 預約）；想喺房睇日照金山必揀「Matterhorn View」房型。',
      extraTip: '旅遊稅貼士：策馬特旅遊稅（Kurtaxe）CHF 4/人/晚（2人2晚 = CHF 16 ≈ HKD 146），除標明已包外通常於現場另付；匯率按 1 CHF ≈ HKD 9.1 計。',
      hotels: [
        // 🏡 Airbnb（5 間實查）
        {
          id: 'zm-ab-darioli', kind: 'airbnb', name: '303 房間（Haus Darioli）', tag: '最抵包稅', tier: '🏡 Airbnb 公寓',
          priceNum: 4019, priceText: 'HKD 4,019', priceSub: '房東列明已包旅遊稅', rating: '4.91★ (306)', cancel: '2027/03/14 前免費取消',
          desc: '車站行 5 分鐘、班霍夫街旁、有𨋢、可寄存行李、望山景（無廚房）',
          directUrl: 'https://www.airbnb.com.hk/rooms/1221722932910774026?adults=2&check_in=2027-03-28&check_out=2027-03-30&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Haus Darioli Zermatt'
        },
        {
          id: 'zm-ab-studio', kind: 'airbnb', name: '馬特洪峰單間公寓 (Matterhorn Studio)', tag: '完整廚房', tier: '🏡 Airbnb 公寓',
          priceNum: 4307, priceText: 'HKD 4,307', priceSub: '+現場旅遊稅 CHF 16', rating: '4.83★ (586, 超讚)', cancel: '2027/02/26 前免費取消',
          desc: '車站行 8 分鐘、完整廚房；屋內唔見峰但大廈門口即望到馬特洪峰',
          directUrl: 'https://www.airbnb.com.hk/rooms/26047035?adults=2&check_in=2027-03-28&check_out=2027-03-30&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Zermatt Railway Station'
        },
        {
          id: 'zm-ab-olympia', kind: 'airbnb', name: 'Olympia Edelweiss Studio 1', tag: '露台望峰頂', tier: '🏡 Airbnb 公寓',
          priceNum: 4974, priceText: 'HKD 4,974', priceSub: '+現場旅遊稅 CHF 16', rating: '4.78★ (538, 超讚)', cancel: '2027/03/23 前免費取消',
          desc: '車站行 10 分鐘（或免費電巴）、露台望到馬特洪峰頂、迷你廚房、可寄存行李',
          directUrl: 'https://www.airbnb.com.hk/rooms/43402800?adults=2&check_in=2027-03-28&check_out=2027-03-30&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Zermatt Switzerland'
        },
        {
          id: 'zm-ab-bestview', kind: 'airbnb', name: '享有馬特洪峰壯麗景觀的舒適公寓', tag: '⭐ 最推薦', tier: '🏡 Airbnb 公寓',
          priceNum: 5226, priceText: 'HKD 5,226', priceSub: '+現場旅遊稅 CHF 16', rating: '4.89★ (111, 超讚)', cancel: '2027/02/26 前免費取消',
          desc: '平路行去車站、有𨋢、客廳＋睡房＋露台全部直望馬特洪峰、全套廚房連氣炸鍋！',
          directUrl: 'https://www.airbnb.com.hk/rooms/1391369096694316016?adults=2&check_in=2027-03-28&check_out=2027-03-30&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Zermatt Switzerland'
        },
        {
          id: 'zm-ab-edelweiss', kind: 'airbnb', name: '雪絨花工作室 (Edelweiss Studio)', tag: '廣角馬特洪峰', tier: '🏡 Airbnb 公寓',
          priceNum: 5550, priceText: 'HKD 5,550', priceSub: '+現場旅遊稅 CHF 16', rating: '4.93★ (298, 超讚)', cancel: '24h內免費；3/21前部分退',
          desc: '車站行 8 分鐘、有𨋢、私人露台廣角馬特洪峰景、高級廚房（取消較嚴）',
          directUrl: 'https://www.airbnb.com.hk/rooms/776165997480281566?adults=2&check_in=2027-03-28&check_out=2027-03-30&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Zermatt Switzerland'
        },
        // 🏨 策馬特官方旅遊網實時酒店（4 間）
        {
          id: 'zm-ht-antika', kind: 'hotel', name: 'Hotel Annex Antika (2★副館)', tag: '⭐ 性價比之王', tier: '🏨 實查酒店',
          priceNum: 4095, priceText: 'HKD 4,095', priceSub: 'CHF 450 (+稅)', rating: '包主館 3★ Spa',
          breakfast: '包自助早餐＋Spa／桑拿', cancel: '入住前 14 日免費取消',
          desc: '車站行 7–8 分鐘，房間喺地下無直望峰景，但包晒早餐同免費浸 3★ 主館 Spa 桑拿！',
          directUrl: 'https://zermatt.swiss/en/p/hotel-annex-antika-01tVj000004tBdHIAU?startDate=28.03.2027&endDate=30.03.2027&numberOfPersons=2',
          directLabel: '策馬特官網預訂', map: 'Hotel Antika Zermatt'
        },
        {
          id: 'zm-ht-bahnhof', kind: 'hotel', name: 'Hotel Bahnhof', tag: '⭐ 零拖喼首選', tier: '🏨 實查酒店',
          priceNum: 4823, priceText: 'HKD 4,823', priceSub: 'CHF 530（已包稅）', rating: '車站行 1–2 分鐘',
          breakfast: '無早餐（有共用廚房）', cancel: '入住前 14 日免費取消',
          desc: '車站行 1–2 分鐘即達、私人浴室、房型列明有馬特洪峰景！',
          directUrl: 'https://zermatt.swiss/en/p/hotel-bahnhof-01tVj000004t9gQIAQ?startDate=28.03.2027&endDate=30.03.2027&numberOfPersons=2',
          directLabel: '策馬特官網預訂', map: 'Hotel Bahnhof Zermatt'
        },
        {
          id: 'zm-ht-alphubel', kind: 'hotel', name: 'Hotel Alphubel (2★)', tag: '車站行 2 分鐘', tier: '🏨 實查酒店',
          priceNum: 5560, priceText: 'HKD 5,560', priceSub: 'CHF 611 (+稅)', rating: '4.2★',
          breakfast: '包早餐', cancel: '不可退款',
          desc: '車站行 2 分鐘、設向南露台，位置極近但注意不可退款',
          directUrl: 'https://zermatt.swiss/en/p/hotel-alphubel-01tVj000004t7g9IAA?startDate=28.03.2027&endDate=30.03.2027&numberOfPersons=2',
          directLabel: '策馬特官網預訂', map: 'Hotel Alphubel Zermatt'
        },
        {
          id: 'zm-ht-mparadise', kind: 'hotel', name: 'Hotel Mountain Paradise (3★)', tag: '4.8★ 高口碑', tier: '🏨 實查酒店',
          priceNum: 5606, priceText: 'HKD 5,606', priceSub: '北景 CHF 616｜馬特洪峰露台 CHF 792 (HKD 7,207)', rating: '4.8★',
          breakfast: '包早餐（峰景房）', cancel: '入住前 45 日免費取消',
          desc: '近冰川天堂纜車站（距火車站行 15–20 分鐘或免費電巴），口碑極高',
          directUrl: 'https://zermatt.swiss/en/p/hotel-mountain-paradise-01tVj000007A83VIAS?startDate=28.03.2027&endDate=30.03.2027&numberOfPersons=2',
          directLabel: '策馬特官網預訂', map: 'Hotel Mountain Paradise Zermatt'
        },
        // ✨ 高預算蜜月升級參考（4 間）
        { id: 'h-zermama', kind: 'upgrade', name: 'Hotel ZERMAMA', tier: '✨ 高預算升級參考', desc: '河畔精品酒店，露天按摩池望山景', map: 'Hotel ZERMAMA Zermatt' },
        { id: 'h-schweizerhof', kind: 'upgrade', name: 'Schweizerhof Zermatt', tier: '✨ 高預算升級參考', desc: '車站行 2 分鐘，早餐及 Spa 設施極佳', map: 'Schweizerhof Zermatt' },
        { id: 'h-beausite', kind: 'upgrade', name: 'BEAUSiTE Zermatt', tier: '✨ 高預算升級參考', desc: '無邊際泳池正對馬特洪峰，蜜月打卡一流', map: 'BEAUSiTE Zermatt' },
        { id: 'h-butterfly', kind: 'upgrade', name: 'Hotel Butterfly', tier: '✨ 高預算升級參考', desc: '火車站行 2 分鐘即達，老牌位置方便', map: 'Hotel Butterfly Zermatt' }
      ]
    },
    {
      cityId: 'chur',
      cityName: '庫爾 Chur',
      country: 'CH',
      nights: '1 晚（3/30 二 – 3/31 三）',
      priceUnit: '/ 1晚',
      budgetLabel: '12/19 實查有房 · 4 酒店 ＋ 2 Airbnb',
      urgency: '配合 3/31 朝早 08:17 伯連納早車',
      areaTip: '過境 1 晚（18:22 到、翌朝 08:17 搭伯連納早車），首選火車站步行 5–8 分鐘內＋包早餐或一早出門方便嘅酒店。',
      extraTip: '比價貼士：熱門 ABC Swiss Quality Hotel 當晚約 CHF 282（HKD 2,566）、Hotel Stern Chur 約 CHF 253.20（HKD 2,304），過境一晚性價比較低，以下 6 間實查抵住得多！',
      hotels: [
        {
          id: 'ch-ht-dreikoenige', kind: 'hotel', name: 'Hotel Drei Könige', tag: '⭐ 最抵連早餐', tier: '🏨 實查酒店',
          priceNum: 1684, priceText: 'HKD 1,684', priceSub: '連早餐 CHF 185｜淨房 CHF 155 (HKD 1,411) +CHF 5.2稅', rating: '4.2★ (3,516)',
          breakfast: '可選包早餐', cancel: '入住前 3 日 18:00 前免費取消',
          desc: '火車站步行 7 分鐘、獨立浴室，過境一晚性價比極高',
          directUrl: 'https://shop.churtourismus.ch/CHUR/ukv/house/TDS00020010390537318',
          directLabel: '庫爾官網預訂', map: 'Hotel Drei Könige Chur'
        },
        {
          id: 'ch-ht-franziskaner', kind: 'hotel', name: 'Franziskaner Hotel am Ochsenplatz', tag: '舊城包早餐', tier: '🏨 實查酒店',
          priceNum: 1602, priceText: 'HKD 1,602', priceSub: '標準 CHF 176｜不可退 CHF 168 (HKD 1,529) +稅', rating: '4.1★ (2,033)',
          breakfast: '已包早餐', cancel: '可選標準彈性價',
          desc: '車站行 8 分鐘（或搭 1 號巴士 2 分鐘）、獨立浴室',
          directUrl: 'https://shop.churtourismus.ch/CHUR/ukv/house/TDS00020010390537379',
          directLabel: '庫爾官網預訂', map: 'Franziskaner Hotel am Ochsenplatz Chur'
        },
        {
          id: 'ch-ht-freieck', kind: 'hotel', name: 'Ambiente Hotel Freieck AG', tag: '⭐ 高分穩陣', tier: '🏨 實查酒店',
          priceNum: 1729, priceText: 'HKD 1,729', priceSub: 'CHF 190 (+稅)', rating: '4.5★ (2,610)',
          breakfast: '已包早餐', cancel: '見官網條款',
          desc: '車站行 6–7 分鐘、獨立浴室、市中心極高口碑',
          directUrl: 'https://shop.churtourismus.ch/CHUR/ukv/house/TDS00020010350470082',
          directLabel: '庫爾官網預訂', map: 'Ambiente Hotel Freieck Chur'
        },
        {
          id: 'ch-ht-post', kind: 'hotel', name: 'Central Hotel Post (3★)', tag: '當日免費取消', tier: '🏨 實查酒店',
          priceNum: 1988, priceText: 'HKD 1,988', priceSub: '獨立浴 CHF 218.50｜共用浴 CHF 172.50 (HKD 1,570) 全包稅', rating: '4.4★ (2,968)',
          breakfast: '已包早餐＋VAT＋稅', cancel: '入住當日 16:00 前免費取消',
          desc: '車站行 7 分鐘、全包早餐同稅、取消條款極寬鬆',
          directUrl: 'https://shop.churtourismus.ch/CHUR/ukv/house/TDS00020010350470084',
          directLabel: '庫爾官網預訂', map: 'Central Hotel Post Chur'
        },
        {
          id: 'ch-ab-studio', kind: 'airbnb', name: 'Airbnb 庫爾獨立 Studio', tag: '4.89★ 超讚房東', tier: '🏡 Airbnb 公寓',
          priceNum: 1397, priceText: 'HKD 1,397', priceSub: '已包服務費', rating: '4.89★ (136, 超讚)', cancel: '2027/03/25 前免費取消',
          desc: '獨立套房連廚房、市中心區域，過境平靚正',
          directUrl: 'https://www.airbnb.com.hk/rooms/1280980542822055729?adults=2&check_in=2027-03-30&check_out=2027-03-31&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Chur Switzerland'
        },
        {
          id: 'ch-ab-station1m', kind: 'airbnb', name: 'Airbnb 車站 1 分鐘房間', tag: '最平過夜', tier: '🏡 Airbnb 房間',
          priceNum: 1109, priceText: 'HKD 1,109', priceSub: '已包服務費', rating: '4.54★ (736)', cancel: '免費取消',
          desc: '車站步行 1 分鐘、共用浴室、可寄存行李（純平價過夜之選）',
          directUrl: 'https://www.airbnb.com.hk/rooms/15643340?adults=2&check_in=2027-03-30&check_out=2027-03-31&currency=HKD',
          directLabel: '查看 Airbnb', map: 'Chur Railway Station'
        }
      ]
    },
    {
      cityId: 'milan',
      cityName: '米蘭 Milan',
      country: 'IT',
      nights: '2 晚（3/31 三 – 4/02 五）',
      urgency: '⏰ 12月尾–1月初鎖定免費取消房',
      areaTip: '短留 2 晚兼搭火車出入，住 Milano Centrale 中央車站（西面／南面光猛安全區）最慳搬喼時間，地鐵 4 站到大教堂。',
      hotels: [
        { id: 'h-iqmilan', name: 'iQ Hotel Milano', tier: '近車站超方便', desc: '車站行 3 分鐘，新淨安全高評分', map: 'iQ Hotel Milano' },
        { id: 'h-berna', name: 'Hotel Berna', tier: '近車站超方便', desc: '靜中帶旺，服務同早餐口碑佳', map: 'Hotel Berna Milan' },
        { id: 'h-spadari', name: 'Hotel Spadari Al Duomo', tier: '大教堂旁升級', desc: '步行 3 分鐘到米蘭大教堂與艾曼紐迴廊', map: 'Hotel Spadari Al Duomo Milan' },
        { id: 'h-giulia', name: 'Room Mate Collection Giulia', tier: '大教堂旁升級', desc: '設計感精品酒店，行 3 分鐘到大教堂', map: 'Room Mate Giulia Milan' }
      ]
    },
    {
      cityId: 'venice',
      cityName: '威尼斯本島 Venice',
      country: 'IT',
      nights: '3 晚（4/02 五 – 4/05 一）',
      urgency: '⏰ 「零過橋」房極搶手',
      areaTip: '強烈建議住本島！最大避坑位＝避免抬大喼上落多條石橋。出 Venezia Santa Lucia 火車站，首選「零過橋」或碼頭旁酒店。',
      hotels: [
        { id: 'h-nhvenice', name: 'NH Venezia Santa Lucia', tier: '出站「零過橋」極推', desc: '行 3 分鐘免過橋，部分房有大運河景', map: 'NH Venezia Santa Lucia' },
        { id: 'h-principe', name: 'Hotel Principe', tier: '出站「零過橋」極推', desc: '大運河邊免過橋，拖行李輕鬆到達', map: 'Hotel Principe Venice' },
        { id: 'h-venicetimes', name: 'The Venice Times Hotel', tier: '出站「零過橋」極推', desc: '行 3 分鐘免過橋，裝修現代新淨', map: 'The Venice Times Hotel' },
        { id: 'h-antiche', name: 'Hotel Antiche Figure', tier: '水都浪漫質感', desc: '只過一條 Scalzi 橋，高口碑精品酒店', map: 'Hotel Antiche Figure Venice' },
        { id: 'h-palazzov', name: 'Palazzo Veneziano', tier: '水都浪漫質感', desc: 'Dorsoduro 文青區碼頭旁，浪漫清幽', map: 'Palazzo Veneziano Venice' }
      ]
    },
    {
      cityId: 'florence',
      cityName: '佛羅倫斯 Florence',
      country: 'IT',
      nights: '2 晚（4/05 一 – 4/07 三）',
      urgency: '⏰ 12月尾–1月初鎖定',
      areaTip: '住 Firenze S.M.N. 火車站至百花大教堂之間，拖行李 5 分鐘到酒店，步行去主要景點均約 10 分鐘內。',
      hotels: [
        { id: 'h-market', name: 'The Market Urban Hotel', tier: '近車站／高性價比', desc: '車站行 5 分鐘、中央市場旁，設計現代', map: 'The Market Urban Hotel Florence' },
        { id: 'h-ambasciatori', name: 'c-hotels Ambasciatori', tier: '近車站／高性價比', desc: '正對火車站出口，交通極度方便', map: 'c-hotels Ambasciatori Florence' },
        { id: 'h-rivoli', name: 'Rivoli Boutique Hotel', tier: '浪漫精品升級', desc: '14 世紀修道院改建，設中庭花園', map: 'Rivoli Boutique Hotel Florence' },
        { id: 'h-orologio', name: "Hotel L'Orologio Florence", tier: '浪漫精品升級', desc: '正對新聖母瑪利亞廣場，鐘錶主題精品酒店', map: "Hotel L'Orologio Florence" }
      ]
    },
    {
      cityId: 'rome',
      cityName: '羅馬 Rome',
      country: 'IT',
      nights: '3 晚（4/07 三 – 4/10 六）',
      urgency: '⏰ 12月尾–1月初鎖定',
      areaTip: '避開正貼住 Termini 車站邊緣較雜小巷！首選 Via Nazionale / Repubblica / Monti 區（安全、行 10 分鐘到車站），或住萬神殿一帶（最後一日搭公價 €55 的士去機場）。',
      hotels: [
        { id: 'h-iqroma', name: 'iQ Hotel Roma', tier: '交通＋治安最平衡', desc: '歌劇院對面，現代新淨有天台，行 10 分鐘到 Termini', map: 'iQ Hotel Roma' },
        { id: 'h-artemide', name: 'Hotel Artemide', tier: '交通＋治安最平衡', desc: 'Via Nazionale 大街，口碑極高，送免費 Minibar＋天台餐廳', map: 'Hotel Artemide Rome' },
        { id: 'h-monti', name: 'DoubleTree by Hilton Rome Monti', tier: '文青／歷史中心浪漫', desc: '文青 Monti 區，近鬥獸場及車站', map: 'DoubleTree by Hilton Rome Monti' },
        { id: 'h-senato', name: 'Albergo del Senato', tier: '文青／歷史中心浪漫', desc: '正對萬神殿廣場，天台酒吧直望萬神殿圓頂', map: 'Albergo del Senato Rome' }
      ]
    }
  ],

  calendarAlerts: [
    { date: '3/26（五）', title: '耶穌受難日 Good Friday ＋ 遊船復航', region: '🇨🇭 瑞士', detail: '山地火車、纜車、餐廳照常營業，但普通超市可能休息或早關（記得 3/25 19:00 前去 Coop 買糧草）。布里恩茨湖 BLS 遊船亦剛好喺 3/26 復航！', day: 2 },
    { date: '3/28（日）', title: '復活節正日 ＋ 夏令時間 +1h', region: '🇪🇺 歐洲', detail: '當日凌晨 02:00 時鐘撥快 1 小時變 03:00（少瞓 1 小時）。安排輕鬆轉移去策馬特，記得提前訂復活節晚餐！', day: 4 },
    { date: '3/29（一）', title: '復活節星期一（First 冬季季尾）', region: '🇨🇭 瑞士', detail: '瓦萊州策馬特正值滑雪旺季，所有纜車、商店、餐廳照常營業；Grindelwald First 冬季季尾亦營運至 3/29。', day: 5 },
    { date: '4/04（日）', title: '4 月第一個星期日（免費博物館日）', region: '🇮🇹 意大利', detail: '羅馬鬥獸場、佛羅倫斯烏菲茲當日免費但人潮極誇張且不設預約。當日安排喺威尼斯跳島，完美避開！', day: 11 },
    { date: '4/05（一）', title: '意大利星期一博物館休館日', region: '🇮🇹 佛羅倫斯', detail: '烏菲茲美術館、學院美術館逢星期一休館。當日安排由威尼斯到達後逛戶外景點睇日落，4/06（二）先入館。', day: 12 },
    { date: '4/07（三）', title: '梵蒂岡星期三教宗公開接見', region: '🇻🇦 梵蒂岡', detail: '逢星期三早上聖伯多祿大殿通常不開放參觀。當日安排由佛羅倫斯落羅馬行市中心，梵蒂岡安排喺 4/09（五）。', day: 14 }
  ],

  days: [
    {
      day: 1, date: '3/25', weekday: '四', country: 'CH', city: '琉森 → 格林德瓦', shortCity: '琉森＋入谷',
      title: '香港 → 蘇黎世機場 →（順遊琉森）→ 格林德瓦（第 1 晚）',
      stay: '格林德瓦 Grindelwald（第 1 晚｜10 間實查見「精選住宿」）',
      alert: '落機切忌買限班次 Supersaver（怕航班 Delay 蝕飛），裝定 SBB App 開「EasyRide」配半價卡最安心！今晚必趕 19:00 前去主街 Coop 買聽日 Good Friday 補給。',
      plans: {
        labelA: '🅰️ Plan A：琉森半日遊 ＋ 黃金列車（首選）',
        labelB: '🅱️ Plan B：太攰／大雨直入格林德瓦',
        A: [
          { time: '07:25', title: '抵達蘇黎世機場（ZRH）＋ EasyRide 上車', desc: '入境拎行李約 45–60 分鐘（手提預放薄羽絨／頸巾，3 月尾約 3°C–10°C）。跟機場 Bahn / Railway 牌行 3 分鐘落火車站，開 SBB EasyRide 一滑即上車。', tags: ['交通', '半價卡'], map: 'Zurich Airport Railway Station' },
          { time: '08:45 → 09:49', title: 'IR70 直達琉森 ＋ 14 號月台寄放行李', desc: '直達火車每小時一班約 1h05m（或每 15–30 分鐘經 Zürich HB 轉一次）。落車行 2 分鐘去 14 號月台附近 SBB 自助 Locker（6 小時 CHF 5–16，XL 放得落 28–30 吋大喼，可拍信用卡；滿櫃可去 Travel Centre 人工寄存）。', tags: ['交通', '避坑貼士'], map: 'Lucerne Railway Station' },
          { time: '10:00 – 13:45', title: '琉森輕裝精華步行圈（全平路 3–4 小時）', desc: '卡貝爾木橋（Kapellbrücke）＆水塔 → 中世紀舊城壁畫街／天鵝廣場 → 垂死獅子像（Lion Monument）→ 琉森湖畔午餐＋買 Läderach 朱古力。', tags: ['景點', '美食推薦', '拍照點'], map: 'Kapellbrücke Lucerne' },
          { time: '14:06（最遲 15:06）', title: '黃金列車（右邊位）→ BOB 分體火車入格林德瓦', desc: '搭 Luzern–Interlaken Express（逢 xx:06 開，坐面對車頭右邊窗口位睇龍疆湖＋布里恩茨湖！）→ Interlaken Ost 轉 BOB 藍黃色火車。⚠️ 超大避坑：火車半路會分體，上車前必須認住車門電子牌寫「Grindelwald」先上，勿誤上 Lauterbrunnen 車廂！約 16:40 / 17:40 抵埗。', tags: ['景觀列車', '避坑貼士'], map: 'Grindelwald Station' },
          { time: '傍晚必做', title: 'Check-in ＋ 趕 19:00 前去主街 Coop 補給', desc: '主街 Coop（Dorfstrasse 101）19:00 關門（Terminal 分店 18:00 關），務必買定聽日 3/26 Good Friday 飲用水、生果或 Airbnb 自煮食材！', tags: ['避坑貼士'], map: 'Coop Supermarkt Grindelwald Dorfstrasse 101' }
        ],
        B: [
          { time: '07:25', title: '抵達蘇黎世機場（ZRH）＋ EasyRide 上車', desc: '入境拎行李約 45–60 分鐘，手提預放薄羽絨，直接落機場地底火車站滑開 SBB EasyRide。', tags: ['交通', '半價卡'], map: 'Zurich Airport Railway Station' },
          { time: '上午', title: '直入格林德瓦（約 2 小時 45 分）', desc: '跳過琉森，經 Bern、Interlaken Ost（⚠️ BOB 藍黃車認住「Grindelwald」車廂！）一路車上補眠，約 11:30–12:00 輕鬆抵埗。', tags: ['交通', '避坑貼士'], map: 'Grindelwald Station' },
          { time: '下午', title: '小鎮午餐 ＋ Coop 買糧草 ＋ 露台望艾格峰日落', desc: '酒店／Airbnb 寄放行李食晏、去主街 Coop 買定聽日 Good Friday 食材零食，15:00 Check-in 瞓午覺倒時差，黃昏嘆雪山日落。', tags: ['美食推薦', '避坑貼士'], map: 'Coop Supermarkt Grindelwald Dorfstrasse 101' }
        ]
      }
    },
    {
      day: 2, date: '3/26', weekday: '五', country: 'CH', city: '格林德瓦', shortCity: '少女峰',
      title: '少女峰 Jungfraujoch ＋ 瀑布小鎮（第 2 晚）',
      stay: '格林德瓦 Grindelwald（第 2 晚）',
      alert: '朝早起身先睇 Jungfraujoch Live Cam！Good Friday 山地火車、纜車、餐廳全照常開，如山頂大霧即切換 Plan B 同 Day 3 對調，零改票損失！',
      plans: {
        labelA: '🅰️ Plan A：好天首選（少女峰＋瀑布小鎮）',
        labelB: '🅱️ Plan B：大霧／落雪備案（對調先玩湖區）',
        A: [
          { time: '上午', title: '艾格快線纜車 → 少女峰歐洲之巔（3,454m）', desc: '喺 Grindelwald Terminal 搭 Eiger Express 15 分鐘直上艾格冰川站，轉少女峰齒軌火車登頂（半價卡來回 CHF 100.40；復活節旺季建議早 1–2 日視天氣加購 CHF 10 訂座）。遊覽斯芬克斯觀景台、阿萊奇冰川、冰宮。', tags: ['景點', '半價卡 5 折'], map: 'Grindelwald Terminal' },
          { time: '下午', title: '經溫根 Wengen 落勞特布龍嫩瀑布山谷', desc: '落山改行另一邊風景線經無車小鎮 Wengen 落 Lauterbrunnen，影施陶河瀑布（Staubbach Falls）與童話山谷，再搭 BOB 火車返 Grindelwald。', tags: ['景點', '拍照點'], map: 'Lauterbrunnen Switzerland' }
        ],
        B: [
          { time: '上午', title: '勞特布龍嫩瀑布山谷漫步', desc: '唔好霧中勉強上少女峰！改去海拔較低嘅 Lauterbrunnen 瀑布山谷散步影相。', tags: ['景點', '避坑貼士'], map: 'Lauterbrunnen Switzerland' },
          { time: '下午', title: '布里恩茨湖遊船 ＋ Iseltwald 打卡飲咖啡', desc: '布里恩茨湖 BLS 遊船剛好喺今日 3/26 復航！落 Interlaken Ost 遊湖去《愛的迫降》打卡碼頭 Iseltwald 嘆咖啡，留返 Day 3 搏好天再衝少女峰！', tags: ['拍照點', '美食推薦'], map: 'Iseltwald Pier Switzerland' }
        ]
      }
    },
    {
      day: 3, date: '3/27', weekday: '六', country: 'CH', city: '格林德瓦', shortCity: 'First＋遊船',
      title: 'Grindelwald First 費斯特 ＋ 布里恩茨湖遊船＆《愛的迫降》碼頭（第 3 晚）',
      stay: '格林德瓦 Grindelwald（第 3 晚）',
      alert: '季節實查：山景卡丁車及滑板車 5 月先開，但 First 冬季雪橇滑道、First Flyer 飛索（CHF 35）、First Glider 飛鷹（CHF 35）及懸崖步道開到 3/29！布里恩茨湖 BLS 遊船 3/26 啱啱復航！',
      plans: {
        labelA: '🅰️ Plan A：First 冬季雪山 ＋ 布里恩茨湖遊船',
        labelB: '🅱️ Plan B：補上少女峰 / 伯恩古城雨備',
        A: [
          { time: '上午', title: 'First 費斯特（2,168m）懸崖步道＆冬季雪橇／飛索', desc: '由格林德瓦主街搭纜車上山（冬季半價卡來回 CHF 38），免費行 First Cliff Walk 望雪山群峰！可按興趣玩雪橇滑道（Sledging：First→Schreckfeld→Bort）、First Flyer 飛索（CHF 35）或 First Glider 飛鷹（CHF 35）。', tags: ['景點', '半價卡 5 折'], map: 'Firstbahn Grindelwald' },
          { time: '12:10 / 14:10', title: '布里恩茨湖 BLS 遊船 →《愛的迫降》Iseltwald 碼頭', desc: '落山搭火車去 Interlaken Ost 碼頭搭 BLS 遊船去 Iseltwald（船程約 40 分鐘，正價 CHF 21／半價卡 CHF 10.50；全程去 Brienz 55 分鐘半價 CHF 19.50）→ 打卡玄彬彈琴木橋（碼頭閘機入場費 CHF 5，支援硬幣／拍卡）！', tags: ['拍照點', '半價卡 5 折'], map: 'Iseltwald Pier Switzerland' },
          { time: '傍晚', title: 'PostBus 103 / 遊船返格林德瓦晚餐', desc: '由 Iseltwald 返 Interlaken Ost 轉車返格林德瓦，食瑞士晚餐或買食材返 Airbnb 自煮。', tags: ['交通', '美食推薦'], map: 'Grindelwald Switzerland' }
        ],
        B: [
          { time: '情況 1（Day 2 未上少女峰）', title: '天清即補上少女峰 Jungfraujoch', desc: '朝早睇 Live Cam 天清即搭艾格快線上少女峰，下午視時間補搭布里恩茨湖遊船或行 First 懸崖步道！', tags: ['景點', '半價卡 5 折'], map: 'Grindelwald Terminal' },
          { time: '情況 2（連日大風雪）', title: '世界遺產古城「伯恩 Bern」半日遊（1h40m）', desc: '全城舊街有 6 公里長有蓋拱廊完全唔怕落雨落雪！行鐘樓（Zytglogge）、玫瑰園、熊公園、掃手信，夜晚返格林德瓦。', tags: ['景點', '避坑貼士'], map: 'Zytglogge Bern Switzerland' }
        ]
      }
    },
    {
      day: 4, date: '3/28', weekday: '日', country: 'CH', city: '策馬特', shortCity: '轉去策馬特',
      title: '格林德瓦 → 策馬特（無車雪山小鎮｜第 4 晚）',
      stay: '策馬特 Zermatt（第 1 晚｜9 間實查見「精選住宿」）',
      alert: '復活節正日 ＋ 歐洲夏令時間開始！今日凌晨 02:00 撥快變 03:00（少瞓 1 小時），今朝唔使趕早出門；復活節晚餐極易爆滿，務必提早訂位！',
      items: [
        { time: '上午', title: '雪山鐵道轉移至策馬特（約 3h10m，半價約 CHF 48）', desc: '路線：Grindelwald → Interlaken Ost → Spiez → Visp → Zermatt。Visp 轉乘馬特洪峰哥達鐵路沿途峽谷雪景極靚。', tags: ['交通', '半價卡'], map: 'Zermatt Railway Station' },
        { time: '下午', title: '班霍夫大街 ＋ 教堂橋影馬特洪峰', desc: '抵達無車小鎮（多數酒店包免費電動車車站接送），漫步 Bahnhofstrasse，行去教堂橋（Kirchbrücke）影經典馬特洪峰角度。', tags: ['拍照點'], map: 'Kirchbrücke Zermatt' },
        { time: '晚上', title: '瑞士芝士火鍋 / 瓦萊州黑面羊料理', desc: '復活節正日極易爆滿，務必提早訂枱！推薦 Whymper-Stube（芝士火鍋）或 Restaurant Julen（黑面羊）。', tags: ['美食推薦', '需提早預約'], map: 'Whymper-Stube Zermatt' }
      ]
    },
    {
      day: 5, date: '3/29', weekday: '一', country: 'CH', city: '策馬特', shortCity: 'Gornergrat',
      title: '策馬特主攻日：Gornergrat ＋ Sunnegga（第 5 晚）',
      stay: '策馬特 Zermatt（第 2 晚）',
      alert: '朝早起身先睇 Gornergrat Live Cam！復活節星期一正值滑雪旺季，所有纜車、齒軌火車及商店照常營業；如大霧落雪即轉 Plan B 留力等 Day 6 朝早補飛！',
      plans: {
        labelA: '🅰️ Plan A：天朗氣清（日照金山＋Gornergrat＋景觀午餐）',
        labelB: '🅱️ Plan B：大霧／落雪（小鎮慢逛＋留力 Day 6 補飛）',
        A: [
          { time: '約 07:10', title: '追馬特洪峰「黃金日出」（日照金山）', desc: '喺酒店露台或行去教堂橋睇金色晨光照落馬特洪峰山頂！', tags: ['拍照點'], map: 'Kirchbrücke Zermatt' },
          { time: '上午', title: 'Gornergrat 百年齒軌火車（3,089m｜冬季半價 CHF 51）', desc: '記得坐面對車頭「右邊」窗口位！360 度近距離睇馬特洪峰同冰川群，喺 3100 Kulmhotel 飲杯熱朱古力。', tags: ['景點', '半價卡 5 折'], map: 'Gornergrat Bahn Zermatt' },
          { time: '中午／下午', title: 'Sunnegga → Findeln 雪山景觀午餐 / 博物館', desc: '可搭地下纜車去 Sunnegga 散步至 Findeln 景觀餐廳（Chez Vrony 或 Findlerhof，極搶手要提早 2–3 個月訂位！）望馬特洪峰食 Lunch；或落鎮逛 Matterhorn Museum、買 Läderach 朱古力。', tags: ['美食推薦', '需提早預約'], map: 'Chez Vrony Zermatt' }
        ],
        B: [
          { time: '全日彈性', title: '策馬特小鎮慢逛 ＋ 博物館 ＋ 酒店 Spa 歎茶', desc: '唔好硬上山睇白牆！將 Gornergrat 推遲至 Day 6 朝早補飛；今日悠閒逛 Matterhorn Museum、歎酒店 Spa／桑拿（例如住 Antika 免費浸主館 Spa）或搵間雪景 Café 歎茶。', tags: ['避坑貼士', '美食推薦'], map: 'Matterhorn Museum Zermatlantis' }
        ]
      }
    },
    {
      day: 6, date: '3/30', weekday: '二', country: 'CH', city: '策馬特 → 庫爾', shortCity: '冰川天堂→庫爾',
      title: '策馬特冰川天堂／天氣補飛 → SBB 普通快車去庫爾（第 6 晚）',
      stay: '庫爾 Chur（1 晚｜6 間實查見「精選住宿」）',
      alert: '慳錢＋無痛貼士：提早約 60 日喺 SBB 搶 Saver Day Pass（配半價卡低至 CHF 29–39），全瑞士當日普通火車任搭，就算上山時間微調遲一班車都完全唔怕 Miss 車蝕票！',
      plans: {
        labelA: '🅰️ Plan A：已上 Gornergrat（冰川天堂＋13:37 去庫爾）',
        labelB: '🅱️ Plan B：Day 5 大霧（今朝補飛 Gornergrat＋去庫爾）',
        A: [
          { time: '上午', title: '馬特洪峰冰川天堂（3,883m｜冬季半價 CHF 60）', desc: '唔使趕早班冰河列車，朝早輕鬆搭纜車上歐洲最高纜車站睇冰川宮殿＋雪山全景，約 12:30 返鎮拎行李。', tags: ['景點', '半價卡 5 折'], map: 'Matterhorn Glacier Paradise' },
          { time: '13:37 – 18:22', title: 'SBB 普通快車前往庫爾 Chur（4h45m，免訂位費）', desc: '食完午飯出發，經 Visp、蘇黎世 HB 輕鬆轉車抵達瑞士最古老城市 Chur，慳返冰河列車 CHF 49/人訂位費！', tags: ['交通', 'Saver Day Pass'], map: 'Chur Railway Station' },
          { time: '晚上', title: '入住車站 5–8 分鐘酒店 ＋ 舊城區晚餐', desc: '喺庫爾無車舊城區食地道瑞士晚餐早啲休息，準備聽朝 08:17 搭伯連納列車！', tags: ['美食推薦'], map: 'Altstadt Chur Switzerland' }
        ],
        B: [
          { time: '上午', title: 'Gornergrat 天氣補飛窗口（冬季半價 CHF 51）', desc: '補返 Day 5 錯過嘅 Gornergrat 百年齒軌觀景台（坐右邊位），落山食個快 Lunch 即返酒店拎喼！', tags: ['景點', '避坑貼士'], map: 'Gornergrat Bahn Zermatt' },
          { time: '13:37 – 18:22', title: 'SBB 普通快車前往庫爾 Chur（4h45m）', desc: '用 Saver Day Pass 或 EasyRide 全程唔怕 Miss 車，就算遲一班車都無壓力；抵達後喺庫爾舊城區食晚餐休息。', tags: ['交通', 'Saver Day Pass'], map: 'Chur Railway Station' }
        ]
      }
    },
    {
      day: 7, date: '3/31', weekday: '三', country: 'CH', city: '庫爾 → 米蘭', shortCity: '伯連納列車',
      title: '伯連納列車 Bernina Express 跨國入意大利（庫爾 → Tirano → 米蘭）',
      stay: '米蘭 Milan（第 1 晚｜共 2 晚）',
      alert: '3/31 伯連納 PE 951 訂位費（CHF 40/人）現已喺 rhb.ch 開賣，注意綁死 08:17 班次不可退，記得揀「右邊窗口位」！如想開窗影相零反光可睇 Plan B。',
      plans: {
        labelA: '🅰️ Plan A：經典全景觀列車 PE 951 直通 Tirano',
        labelB: '🅱️ Plan B：彈性慳錢／開窗影相 RhB 普通紅火車',
        A: [
          { time: '08:17 – 12:50', title: '伯連納景觀列車 PE 951（4h33m｜訂位 CHF 40＋半價車資 ~CHF 33）', desc: 'UNESCO 世界遺產鐵路（揀右邊窗口位！）必睇四大奇觀：1. 蘭德瓦薩高架橋（Landwasser Viaduct）、2. 伯連納山口（2,253m）與結冰白湖、3. 布魯西奧 360° 螺旋高架橋、4. 由雪山直落棕櫚樹小鎮 Tirano！', tags: ['景觀列車', '需提早預約'], map: 'Landwasser Viaduct' },
          { time: '12:50 – 14:00', title: 'Tirano 意式午餐 ＋ 第一杯 Espresso / Gelato', desc: '喺火車站旁餐廳試地道 Valtellina 招牌蕎麥麵（Pizzoccheri），正式開啟意大利美食之旅！', tags: ['美食推薦'], map: 'Tirano Station Italy' },
          { time: '14:08 – 16:40', title: 'Trenord RE8 區域快車直達米蘭（€12.50，唔劃位唔怕 Miss）', desc: '直達唔使轉車，沿途經過科莫湖東岸！食得慢搭下一班亦係每小時一班，零壓力抵達 Milano Centrale。', tags: ['交通'], map: 'Milano Centrale' },
          { time: '傍晚', title: '米蘭大教堂亮燈 ＋ 艾曼紐迴廊 ＋ Aperitivo', desc: '睇黃昏與入夜亮燈嘅米蘭大教堂、行 Galleria Vittorio Emanuele II，夜晚體驗米蘭特色餐前酒 Aperitivo ＋ 晚餐。', tags: ['景點', '美食推薦'], map: 'Piazza del Duomo Milan' }
        ],
        B: [
          { time: '上午', title: 'RhB 紅色普通區域火車（經 St. Moritz 轉一次車）', desc: '如 PE 951 靚位賣晒或想拉低車窗影相零反光兼慳 CHF 40/人訂位費，搭同路線普通紅火車，風景 100% 一模一樣，半價卡直接上車免訂位！', tags: ['景觀列車', '避坑貼士'], map: 'Landwasser Viaduct' },
          { time: '下午', title: 'Tirano 午餐 → Trenord RE8 直達米蘭（€12.50）', desc: '食完 Valtellina 蕎麥麵同 Gelato 搭每小時一班嘅 RE8 直入 Milano Centrale，夜晚逛大教堂亮燈＋Aperitivo。', tags: ['交通', '美食推薦'], map: 'Milano Centrale' }
        ]
      }
    },
    {
      day: 8, date: '4/01', weekday: '四', country: 'IT', hasMV: true, city: '米蘭', shortCity: '米蘭完整日',
      title: '米蘭完整一日：大教堂登頂 ＋ 🎬《米蘭的小鐵匠》＋《最後的晚餐》',
      stay: '米蘭 Milan（第 2 晚）',
      alert: '如想去《最後的晚餐》（4/01 場次），2027 1–4 月飛已於 2026/12/10 開賣（€25 實名／€35 英文導賞團配額），記得即刻睇！',
      plans: {
        labelA: '🅰️ 主線：大教堂登頂 ＋ 市區藝術購物',
        labelB: '🅱️ 備選：上午大教堂 ＋ 科莫湖半日遊',
        A: [
          { time: '上午', title: '米蘭大教堂登頂 ＋ 🎬《米蘭的小鐵匠》＋《最後的晚餐》', desc: '參觀 Duomo Terraces 近距離睇哥德式尖塔雕刻，喺大教堂廣場打卡周杰倫《米蘭的小鐵匠》主題地標；如有搶到票，安排今日欣賞達文西《最後的晚餐》（Cenacolo Vinciano）。', tags: ['景點', '🎬 周董MV', '需提早預約'], map: 'Duomo di Milano' },
          { time: '下午', title: '布雷拉文青區 Brera ＋ 斯福爾扎古堡 ＋ 時尚購物', desc: '漫步 Brera 藝術街區、Castello Sforzesco，或者喺蒙特拿破崙大街／迴廊輕鬆 Shopping、嘆意式下午茶。', tags: ['景點', '美食推薦'], map: 'Brera District Milan' }
        ],
        B: [
          { time: '上午', title: '米蘭大教堂登頂 ＋ 🎬《米蘭的小鐵匠》廣場打卡', desc: '朝早人少最啱上天台影尖塔細節，落返大教堂廣場影相飲杯正宗意式咖啡。', tags: ['景點', '🎬 周董MV', '需提早預約'], map: 'Duomo di Milano' },
          { time: '下午', title: '科莫湖 Lake Como 輕鬆半日遊（火車 40 分鐘）', desc: '對購物興趣一般可由米蘭搭火車輕鬆去 Como 湖畔散步坐船，傍晚返米蘭食晚餐！', tags: ['景點', '拍照點'], map: 'Lake Como Italy' }
        ]
      }
    },
    {
      day: 9, date: '4/02', weekday: '五', country: 'IT', hasMV: true, city: '米蘭 →（維羅納）→ 威尼斯', shortCity: '維羅納→威尼斯',
      title: '米蘭 →（可選順停維羅納 🎬《算什麼男人》）→ 威尼斯',
      stay: '威尼斯本島 Venice（第 1 晚｜共 3 晚，首選「零過橋」酒店）',
      alert: 'Verona Porta Nuova 正正喺米蘭去威尼斯高鐵線正中間（1h13m＋1h12m），完全唔行回頭路！如揀 Plan B 順停維羅納，記得高鐵早鳥票分開買兩段並預留緩衝時間。',
      plans: {
        labelA: '🅰️ Plan A：輕鬆直達威尼斯（2h27m）',
        labelB: '🅱️ Plan B：🎬 順遊維羅納 Verona 3–4h（《算什麼男人》）',
        A: [
          { time: '上午', title: '悠閒早餐 → 高鐵直達威尼斯（2h27m）', desc: '由 Milano Centrale 搭 Frecciarossa / Italo 直達 Venezia Santa Lucia（⚠️ 高鐵早鳥票綁班次，提早 20–30 分鐘到站），一出車站就見到威尼斯大運河！', tags: ['交通', '避坑貼士'], map: 'Venezia Santa Lucia' },
          { time: '傍晚', title: '入住本島酒店 ＋ 里阿爾托橋日落 ＋ 墨魚麵', desc: '放低行李輕鬆行 Rialto Bridge 睇日落，晚上喺運河旁食墨魚麵與海鮮晚餐。', tags: ['拍照點', '美食推薦'], map: 'Rialto Bridge Venice' }
        ],
        B: [
          { time: '09:00 → 10:15', title: '高鐵抵維羅納 Verona Porta Nuova ＋ 寄存行李', desc: '米蘭出發僅 1h13m 抵維羅納，喺火車站（KiPoint／Bounce）寄存大喼輕裝出發！', tags: ['交通'], map: 'Verona Porta Nuova Station' },
          { time: '10:30 – 14:15', title: '🎬《算什麼男人》維羅納 3–4 小時浪漫精華線', desc: '1. 維羅納圓形競技場（Arena di Verona）＆百草廣場；2. 茱麗葉故居（Casa di Giulietta）打卡陽台＆周董親手解鎖「愛情鎖牆」；3. 佩特拉橋（Ponte Pietra）／老城堡紅磚橋（Ponte Scaligero）影河畔古城靚相！', tags: ['🎬 周董MV', '景點', '拍照點'], map: 'Casa di Giulietta Verona' },
          { time: '14:30 – 16:00', title: '拎喼搭高鐵直達威尼斯（1h12m）', desc: '由維羅納搭高鐵約 16:00 照樣輕鬆抵達 Venezia Santa Lucia！', tags: ['交通'], map: 'Venezia Santa Lucia' },
          { time: '傍晚', title: '入住威尼斯本島 ＋ 里阿爾托橋日落 ＋ 墨魚麵', desc: '放低行李行 Rialto Bridge 睇日落，晚上喺運河旁食墨魚麵與海鮮晚餐。', tags: ['拍照點', '美食推薦'], map: 'Rialto Bridge Venice' }
        ]
      }
    },
    {
      day: 10, date: '4/03', weekday: '六', country: 'IT', hasMV: true, city: '威尼斯', shortCity: '威尼斯＋MV朝聖',
      title: '威尼斯本島經典 ＋ 🎬 周杰倫 4 首 MV 朝聖 ＋ 貢多拉',
      stay: '威尼斯本島 Venice（第 2 晚）',
      items: [
        { time: '07:30 – 08:30', title: '清晨秘技：🎬《黑色毛衣》《四面楚歌》空無一人聖馬可廣場', desc: '住本島先做到！趁旅行團未殺到，早少少去聖馬可廣場影《黑色毛衣》MV 開頭空鏡＆總督宮拱廊，以及《四面楚歌》周董牽住周迅奔跑嘅聖馬可大教堂正面機位！', tags: ['🎬 周董MV', '拍照點'], map: 'Piazza San Marco Venice' },
        { time: '上午', title: '聖馬可大教堂 ＋ 總督宮 ＋ 歎息橋 ＋ 🎬《竊愛》面具店', desc: '聖馬可大教堂提早網上預約免排長龍，連遊總督宮與歎息橋，順路逛周邊手工面具店感受《竊愛》嘉年華氛圍。', tags: ['景點', '🎬 周董MV', '需提早預約'], map: 'Doges Palace Venice' },
        { time: '下午', title: '經典貢多拉 ＋ 沉船書店 ＋ 弗洛里安咖啡館', desc: '搭 Gondola 穿梭小運河（公價約 €90/船 30 分鐘，黃昏前光線最靚，體驗《四面楚歌》《竊愛》水都穿梭感）、去 Libreria Acqua Alta 打卡、喺百年 Caffè Florian 嘆下午茶。', tags: ['🎬 周董MV', '景點', '拍照點'], map: 'Libreria Acqua Alta Venice' },
        { time: '晚上', title: '聖馬可現場演奏 / Cannaregio Cicchetti 小食吧', desc: '夜晚水都人潮散去最浪漫，去 Cannaregio 區搵當地人氣 Cicchetti 配 Spritz！', tags: ['美食推薦'], map: 'Cannaregio Venice' }
      ]
    },
    {
      day: 11, date: '4/04', weekday: '日', country: 'IT', hasMV: true, city: '威尼斯', shortCity: '彩色島跳島',
      title: '威尼斯跳島：玻璃島 ＋ 彩色島',
      stay: '威尼斯本島 Venice（第 3 晚）',
      alert: '今日係意大利 4 月免費博物館日，羅馬/佛羅倫斯逼爆，安排喺威尼斯跳島完美避坑！',
      items: [
        { time: '上午', title: '玻璃島 Murano → 彩色島 Burano', desc: '搭水上巴士先去 Murano 睇吹玻璃工藝，再轉船去七彩繽紛嘅 Burano 狂影二人合照，喺島上食海鮮燴飯午餐！', tags: ['景點', '拍照點', '美食推薦'], map: 'Burano Island Venice' },
        { time: '下午', title: 'Dorsoduro 文藝區 ＋ 學院橋大運河日落', desc: '返本島行相對寧靜嘅 Dorsoduro 區，黃昏企喺 Ponte dell\'Accademia 影大運河經典明信片視角（亦係威尼斯多首 MV 經典遠景感位置）。', tags: ['拍照點', '🎬 周董MV'], map: 'Ponte dell Accademia Venice' }
      ]
    },
    {
      day: 12, date: '4/05', weekday: '一', country: 'IT', hasMV: true, city: '佛羅倫斯', shortCity: '佛羅倫斯＋老橋',
      title: '威尼斯 → 佛羅倫斯（文藝復興古城 ＋ 🎬《算什麼男人》老橋＆日落）',
      stay: '佛羅倫斯 Florence（第 1 晚｜共 2 晚）',
      alert: '今日星期一烏菲茲／學院美術館休館，安排行戶外古城睇日落（老橋下午先係順光最靚！），聽日（4/06）先入館！',
      items: [
        { time: '上午', title: '威尼斯清晨散步 → 高鐵去佛羅倫斯（2h15m）', desc: '享受威尼斯最後一個無遊客早晨（如 Day 10 唔夠早，今朝可補影《黑色毛衣》清晨聖馬可廣場！），約 10:30–11:30 搭高鐵直達 Firenze S.M.N.。', tags: ['交通', '🎬 周董MV'], map: 'Firenze Santa Maria Novella' },
        { time: '下午', title: '領主廣場 ＋ 百花外觀 ＋ 🎬《算什麼男人》老橋＆阿諾河畔', desc: '放低行李行領主廣場、百花大教堂外觀，再到老橋（Ponte Vecchio）＆阿諾河畔打卡《算什麼男人》MV 對嘴場景＆周董 2019 IG 同款機位（⚠️ 老橋下午順光最靚，朝早背光難影！），順路食牛肚包或 Gelato。', tags: ['🎬 周董MV', '拍照點', '美食推薦'], map: 'Ponte Vecchio Florence' },
        { time: '黃昏', title: '米開朗基羅廣場橘紅日落 ＋ 🎬《算什麼男人》同款全景', desc: '上 Piazzale Michelangelo 俯瞰橘紅色日落，收錄 MV 同款「紅瓦屋頂＋聖母百花大教堂圓頂」全景！', tags: ['🎬 周董MV', '拍照點'], map: 'Piazzale Michelangelo' },
        { time: '晚上', title: '佛羅倫斯 T 骨大牛扒（Bistecca alla Fiorentina）', desc: '二人共享炭燒 T 骨大牛扒配 Chianti 紅酒，建議提前訂枱！', tags: ['美食推薦', '需提早預約'], map: 'Florence Historic Centre' }
      ]
    },
    {
      day: 13, date: '4/06', weekday: '二', country: 'IT', city: '佛羅倫斯', shortCity: '藝術 / 托斯卡納',
      title: '佛羅倫斯深度藝術與美食（可選比薩／托斯卡納）',
      stay: '佛羅倫斯 Florence（第 2 晚）',
      plans: {
        labelA: '主線：佛羅倫斯藝術與香氛',
        labelB: '備選：比薩斜塔 / 托斯卡納',
        A: [
          { time: '上午', title: '百花大教堂圓頂登頂 / 學院美術館大衛像', desc: '提前 45–60 日預訂 Brunelleschi\'s Dome 登頂票，或去 Galleria dell\'Accademia 睇米開朗基羅《大衛像》真跡。', tags: ['景點', '需提早預約'], map: 'Cattedrale di Santa Maria del Fiore' },
          { time: '中午', title: '中央市場 Mercato Centrale', desc: '二樓美食廣場集合晒各式意式手工意粉、松露、海鮮同紅酒，超好行！', tags: ['美食推薦'], map: 'Mercato Centrale Firenze' },
          { time: '下午', title: '烏菲茲美術館 ＋ 百年藥妝 SMN', desc: '欣賞波提切利《維納斯的誕生》等名畫，之後行皮革市集同逛 Santa Maria Novella 百年藥妝店買香氛手信。', tags: ['景點', '需提早預約'], map: 'Uffizi Gallery Florence' }
        ],
        B: [
          { time: '上午', title: '比薩斜塔半日遊（火車 1 小時）', desc: '如果對美術館興趣一般，可搭區間火車輕鬆去 Pisa 奇蹟廣場打卡，或報一個托斯卡納酒莊一日團。', tags: ['景點'], map: 'Leaning Tower of Pisa' },
          { time: '下午', title: '返佛羅倫斯逛中央市場 ＋ SMN 藥妝店', desc: '悠閒行街買皮具與香氛手信，再食多次地道 Gelato！', tags: ['美食推薦'], map: 'Officina Profumo-Farmaceutica di Santa Maria Novella' }
        ]
      }
    },
    {
      day: 14, date: '4/07', weekday: '三', country: 'IT', hasMV: true, city: '羅馬', shortCity: '羅馬市中心',
      title: '佛羅倫斯 → 羅馬（經典市中心漫步 ＋ 🎬《以父之名》氛圍）',
      stay: '羅馬 Rome（第 1 晚｜共 3 晚）',
      alert: '今日星期三係梵蒂岡教宗公開接見（聖伯多祿大殿早上不開），安排今日先逛羅馬市中心，4/09（五）去梵蒂岡！',
      items: [
        { time: '上午', title: '早班高鐵直達羅馬（1h35m）', desc: '由 Firenze S.M.N. 搭早車約 10:50 到達 Roma Termini，酒店寄放行李。', tags: ['交通'], map: 'Roma Termini' },
        { time: '下午', title: '羅馬經典步行精華線 ＋ 🎬《以父之名》石板街巷', desc: '戴耳機播《以父之名》穿梭古石板街巷超有《教父》電影感！西班牙階梯 → 特萊維噴泉許願池 → 萬神殿（記得提前上網買票）→ 納沃納廣場。', tags: ['🎬 周董MV', '景點', '需提早預約'], map: 'Pantheon Rome' },
        { time: '晚上', title: '正宗羅馬意粉 ＋ 夜遊許願池', desc: '品嚐 Carbonara、Cacio e Pepe，飯後夜遊打咗燈嘅特萊維噴泉同威尼斯廣場。', tags: ['美食推薦', '拍照點'], map: 'Trevi Fountain Rome' }
      ]
    },
    {
      day: 15, date: '4/08', weekday: '四', country: 'IT', hasMV: true, city: '羅馬', shortCity: '鬥獸場古蹟',
      title: '羅馬古蹟日：鬥獸場 ＋ 古羅馬廣場 ＋ Trastevere',
      stay: '羅馬 Rome（第 2 晚）',
      items: [
        { time: '上午', title: '羅馬鬥獸場 ＋ 古羅馬廣場 ＋ 帕拉蒂尼山（🎬《以父之名》史詩氣場）', desc: '建議預約 09:00 場次（嚴格提前 30 日即 2027/3/9 準時搶飛！可搶 Arena 競技場地板票），護照英文名必須一致；置身 MV 永恆之城古蹟氣場！', tags: ['🎬 周董MV', '景點', '需提早預約'], map: 'Colosseum Rome' },
        { time: '下午', title: '威尼斯廣場 ＋ 卡比托利歐廣場 ＋ 真理之口', desc: '感受古羅馬帝國氣勢，順路去真理之口（Bocca della Verità）打卡。', tags: ['景點'], map: 'Piazza Venezia Rome' },
        { time: '傍晚／晚上', title: 'Trastevere 文青美食區晚餐', desc: '過河漫步特拉斯提弗列石板街，搵人氣小館 Da Enzo al 29 或 Tonnarello 食地道羅馬菜！', tags: ['美食推薦'], map: 'Da Enzo al 29 Rome' }
      ]
    },
    {
      day: 16, date: '4/09', weekday: '五', country: 'IT', hasMV: true, city: '羅馬', shortCity: '梵蒂岡＋古橋',
      title: '梵蒂岡深度遊 ＋ 聖天使堡黃昏 ＋ 最後購物',
      stay: '羅馬 Rome（第 3 晚）',
      alert: '梵蒂岡 2027/01/01 起加價至 €27（€22＋€5 網上費）並全面強制實名制，記得 2027 年 2 月初搶票！',
      items: [
        { time: '上午', title: '梵蒂岡博物館 → 西斯汀禮拜堂 → 聖伯多祿大殿', desc: '提前 60 日搶門票！睇拉斐爾房間、地圖廊、《創世紀》壁畫，仲可以登頂聖伯多祿大殿俯瞰鎖匙孔形廣場全景！', tags: ['景點', '需提早預約'], map: 'Vatican Museums' },
        { time: '下午', title: '聖天使堡＆聖天使橋黃昏剪影（🎬《以父之名》）＋ 最後掃貨退稅', desc: '散步去聖天使橋影黃昏古橋剪影（極具《以父之名》復古電影感！），之後返 Via del Corso / 西班牙廣場最後掃貨拎齊退稅單。', tags: ['🎬 周董MV', '拍照點'], map: 'Castel Sant Angelo Rome' },
        { time: '晚上', title: '羅馬浪漫 Farewell Dinner', desc: '慶祝 17 日瑞士＋意大利二人之旅完美落幕！', tags: ['美食推薦'], map: 'Piazza di Spagna Rome' }
      ]
    },
    {
      day: 17, date: '4/10', weekday: '六', country: 'IT', city: '羅馬 → 香港', shortCity: '返香港',
      title: '羅馬達文西機場 → 香港',
      stay: '機上（4/11 06:00 抵港）',
      items: [
        { time: '09:00 – 09:30', title: '前往羅馬達文西機場（FCO Terminal 3）', desc: '由 Roma Termini 搭 Leonardo Express 機場快線（32 分鐘直達，每 15 分鐘一班），或直接預約酒店的士（市中心公價約 €55，省搬行李！）。', tags: ['交通'], map: 'Leonardo da Vinci International Airport Terminal 3' },
        { time: '10:00', title: '機場辦理退稅（Global Blue / Planet）及登機', desc: '預留足夠時間排隊辦理退稅蓋章與 Check-in。', tags: ['避坑貼士'], map: 'Rome Fiumicino Airport T3' },
        { time: '13:00', title: '搭乘 CX 292 返香港', desc: 'A350-900，飛行 11 小時，4 月 11 日 06:00 抵達香港國際機場 T1。', tags: ['交通'], map: 'Hong Kong International Airport' }
      ]
    }
  ],

  defaultChecklist: [
    { id: 'hotels-ch', urgency: '🔥 即刻（12月中）', level: 'urgent', title: '瑞士 3 城酒店（格林德瓦 3/25–28、策馬特 3/28–30、庫爾 3/30–31）', note: '而家即刻從「精選住宿」實查清單鎖定免費取消房！3/26–3/29 撞正 2027 復活節長假期＋滑雪尾季', url: '' },
    { id: 'bernina-train', urgency: '🔥 即刻（現已開賣！）', level: 'urgent', title: '伯連納列車（3/31 PE 951｜08:17 Chur → Tirano）訂位', note: '冬季訂位費 CHF 40／人，記得揀「右邊窗口位」！訂位綁死班次不可退（或改搭免訂位紅火車）', url: 'https://www.rhb.ch/en/panoramic-journeys/bernina-express/', urlLabel: 'RhB 官網' },
    { id: 'last-supper', urgency: '🔥 即刻（12/10 已開賣！）', level: 'urgent', title: '米蘭《最後的晚餐》（4/01 場次，如要去）', note: '2027 1–4 月已開賣！成人 €25（實名不可改名）；如普通票滿可查官網「英文導賞團 €35」獨立配額', url: 'https://www.lastsupper.shop/en/', urlLabel: 'lastsupper.shop' },
    { id: 'hotels-it', urgency: '⏰ 12月尾–1月初', level: 'soon', title: '意大利四城酒店（米蘭 3/31–4/02、威尼斯 4/02–05、佛羅倫斯 4/05–07、羅馬 4/07–10）', note: '建議鎖定免費取消房；4 月頭為歐洲春假旺季，威尼斯本島「零過橋」酒店最搶手', url: '' },
    { id: 'italy-trains', urgency: '🗓️ 2027 年 1 月', level: 'soon', title: '意大利高鐵早鳥票 ＋ 3/30 SBB Saver Day Pass（提前約 60 日）', note: '意鐵 3 段每程 €19–€39（早鳥不可改，提早到站）；3/30 策馬特→庫爾搶半價 Saver Day Pass（CHF 29–39）任搭唔怕 Miss 車', url: 'https://www.trenitalia.com', url2: 'https://www.sbb.ch', urlLabel: 'Trenitalia', url2Label: 'SBB 官網' },
    { id: 'vatican', urgency: '🗓️ 2027 年 2 月初（60日前）', level: 'mid', title: '梵蒂岡博物館門票（4/09）', note: '2027/01/01 起加價至 €27（€22＋€5 網上費），全面強制實名制，須與護照英文完全一致', url: 'https://tickets.museivaticani.va', urlLabel: '梵蒂岡官網' },
    { id: 'florence-art', urgency: '🗓️ 2027 年 2 月（45–60日前）', level: 'mid', title: '佛羅倫斯百花大教堂登頂 ／ 烏菲茲美術館（4/06）', note: '百花大教堂圓頂登頂票極快爆滿', url: 'https://tickets.duomo.firenze.it', urlLabel: 'Duomo 官網' },
    { id: 'colosseum', urgency: '⏰ 2027 年 3 月 9 日準時（30日前）', level: 'urgent', title: '羅馬鬥獸場門票（4/08 09:00 場次）', note: '嚴格提前 30 日羅馬時間放票即秒殺！可搶 Arena 競技場地板票，護照姓名必須一致', url: 'https://ticketing.colosseo.it', urlLabel: '鬥獸場官網' },
    { id: 'swiss-peaks', urgency: '🌤 出發前幾日／視天氣', level: 'later', title: '瑞士半價卡（CHF 150／人）＋ 雪山纜車票 & 萬神殿', note: '出發前買定電子版半價卡＋設定 SBB EasyRide；少女峰復活節旺季可早 1–2 日視天氣加購 CHF 10 訂座', url: 'https://www.sbb.ch', urlLabel: 'SBB 官網' }
  ],

  tuningDecisions: [
    {
      id: 'opt-it-nights',
      title: '意大利 10 晚晚數分配',
      desc: '目前係米蘭 2 晚 → 威尼斯 3 晚 → 佛羅倫斯 2 晚 → 羅馬 3 晚，最完美避開 4/04 免費日、4/05 休館日、4/07 教宗接見。',
      options: [
        { val: 'A', label: '維持米蘭 2 晚（4/01 完整一日行米蘭／科莫湖）' },
        { val: 'B', label: '米蘭減至 1 晚 → 多 1 晚俾佛羅倫斯或羅馬' }
      ]
    },
    {
      id: 'opt-bernina-car',
      title: '3/31 伯連納列車車廂選擇',
      desc: '兩款都係同一條世界遺產靚景路線，全景車儀式感最強；普通紅火車可拉低車窗無反光影相兼免訂位費。',
      options: [
        { val: 'A', label: '08:17 PE 951 全景觀列車（訂位 CHF 40/人，右邊位）' },
        { val: 'B', label: 'RhB 普通紅火車（免訂位費，可開窗影相）' }
      ]
    },
    {
      id: 'opt-day1-lucerne',
      title: 'Day 1 落機順遊琉森彈性',
      desc: '因用 SBB EasyRide 唔限班次，出發當朝 07:25 落機先視乎精神同天氣決定，完全唔影響已訂格林德瓦住宿！',
      options: [
        { val: 'A', label: 'Plan A：順遊琉森 3–4 小時 ＋ 黃金列車入谷' },
        { val: 'B', label: 'Plan B：跳過琉森直入格林德瓦休息（2h45m）' }
      ]
    }
  ]
};

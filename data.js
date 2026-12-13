// 2027 瑞士＋意大利 17日鐵道之旅 — 行程資料檔
// 日後修改行程、加餐廳或加酒店資料，直接編輯呢個檔案就得！

window.TRIP_DATA = {
  tripStartISO: '2027-03-25T00:45:00+08:00',

  stays: [
    { id: 'grindelwald', name: '格林德瓦', en: 'Grindelwald', country: 'CH', nights: 3, dates: '3/25 – 3/28', startDay: 1, x: 155, y: 118, highlight: '少女峰、First 懸崖步道、勞特布龍嫩、黃金列車段', tip: '建議揀望到艾格峰北壁嘅露台房' },
    { id: 'zermatt', name: '策馬特', en: 'Zermatt', country: 'CH', nights: 3, dates: '3/28 – 3/31', startDay: 4, x: 245, y: 148, highlight: '馬特洪峰、Gornergrat、冰川天堂、無車雪山小鎮', tip: '復活節旺季，靚景房建議即刻睇' },
    { id: 'chur', name: '庫爾', en: 'Chur', country: 'CH', nights: 1, dates: '3/31 – 4/01', startDay: 7, x: 355, y: 110, highlight: '冰河列車＋伯連納列車最佳接駁點、瑞士最古老古城', tip: '揀火車站步行 5 分鐘內酒店，方便朝早 08:17 上車' },
    { id: 'milan', name: '米蘭', en: 'Milan', country: 'IT', nights: 1, dates: '4/01 – 4/02', startDay: 8, x: 445, y: 135, highlight: '伯連納線入意大利中轉站、米蘭大教堂、迴廊', tip: '住 Centrale 或 Duomo 地鐵沿線最方便' },
    { id: 'venice', name: '威尼斯', en: 'Venice', country: 'IT', nights: 3, dates: '4/02 – 4/05', startDay: 9, x: 555, y: 108, highlight: '聖馬可廣場、貢多拉、彩色島＋玻璃島、水都夜景', tip: '強烈建議住本島，夜晚同清晨最浪漫' },
    { id: 'florence', name: '佛羅倫斯', en: 'Florence', country: 'IT', nights: 2, dates: '4/05 – 4/07', startDay: 12, x: 650, y: 142, highlight: '百花大教堂、烏菲茲美術館、米開朗基羅廣場日落', tip: '住 S.M.N. 車站至百花大教堂之間步行就得' },
    { id: 'rome', name: '羅馬', en: 'Rome', country: 'IT', nights: 3, dates: '4/07 – 4/10', startDay: 14, x: 755, y: 162, highlight: '鬥獸場、古羅馬廣場、梵蒂岡博物館、萬神殿', tip: '建議住西班牙廣場／萬神殿／Monti 區或 Termini 附近' }
  ],

  calendarAlerts: [
    { date: '3/26（五）', title: '耶穌受難日 Good Friday', region: '🇨🇭 瑞士', detail: '山地火車、纜車及餐廳照常營業，但普通超市（Coop/Migros）可能休息或提早關門。記得 3/25（四）抵達當日買定水同零食！', day: 2 },
    { date: '3/28（日）', title: '復活節正日 ＋ 夏令時間 +1h', region: '🇪🇺 歐洲', detail: '當日凌晨 02:00 時鐘會撥快 1 小時變成 03:00（少瞓 1 小時）。當日安排做輕鬆轉移去策馬特，唔使趕早班雪山火車。', day: 4 },
    { date: '3/29（一）', title: '復活節星期一', region: '🇨🇭 策馬特', detail: '瓦萊州正值滑雪旺季，策馬特小鎮商店、纜車、餐廳均正常營業，安心上山！', day: 5 },
    { date: '4/04（日）', title: '4 月第一個星期日（免費博物館日）', region: '🇮🇹 意大利', detail: '羅馬鬥獸場、佛羅倫斯烏菲茲當日免費但人潮極誇張且不設預約。當日安排喺威尼斯跳島，完美避開！', day: 11 },
    { date: '4/05（一）', title: '意大利星期一博物館休館日', region: '🇮🇹 佛羅倫斯', detail: '烏菲茲美術館、學院美術館逢星期一休館。當日安排由威尼斯到達後逛戶外景點睇日落，4/06（二）先入館。', day: 12 },
    { date: '4/07（三）', title: '梵蒂岡星期三教宗公開接見', region: '🇻🇦 梵蒂岡', detail: '逢星期三早上聖伯多祿大殿通常不開放參觀。當日安排由佛羅倫斯落羅馬行市中心，梵蒂岡安排喺 4/09（五）。', day: 14 }
  ],

  days: [
    {
      day: 1, date: '3/25', weekday: '四', country: 'CH', city: '格林德瓦', shortCity: '格林德瓦',
      title: '香港 → 蘇黎世 →（可選停琉森）→ 格林德瓦',
      stay: '格林德瓦 Grindelwald（建議揀艾格峰北壁露台房）',
      alert: '記得趁今日超市開門去 Coop 買定水同零食，聽日（3/26）係 Good Friday！',
      plans: {
        labelA: '方案 A：順遊琉森＋黃金列車',
        labelB: '方案 B：直入格林德瓦休息',
        A: [
          { time: '07:25', title: '抵達蘇黎世機場（ZRH）', desc: '搭乘 CX 383 抵埗，辦理入境、領取行李並啟用 8 日 Swiss Travel Pass。', tags: ['交通'], map: 'Zurich Airport' },
          { time: '上午', title: '直達火車到琉森 Lucerne（約 1h）', desc: '行李放車站 Locker，輕鬆散步卡貝爾木橋、獅子紀念碑，喺琉森湖畔食午飯。', tags: ['景點', '美食推薦'], map: 'Kapellbrücke Lucerne' },
          { time: '下午', title: '黃金列車段入格林德瓦（約 2.5h）', desc: '搭 Luzern-Interlaken Express 欣賞湖光山色，經 Interlaken Ost 轉車入 Grindelwald。', tags: ['景觀列車'], map: 'Grindelwald Station' },
          { time: '傍晚', title: '入住酒店 ＋ Coop 補給', desc: 'Check-in 望雪山休息，順路去 Coop 買定聽日 Good Friday 零食生果。', tags: ['避坑貼士'], map: 'Coop Supermarkt Grindelwald' }
        ],
        B: [
          { time: '07:25', title: '抵達蘇黎世機場（ZRH）', desc: '搭乘 CX 383 抵埗，辦理入境、領取行李並啟用 8 日 Swiss Travel Pass。', tags: ['交通'], map: 'Zurich Airport' },
          { time: '上午', title: '機場火車直入格林德瓦（約 2h45m）', desc: '經伯恩、Interlaken Ost 轉車直達 Grindelwald，早啲落腳倒時差。', tags: ['交通'], map: 'Grindelwald Station' },
          { time: '下午', title: '格林德瓦小鎮漫步 ＋ Coop 補給', desc: '酒店放低行李後悠閒影相嘆咖啡，順路去 Coop 買定聽日 Good Friday 零食同飲用水。', tags: ['避坑貼士'], map: 'Coop Supermarkt Grindelwald' }
        ]
      }
    },
    {
      day: 2, date: '3/26', weekday: '五', country: 'CH', city: '格林德瓦', shortCity: '少女峰',
      title: '少女峰 Jungfraujoch ＋ 瀑布小鎮',
      stay: '格林德瓦 Grindelwald',
      alert: 'Good Friday 公眾假期：纜車/火車/餐廳正常開，超市休息。出發前睇 Live Cam，若天氣唔好可同 Day 3 對調！',
      items: [
        { time: '上午', title: '艾格快線纜車 Eiger Express → 少女峰', desc: '喺 Grindelwald Terminal 搭纜車 15 分鐘直達艾格冰川站，轉少女峰齒軌火車登上歐洲之巔（3,454m）：斯芬克斯觀景台、阿萊奇冰川、冰宮。', tags: ['景點', 'Swiss Pass 75折'], map: 'Grindelwald Terminal' },
        { time: '下午', title: '經溫根 Wengen 落勞特布龍嫩瀑布小鎮', desc: '落山走另一條路線經無車小鎮 Wengen 落 Lauterbrunnen，睇施陶河瀑布（Staubbach Falls）同童話山谷，再搭火車返格林德瓦。', tags: ['景點', '拍照點'], map: 'Lauterbrunnen Switzerland' }
      ]
    },
    {
      day: 3, date: '3/27', weekday: '六', country: 'CH', city: '格林德瓦', shortCity: 'First 湖區',
      title: 'Grindelwald First 費斯特 ＋ 布里恩茨湖區',
      stay: '格林德瓦 Grindelwald',
      items: [
        { time: '上午', title: 'First 費斯特（2,168m）懸崖天空步道', desc: '由格林德瓦中心搭纜車上山（Pass 半價），行 First Cliff Walk 睇雪山群峰，視 3 月尾積雪開放情況可玩 First Flyer 飛索或雪地健行。', tags: ['景點', 'Swiss Pass 半價'], map: 'Firstbahn Grindelwald' },
        { time: '下午', title: '布里恩茨湖 Lake Brienz / Iseltwald', desc: '搭火車到 Interlaken Ost，時間充裕可搭遊船或巴士遊布里恩茨湖，或去《愛的迫降》打卡小鎮 Iseltwald 散步。', tags: ['拍照點'], map: 'Iseltwald Pier Switzerland' }
      ]
    },
    {
      day: 4, date: '3/28', weekday: '日', country: 'CH', city: '策馬特', shortCity: '轉去策馬特',
      title: '格林德瓦 → 策馬特（無車雪山小鎮）',
      stay: '策馬特 Zermatt',
      alert: '復活節正日 ＋ 夏令時間開始！今日凌晨 02:00 撥快變 03:00（少瞓 1 小時），記得確認手機時間已自動更新。',
      items: [
        { time: '上午', title: '雪山鐵道轉移至策馬特（約 3h10m）', desc: '路線：Grindelwald → Interlaken Ost → Spiez → Visp → Zermatt。Visp 轉乘馬特洪峰哥達鐵路沿途峽谷風景好靚。', tags: ['交通'], map: 'Zermatt Railway Station' },
        { time: '下午', title: '班霍夫大街 ＋ 教堂橋影馬特洪峰', desc: '抵達無車小鎮入住酒店，漫步 Bahnhofstrasse，去教堂橋（Kirchbrücke）影經典馬特洪峰角度。', tags: ['拍照點'], map: 'Kirchbrücke Zermatt' },
        { time: '晚上', title: '瑞士芝士火鍋 / 黑面羊料理', desc: '強烈建議提前訂枱，推薦 Whymper-Stube（芝士火鍋）或 Restaurant Julen（黑面羊）。', tags: ['美食推薦', '需提早預約'], map: 'Whymper-Stube Zermatt' }
      ]
    },
    {
      day: 5, date: '3/29', weekday: '一', country: 'CH', city: '策馬特', shortCity: 'Gornergrat',
      title: 'Gornergrat 葛內拉特觀景台',
      stay: '策馬特 Zermatt',
      alert: '復活節星期一：瓦萊州滑雪旺季，商店、纜車、餐廳全數正常營業。',
      items: [
        { time: '清晨', title: '追馬特洪峰「黃金日出」（日照金山）', desc: '早起去教堂橋或酒店露台碰運氣睇金色晨光照落馬特洪峰山頂！', tags: ['拍照點'], map: 'Kirchbrücke Zermatt' },
        { time: '上午', title: 'Gornergrat 百年齒軌火車（3,089m）', desc: '記得坐火車「右邊」窗口位！360 度近距離睇馬特洪峰同冰川群，去 3100 Kulmhotel 飲杯熱朱古力。', tags: ['景點', 'Swiss Pass 半價'], map: 'Gornergrat Bahn Zermatt' },
        { time: '下午', title: '雪地散步 ＋ 馬特洪峰博物館 ＋ 買朱古力', desc: '如雪道開放可由 Rotenboden 輕鬆行去 Riffelberg；落返小鎮逛 Matterhorn Museum（Pass 免費）同掃 Läderach 手信。', tags: ['景點'], map: 'Matterhorn Museum Zermatlantis' }
      ]
    },
    {
      day: 6, date: '3/30', weekday: '二', country: 'CH', city: '策馬特', shortCity: '冰川天堂',
      title: '馬特洪峰冰川天堂 ＋ 雪山景觀午餐',
      stay: '策馬特 Zermatt',
      items: [
        { time: '上午', title: '馬特洪峰冰川天堂（3,883m）', desc: '搭纜車登上歐洲最高纜車站（Pass 半價），行冰川宮殿，天朗氣清甚至望到意大利阿爾卑斯山群峰！', tags: ['景點', 'Swiss Pass 半價'], map: 'Matterhorn Glacier Paradise' },
        { time: '中午／下午', title: 'Sunnegga → Findeln 雪山景觀餐廳午餐', desc: '轉搭地下纜車上 Sunnegga，散步至 Findeln 景觀餐廳（Chez Vrony 或 Findlerhof，務必提早訂位！）望住馬特洪峰嘆二人午餐。', tags: ['美食推薦', '需提早預約'], map: 'Chez Vrony Zermatt' }
      ]
    },
    {
      day: 7, date: '3/31', weekday: '三', country: 'CH', city: '庫爾', shortCity: '冰河列車',
      title: '冰河列車 Glacier Express（策馬特 → 庫爾）',
      stay: '庫爾 Chur（揀火車站步行 5 分鐘內酒店）',
      items: [
        { time: '08:52 – 14:26', title: '冰河列車 PE 902（5 小時 35 分）', desc: '全景天窗直跨 Oberalp Pass 歐伯阿爾卑山口（2,033m）與瑞士大峽谷 Rhine Gorge！強烈建議預訂車上 3 道菜熱午餐配紅酒。', tags: ['景觀列車', '需提早預約'], map: 'Chur Railway Station' },
        { time: '下午', title: '漫步瑞士最古老古城庫爾 Chur', desc: '行無車舊城區、聖瑪爾定教堂（St. Martinskirche），嘆杯咖啡早啲休息，準備聽朝早班伯連納列車。', tags: ['景點'], map: 'Altstadt Chur Switzerland' }
      ]
    },
    {
      day: 8, date: '4/01', weekday: '四', country: 'CH', city: '庫爾 → 米蘭', shortCity: '伯連納列車',
      title: '伯連納列車 Bernina Express 跨國入意大利（庫爾 → Tirano → 米蘭）',
      stay: '米蘭 Milan',
      alert: '今日係 8 日 Swiss Travel Pass 最後一日，一路包到意大利邊境 Tirano！',
      items: [
        { time: '08:17 – 12:49', title: '伯連納景觀列車 PE 951（4 小時 32 分）', desc: 'UNESCO 世界遺產鐵路！必睇：1. 蘭德瓦薩高架橋（Landwasser Viaduct）、2. 伯連納山口與結冰白湖、3. 布魯西奧 360° 螺旋高架橋，1 小時由冰天雪地直落棕櫚樹小鎮 Tirano！', tags: ['景觀列車', '需提早預約'], map: 'Landwasser Viaduct' },
        { time: '12:50 – 14:00', title: 'Tirano 意式午餐 ＋ 第一杯 Espresso / Gelato', desc: '喺火車站旁餐廳試地道 Valtellina 蕎麥麵（Pizzoccheri），正式開啟意大利美食之旅！', tags: ['美食推薦'], map: 'Tirano Station Italy' },
        { time: '14:08 – 16:40', title: 'Trenord RE8 區域快車直達米蘭', desc: '直達唔使轉車（約 €12–13），沿途經過科莫湖東岸，抵達 Milano Centrale。', tags: ['交通'], map: 'Milano Centrale' },
        { time: '傍晚', title: '米蘭大教堂廣場亮燈 ＋ 迴廊 ＋ Aperitivo', desc: '睇黃昏與入夜亮燈嘅米蘭大教堂、行艾曼紐二世迴廊，體驗米蘭特色餐前酒 Aperitivo ＋ 晚餐。', tags: ['景點', '美食推薦'], map: 'Piazza del Duomo Milan' }
      ]
    },
    {
      day: 9, date: '4/02', weekday: '五', country: 'IT', city: '米蘭 → 威尼斯', shortCity: '去威尼斯',
      title: '米蘭精華 → 高鐵去威尼斯',
      stay: '威尼斯本島 Venice',
      items: [
        { time: '上午', title: '米蘭大教堂登頂 Duomo Terraces', desc: '近距離欣賞哥德式尖塔雕刻（如想睇《最後的晚餐》需提前 3 個月搶飛，否則悠閒飲咖啡行大教堂）。', tags: ['景點', '需提早預約'], map: 'Duomo di Milano' },
        { time: '中午／下午', title: '高鐵直達威尼斯聖露西亞車站（2h27m）', desc: '搭 Frecciarossa / Italo 直達 Venezia Santa Lucia，一出火車站門就見到威尼斯大運河！', tags: ['交通'], map: 'Venezia Santa Lucia' },
        { time: '傍晚', title: '水上巴士入住 ＋ 里阿爾托橋日落 ＋ 墨魚麵', desc: '啟用 ACTV 水上巴士證前往酒店，去 Rialto Bridge 睇日落，晚上運河旁食墨魚麵與海鮮晚餐。', tags: ['拍照點', '美食推薦'], map: 'Rialto Bridge Venice' }
      ]
    },
    {
      day: 10, date: '4/03', weekday: '六', country: 'IT', city: '威尼斯', shortCity: '威尼斯本島',
      title: '威尼斯本島經典 ＋ 貢多拉',
      stay: '威尼斯本島 Venice',
      items: [
        { time: '上午', title: '聖馬可廣場 ＋ 大教堂 ＋ 總督宮 ＋ 歎息橋', desc: '聖馬可大教堂記得提早網上預約免排長龍，連遊總督宮（Doge\'s Palace）與歎息橋。', tags: ['景點', '需提早預約'], map: 'Piazza San Marco Venice' },
        { time: '下午', title: '經典貢多拉 ＋ 沉船書店 ＋ 弗洛里安咖啡館', desc: '搭 Gondola 穿梭小運河（公價約 €90/船 30 分鐘，黃昏前光線最靚）、去 Libreria Acqua Alta 打卡、喺百年 Caffè Florian 嘆下午茶。', tags: ['景點', '拍照點'], map: 'Libreria Acqua Alta Venice' },
        { time: '晚上', title: '聖馬可現場演奏 / Cannaregio Cicchetti 小食吧', desc: '夜晚水都人潮散去最浪漫，去 Cannaregio 區搵當地人氣 Cicchetti 配 Spritz！', tags: ['美食推薦'], map: 'Cannaregio Venice' }
      ]
    },
    {
      day: 11, date: '4/04', weekday: '日', country: 'IT', city: '威尼斯', shortCity: '彩色島跳島',
      title: '威尼斯跳島：玻璃島 ＋ 彩色島',
      stay: '威尼斯本島 Venice',
      alert: '今日係意大利 4 月免費博物館日，羅馬/佛羅倫斯逼爆，安排喺威尼斯跳島完美避坑！',
      items: [
        { time: '上午', title: '玻璃島 Murano → 彩色島 Burano', desc: '搭水上巴士先去 Murano 睇吹玻璃工藝，再轉船去七彩繽紛嘅 Burano 狂影二人合照，喺島上食海鮮燴飯午餐！', tags: ['景點', '拍照點', '美食推薦'], map: 'Burano Island Venice' },
        { time: '下午', title: 'Dorsoduro 文藝區 ＋ 學院橋日落', desc: '返本島行相對寧靜嘅 Dorsoduro 區，黃昏企喺 Ponte dell\'Accademia 影大運河同安康聖母聖殿經典明信片視角。', tags: ['拍照點'], map: 'Ponte dell Accademia Venice' }
      ]
    },
    {
      day: 12, date: '4/05', weekday: '一', country: 'IT', city: '佛羅倫斯', shortCity: '佛羅倫斯',
      title: '威尼斯 → 佛羅倫斯（文藝復興古城＋日落）',
      stay: '佛羅倫斯 Florence',
      alert: '今日星期一烏菲茲／學院美術館休館，安排行戶外古城睇日落，聽日（4/06）先入館！',
      items: [
        { time: '上午', title: '威尼斯清晨散步 → 高鐵去佛羅倫斯（2h15m）', desc: '享受威尼斯最後一個無遊客早晨，約 10:30–11:30 搭高鐵直達 Firenze S.M.N.。', tags: ['交通'], map: 'Firenze Santa Maria Novella' },
        { time: '下午', title: '領主廣場 ＋ 老橋 ＋ 百花大教堂外觀 ＋ 牛肚包', desc: '放低行李後漫步 Piazza della Signoria、Ponte Vecchio、百花大教堂外觀，試地道牛肚包 Lampredotto 同 Gelato。', tags: ['景點', '美食推薦'], map: 'Ponte Vecchio Florence' },
        { time: '黃昏', title: '米開朗基羅廣場橘紅日落全景', desc: '上 Piazzale Michelangelo 俯瞰整個佛羅倫斯紅屋頂與百花圓頂日落，必睇！', tags: ['拍照點'], map: 'Piazzale Michelangelo' },
        { time: '晚上', title: '佛羅倫斯 T 骨大牛扒（Bistecca alla Fiorentina）', desc: '二人共享炭燒 T 骨大牛扒配 Chianti 紅酒，建議提前訂枱！', tags: ['美食推薦', '需提早預約'], map: 'Florence Historic Centre' }
      ]
    },
    {
      day: 13, date: '4/06', weekday: '二', country: 'IT', city: '佛羅倫斯', shortCity: '藝術 / 托斯卡納',
      title: '佛羅倫斯深度藝術與美食（可選比薩／托斯卡納）',
      stay: '佛羅倫斯 Florence',
      plans: {
        labelA: '主線：佛羅倫斯藝術與香氛',
        labelB: '備選：比薩斜塔 / 托斯卡納',
        A: [
          { time: '上午', title: '百花大教堂圓頂登頂 / 學院美術館大衛像', desc: '提前 45–60 日預訂 Brunelleschi\'s Dome 登頂票，或去 Galleria dell\'Accademia 睇米開朗基羅《大衛像》真跡。', tags: ['景點', '需提早預約'], map: 'Cattedrale di Santa Maria del Fiore' },
          { time: '中午', title: '中央市場 Mercato Centrale', desc: '二樓美食廣場集合晒各式意式手工意粉、松露、海鮮同紅酒，超好行！', tags: ['美食推薦'], map: 'Mercato Centrale Firenze' },
          { time: '下午', title: '烏菲茲美術館 ＋ 百年藥妝 SMN', desc: '欣賞波提切利《維納斯的誕生》等名畫，之後行皮革市集同逛 Santa Maria Novella 百年藥妝店買香氛手信。', tags: ['景點', '需提早預約'], map: 'Uffizi Gallery Florence' }
        ],
        B: [
          { time: '上午', title: '比薩斜塔半日遊（火車 1 小時）', desc: '如果對美術館興趣一般，可搭區間火車輕鬆去 Pisa 奇蹟廣場打卡，或參加托斯卡納 Siena / 酒莊一日團。', tags: ['景點'], map: 'Leaning Tower of Pisa' },
          { time: '下午', title: '返佛羅倫斯逛中央市場 ＋ SMN 藥妝店', desc: '悠閒行街買皮具與香氛手信，再食多次地道 Gelato！', tags: ['美食推薦'], map: 'Officina Profumo-Farmaceutica di Santa Maria Novella' }
        ]
      }
    },
    {
      day: 14, date: '4/07', weekday: '三', country: 'IT', city: '羅馬', shortCity: '羅馬市中心',
      title: '佛羅倫斯 → 羅馬（經典市中心漫步）',
      stay: '羅馬 Rome',
      alert: '今日星期三係梵蒂岡教宗公開接見（聖伯多祿大殿早上不開），安排今日先逛羅馬市中心，4/09（五）去梵蒂岡！',
      items: [
        { time: '上午', title: '早班高鐵直達羅馬（1h35m）', desc: '由 Firenze S.M.N. 搭早車約 10:50 到達 Roma Termini，酒店寄放行李。', tags: ['交通'], map: 'Roma Termini' },
        { time: '下午', title: '羅馬經典步行精華線', desc: '西班牙階梯（Spanish Steps）→ 特萊維噴泉許願池（Trevi Fountain）→ 萬神殿（Pantheon，記得提前上網買票）→ 納沃納廣場（Piazza Navona）。', tags: ['景點', '需提早預約'], map: 'Pantheon Rome' },
        { time: '晚上', title: '正宗羅馬意粉 ＋ 夜遊許願池', desc: '品嚐 Carbonara、Cacio e Pepe，飯後夜遊打咗燈嘅特萊維噴泉同威尼斯廣場。', tags: ['美食推薦', '拍照點'], map: 'Trevi Fountain Rome' }
      ]
    },
    {
      day: 15, date: '4/08', weekday: '四', country: 'IT', city: '羅馬', shortCity: '鬥獸場古蹟',
      title: '羅馬古蹟日：鬥獸場 ＋ 古羅馬廣場 ＋ Trastevere',
      stay: '羅馬 Rome',
      items: [
        { time: '上午', title: '羅馬鬥獸場 ＋ 古羅馬廣場 ＋ 帕拉蒂尼山', desc: '建議預約 09:00 場次（提前 30 日即 2027/3/9 準時搶飛！可搶 Arena 競技場地板票），護照英文名必須一致。', tags: ['景點', '需提早預約'], map: 'Colosseum Rome' },
        { time: '下午', title: '威尼斯廣場 ＋ 卡比托利歐廣場 ＋ 真理之口', desc: '感受古羅馬帝國氣勢，順路去真理之口（Bocca della Verità）打卡。', tags: ['景點'], map: 'Piazza Venezia Rome' },
        { time: '傍晚／晚上', title: 'Trastevere 文青美食區晚餐', desc: '過河漫步特拉斯提弗列石板街，搵人氣小館 Da Enzo al 29 或 Tonnarello 食地道羅馬菜！', tags: ['美食推薦'], map: 'Da Enzo al 29 Rome' }
      ]
    },
    {
      day: 16, date: '4/09', weekday: '五', country: 'IT', city: '羅馬', shortCity: '梵蒂岡掃貨',
      title: '梵蒂岡深度遊 ＋ 最後購物',
      stay: '羅馬 Rome',
      items: [
        { time: '上午', title: '梵蒂岡博物館 → 西斯汀禮拜堂 → 聖伯多祿大殿', desc: '提早 60 日（2027 年 2 月初）搶門票！睇拉斐爾房間、地圖廊、《創世紀》壁畫，仲可以登頂聖伯多祿大殿俯瞰鎖匙孔形廣場全景！', tags: ['景點', '需提早預約'], map: 'Vatican Museums' },
        { time: '下午', title: '聖天使堡影相 ＋ Via del Corso 最後掃貨退稅', desc: '散步去聖天使橋影相，返西班牙廣場 / Via del Corso 一帶最後購物並拎齊退稅單。', tags: ['拍照點'], map: 'Castel Sant Angelo Rome' },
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
    { id: 'hotels', urgency: '🔥 而家即睇（12月）', level: 'urgent', title: '預訂瑞士＋意大利 7 城酒店', note: '3 月尾撞正 2027 復活節（3/26–3/29），格林德瓦、策馬特靚景房極搶手！', url: '' },
    { id: 'scenic-trains', urgency: '🔥 而家／開放即搶', level: 'urgent', title: '冰河列車（3/31）& 伯連納列車（4/01）訂位', note: 'PE 902（~CHF 49）及 PE 951（~CHF 32–36），提前約 3 個月開放', url: 'https://www.glacierexpress.ch', url2: 'https://tickets.rhb.ch', urlLabel: 'Glacier Express', url2Label: 'RhB 伯連納' },
    { id: 'last-supper', urgency: '📅 提前約 3 個月', level: 'soon', title: '米蘭《最後的晚餐》（可選）', note: '每季放票極速售罄，如有興趣要留意放票日期', url: 'https://cenacolovinciano.org', urlLabel: '官網' },
    { id: 'italy-trains', urgency: '📅 2027 年 1 月', level: 'soon', title: '意大利 3 段高鐵早鳥票', note: 'Milan→Venice、Venice→Florence、Florence→Rome（€19–€39/程）', url: 'https://www.trenitalia.com', url2: 'https://www.italotreno.com', urlLabel: 'Trenitalia', url2Label: 'Italo' },
    { id: 'vatican', urgency: '📅 2027 年 2 月初', level: 'mid', title: '梵蒂岡博物館門票（4/09）', note: '提前 60 日放票，填寫名字須與護照英文完全一致', url: 'https://tickets.museivaticani.va', urlLabel: '官網' },
    { id: 'florence-art', urgency: '📅 2027 年 2 月', level: 'mid', title: '佛羅倫斯百花圓頂登頂 ／ 烏菲茲美術館（4/06）', note: '提前 45–60 日預訂，百花大教堂登頂票好快爆滿', url: 'https://tickets.duomo.firenze.it', urlLabel: 'Duomo 官網' },
    { id: 'colosseum', urgency: '⏰ 2027 年 3 月 9 日準時', level: 'urgent', title: '羅馬鬥獸場門票（4/08 09:00 場次）', note: '提前 30 日羅馬時間放票即秒殺！可搶 Arena 競技場地板票', url: 'https://ticketing.colosseo.it', urlLabel: '官網' },
    { id: 'pantheon', urgency: '📅 出發前 2–4 星期', level: 'later', title: '羅馬萬神殿門票（4/07）', note: '網上預購免現場排長龍', url: '' },
    { id: 'swiss-peaks', urgency: '🌤 出發前 1–2 日', level: 'later', title: '瑞士 8 日 Pass 及雪山火車／纜車票', note: '雪山飛睇 Live Cam 天氣先買；復活節少女峰可考慮加 CHF 10 訂座', url: 'https://www.sbb.ch', urlLabel: 'SBB 官網' }
  ],

  tuningDecisions: [
    {
      id: 'opt-florence',
      title: '路線節奏：保留佛羅倫斯？',
      optionA: '保留佛羅倫斯 2 晚（初稿）',
      optionB: '刪佛羅倫斯 → 琉森 1 晚 ＋ 羅馬 4 晚',
      desc: '刪去佛羅倫斯可以少轉 1 次酒店，Day 1 落機住琉森唔使趕入少女峰，羅馬亦可更慢遊（或臨時 Day Trip 去佛羅倫斯）。'
    },
    {
      id: 'opt-chur',
      title: '景觀列車接駁點',
      optionA: '住庫爾 Chur 1 晚（初稿）',
      optionB: '住聖莫里茨 St. Moritz 1 晚',
      desc: '住 Chur 搭 08:17 伯連納全景車最順又抵住；住 St. Moritz 打卡更有渡假感，第二朝搭 RhB 普通紅火車可開窗影相兼免訂位費。'
    },
    {
      id: 'opt-snow',
      title: '雪山 vs 水都日數',
      optionA: '威尼斯 3 晚（初稿）',
      optionB: '威尼斯減至 2 晚 → 加 1 晚瑞士雪山',
      desc: '威尼斯其實 2 晚都夠行本島＋彩色島，騰出 1 晚俾格林德瓦或策馬特玩多日雪／滑雪。'
    }
  ]
};

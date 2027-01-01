// Vitrindeki bütün projeler. Her metin [Türkçe, İngilizce]; ad iki dilde aynıysa tek yazılır.
// Yeni proje: buraya bir kayıt ekle, görsellerini medya/<slug>-1.webp … diye koy, `node kaynak/kur.mjs` çalıştır.
// İsteğe bağlı görseller: <slug>-kapak.webp projenin yüzü, <slug>-kart.webp yalnız ana sayfadaki kart.

export const kisi = {
  ad: 'Murat Tekin',
  github: 'https://github.com/murat6312',
  linkedin: 'https://www.linkedin.com/in/murat-bar%C4%B1%C5%9F-tekin-5329a7147/',
};

export const gruplar = [
  ['oyun', ['Oyunlar', 'Games']],
  ['mobil', ['Telefon uygulamaları', 'Phone apps']],
  ['is', ['İş yazılımları ve yapay zekâ', 'Business software and AI']],
  ['arac', ['Küçük araçlar', 'Small tools']],
];

const hazirlik = ['Mağazaya hazırlanıyor', 'Getting ready for the stores'];
const durdu = ['Durduruldu', 'Discontinued'];
const calisiyor = ['Çalışıyor', 'Working'];
const deneme = ['Çalışan deneme sürümü', 'Working demo'];

export const projeler = [
  {
    slug: 'knockwind', grup: 'oyun', ad: 'Knockwind', renk: '#1a6fb0', yazi: 'ak', video: 'dik', durum: hazirlik,
    kisa: ['Rüzgârgülünü çevirip blokları adalardan uçurduğun bulmaca oyunu.', 'A puzzle game where you spin pinwheels to blow blocks off islands.'],
    ne: [
      'Sakin bir bulmaca oyunu. Parmağınla bir rüzgârgülünü çekip bırakıyorsun, çıkan rüzgâr üst üste duran blokları adadan aşağı itiyor. Çevirme hakkın sınırlı, o yüzden hangisini, ne yöne ve kaç kez çevireceğini düşünüyorsun.',
      'A calm puzzle game. You pull a pinwheel with your finger and let go, and its wind pushes the stacked blocks off the island. Spins are limited, so the puzzle is which one to turn, which way and how many times.',
    ],
    maddeler: [
      ['17 dünya, 510 bölüm ve her gün yeni bir bölüm', '17 worlds, 510 levels and a new level every day'],
      ['Yavaş yavaş açılan 50 yeni öğe: buz, fener, trambolin, roket', '50 new elements that arrive one by one: ice, lanterns, trampolines, rockets'],
      ['Her yeni öğeyi oyunun içinden kısa bir canlandırma tanıtır', 'Each new element is introduced by a short clip from the game itself'],
    ],
    nasil: [
      'Fizik motoru telefonda ve bilgisayarda birebir aynı sonucu verecek şekilde yazıldı. Bu sayede her bölümün çözülebildiğini bilgisayar önceden denetliyor.',
      'The physics gives exactly the same result on a phone and on a computer, so a solver can check ahead of time that every level can be won.',
    ],
    teknik: 'React Native, Expo, TypeScript, Skia', platform: ['Android, iOS', 'Android, iOS'],
    resimler: [['Ana ekran', 'Home'], ['Gök Adaları', 'Sky Islands'], ['92. bölüm', 'Level 92'], ['277. bölüm', 'Level 277'], ['Şans çarkı', 'Lucky wheel'], ['İlk on dünya', 'The first ten worlds']],
  },
  {
    slug: 'elastic-connect', grup: 'oyun', ad: 'Elastic Connect', renk: '#0e4f5c', yazi: 'ak', video: 'dik', durum: hazirlik,
    kisa: ['Lastikleri çivilere gererek oynanan bulmaca oyunu.', 'A puzzle game played by stretching rubber bands over pins.'],
    ne: [
      'Lastik ve çivilerle oynanan bir bulmaca. Sepetten bir lastik seçip iki çivi arasına geriyorsun. Rengi, ne kadar uzayabildiğini söylüyor. Bütün çiviler lastikle kaplanınca bölüm bitiyor.',
      'A puzzle made of rubber bands and pins. You pick a band from its basket and stretch it between two pins. Its colour tells how far it reaches. The level is solved when every pin is covered.',
    ],
    maddeler: [
      ['300 bölüm ve her gün yeni bir bulmaca', '300 levels and a new puzzle every day'],
      ['Dikenli tel, tek renkli çivi ve üçgene çekilen lastik gibi yavaş yavaş gelen kurallar', 'Rules that come in slowly: barbed wire, one-colour pins, bands pulled into triangles'],
      ['Lastik, ne kadar sert bıraktığına göre başka başka titriyor', 'A band trembles differently depending on how hard you let go'],
    ],
    nasil: [
      'Oyunun kuralları ekran kodundan ayrı yazıldı ve baştan sona test ediliyor. Tahta ekran kartında çiziliyor, bu yüzden lastik parmağı takılmadan izliyor.',
      'The rules are pure logic, kept apart from the screen and fully tested. The board is drawn on the graphics chip, so a band follows the finger without a hitch.',
    ],
    teknik: 'React Native, Expo, TypeScript, Skia, Reanimated', platform: ['Android, iOS', 'Android, iOS'],
    resimler: [['Ana ekran', 'Home'], ['Bir bölüm', 'A level'], ['Çözülen bölüm', 'A solved level'], ['Günün görevleri', 'Tasks of the day']],
  },
  {
    slug: 'paket-bende', grup: 'oyun', ad: 'Paket Bende', renk: '#f26b21', yazi: 'kara', video: 'dik', durum: hazirlik,
    dene: 'https://paket-bende.expo.app',
    kisa: ['Tek motorla başlayıp üç şehre yayılan kurye şirketi oyunu.', 'A game about growing one moped into a courier company in three cities.'],
    ne: [
      'Kurye şirketi yönettiğin bir oyun. Eski bir motor ve 5.000 lirayla başlıyorsun. İstanbul, Ankara ve İzmir’in gerçek sokak haritasında paketleri art arda teslim ediyor, motor alıyor ve ilçe ilçe şube açıyorsun.',
      'A game about running a courier company. You begin with a worn-out moped and 5,000 lira, make deliveries on the real street maps of İstanbul, Ankara and İzmir, buy motorcycles and open branches district by district.',
    ],
    maddeler: [
      ['Üç şehirde 94 ilçe, gerçek yollar', '94 districts in three cities, on real roads'],
      ['Hava, trafik ve saat kazancı değiştiriyor', 'Weather, traffic and the time of day change what you earn'],
      ['Sen yokken de kuryeler çalışıyor', 'Your couriers keep working while you are away'],
    ],
    nasil: [
      'Haritalar OpenStreetMap verisinden hazırlanıp oyunun içine kondu, bu yüzden internetsiz de oynanıyor. Tarayıcıda da aynı kod çalışıyor.',
      'The maps were prepared from OpenStreetMap data and ship inside the game, so it plays offline. The browser version runs the same code.',
    ],
    not: ['Harita verisi © OpenStreetMap katkıcıları.', 'Map data © OpenStreetMap contributors.'],
    teknik: 'React Native, Expo, TypeScript, Skia', platform: ['Android, iOS, tarayıcı', 'Android, iOS, browser'],
    resimler: [['Açılış', 'First screen'], ['İstanbul haritası', 'The map of İstanbul'], ['Garaj', 'The garage'], ['İlk ders', 'The first lesson']],
  },
  {
    slug: 'ev-baristasi', grup: 'mobil', ad: ['Ev Baristası', 'Home Barista'], renk: '#e9c9a8', yazi: 'kara', durum: hazirlik,
    dene: 'https://ev-baristasi--deneme.expo.app',
    kisa: ['Evde iyi kahve yapmayı kısa derslerle öğretir.', 'Teaches you to make good coffee at home, in short lessons.'],
    ne: [
      'Kahveyi dağınık videolardan değil, sırası olan kısa derslerden öğreniyorsun. Her ders birkaç karttan oluşuyor ve üç soruluk küçük bir testle bitiyor. Kahven ekşi ya da acı olduysa uygulama nedenini ve ilk neyi değiştireceğini söylüyor.',
      'Instead of piecing coffee together from scattered videos, you follow short lessons in order. Each is a few cards and ends with a three-question quiz. If your cup turns out sour or bitter, the app tells you why and what to change first.',
    ],
    maddeler: [
      ['15 bölümlük eğitim, her gün bir barista ipucu', '15 modules and one barista tip a day'],
      ['Demlerken adım adım eşlik eden V60 sayacı', 'A V60 timer that walks you through the brew'],
      ['11 dilde, hesap açmadan ve internetsiz', '11 languages, no account, works offline'],
    ],
    nasil: [
      'Dersler telefonda duruyor, bu yüzden internetsiz açılıyor. Düzeltilen bir metin mağaza güncellemesi beklemeden telefona ulaşıyor.',
      'Lessons are stored on the phone, so they open offline. A corrected text reaches the phone without waiting for a store update.',
    ],
    teknik: 'React Native, Expo, TypeScript, Zustand', platform: ['Android, iOS, tarayıcı', 'Android, iOS, browser'],
    resimler: [['Bugün', 'Today'], ['Ders kartı', 'A lesson card'], ['Mini test', 'The quiz'], ['Sorun giderici', 'Fix my coffee']],
  },
  {
    slug: 'toonfold', grup: 'mobil', ad: 'Toonfold', renk: '#ffd25a', yazi: 'kara', durum: hazirlik,
    kisa: ['Webtoon denen uzun çizgi romanları ekrana uyan sayfalara böler.', 'Splits long webtoon strips into pages that fit your screen.'],
    ne: [
      'Webtoon bölümleri tek parça, metrelerce uzun resimlerdir. Toonfold elindeki bölümü telefonun ekranına uyan sayfalara böler. Kesimi hep boşluktan yapar, konuşma balonunu ortadan bölmez.',
      'Webtoon chapters are single images, metres long. Toonfold splits a chapter you already have into pages that fit the screen. It always cuts in the blank space and never through a speech bubble.',
    ],
    maddeler: [
      ['Resim, klasör ya da CBZ dosyası açar', 'Opens images, folders and CBZ files'],
      ['Sayfaları fotoğraf, PDF ya da CBZ olarak dışa aktarır', 'Exports the pages as photos, PDF or CBZ'],
      ['Dosyalar telefondan çıkmaz', 'Files never leave the phone'],
    ],
    nasil: [
      'Şeridi satır satır tarayan yerel bir modül boşlukları buluyor, nereden bölüneceğine ayrı test edilen bir kod karar veriyor. Android tarafı Kotlin, iOS tarafı Swift.',
      'A native module scans the strip row by row to find the gaps, and separately tested logic decides where to cut. Kotlin on Android, Swift on iOS.',
    ],
    not: [
      'Ekrandaki çizgi roman: Pepper&Carrot, 6. bölüm, David Revoy (peppercarrot.com), CC BY 4.0.',
      'Comic shown: Pepper&Carrot, episode 6, by David Revoy (peppercarrot.com), CC BY 4.0.',
    ],
    teknik: 'React Native, Expo, Kotlin, Swift', platform: ['Android, iOS', 'Android, iOS'], kapak: 2,
    resimler: [['Kitaplık', 'Library'], ['Bir sayfa', 'A page'], ['Dışa aktarma', 'Export']],
  },
  {
    slug: 'yz-haberi', grup: 'mobil', ad: ['Günün Yapay Zeka Haberi', 'AI Story of the Day'], renk: '#c9cef2', yazi: 'kara', durum: hazirlik,
    kisa: ['Yapay zekâda günün en önemli haberini Türkçe özetler.', 'Sums up the most important AI story of the day, in Turkish.'],
    ne: [
      'Yapay zekâyı bütün gün takip etmeden bilmek isteyenler için. Sistem her sabah güvenilir kaynakları tarıyor, en önemli gelişmeyi seçiyor ve kısa bir Türkçe özet yazıyor. Bir insan onaylayınca seçtiğin saatte tek bildirim geliyor.',
      'For people who want to know what happened in AI without following it all day. Every morning a pipeline scans trusted sources, picks the most important development and writes a short Turkish summary. Once a person approves it, you get a single notification at the hour you chose.',
    ],
    maddeler: [
      ['Günde en fazla bir bildirim', 'At most one notification a day'],
      ['Her haberin altında kaynakları ve saati', 'Sources and publish time under every story'],
      ['Yanlış çıkan haber açıkça düzeltilir', 'A story that proves wrong is openly corrected'],
    ],
    nasil: [
      'Özet yazıldıktan sonra ikinci bir adım onu kaynağıyla karşılaştırıyor, kaynakta olmayan bir şey söylüyorsa geri çeviriyor.',
      'After a summary is written, a second step checks it against the source and rejects anything the source does not say.',
    ],
    teknik: 'React Native, Expo, TypeScript, GitHub Actions, Claude API', platform: ['Android, iOS', 'Android, iOS'], kapak: 2,
    resimler: [['Bildirim', 'The notification'], ['Bugün', 'Today'], ['Haber', 'The story'], ['Nasıl seçiyoruz', 'How we choose']],
  },
  {
    slug: 'pilates', grup: 'mobil', ad: ['Pilates Ders Planlayıcı', 'Pilates Class Planner'], renk: '#bfe3d6', yazi: 'kara', durum: hazirlik,
    kisa: ['Pilates eğitmeni dersini dakikalar içinde kurar.', 'Lets a pilates teacher build a class in minutes.'],
    ne: [
      'Mat ve reformer pilates eğitmenleri için. Eğitmen dersini defterden değil, yay ayarı ve Türkçe sözlü ipuçları hazır gelen hareket kartlarından kuruyor. Derste de aynı planı büyük yazıyla, süresiyle birlikte ekranda görüyor.',
      'For mat and reformer pilates teachers. Classes are built from exercise cards that come with spring settings and spoken cues in Turkish. During the class the same plan is shown in large type with its timing.',
    ],
    maddeler: [
      ['Toplam süreyi ve hedefle farkını gösterir', 'Shows the total time against the target'],
      ['Plan son derslere fazla benziyorsa uyarır', 'Warns when a plan repeats recent classes'],
      ['Planı PDF ya da resim olarak paylaşır', 'Shares the plan as a PDF or a picture'],
    ],
    nasil: [
      'Hareketler, uygulamayla gelen sürümlü bir içerik paketinde duruyor. Hesap açılmıyor ve hiçbir izin istenmiyor.',
      'Exercises live in a versioned content package that ships with the app. No account, no permissions asked.',
    ],
    not: ['Ekrandaki sınıf adları ve notlar uydurmadır.', 'Class names and notes on screen are made up.'],
    teknik: 'React Native, Expo, TypeScript, SQLite', platform: ['Android, iOS', 'Android, iOS'],
    resimler: [['Bugünün dersleri', 'Today’s classes'], ['Hareket kartı', 'Exercise card'], ['Denge özeti', 'Balance of the plan'], ['Ders modu', 'Class mode']],
  },
  {
    slug: 'legendfolio', grup: 'mobil', ad: 'Legendfolio', renk: '#7a5c16', yazi: 'ak', durum: hazirlik,
    kisa: ['Ünlü yatırımcıların hangi hisseleri aldığını gösterir.', 'Shows which stocks famous investors are buying.'],
    ne: [
      'ABD’de büyük fonlar hisse listelerini üç ayda bir açıklamak zorunda. Legendfolio bu resmî belgeleri okunur hâle getiriyor. Bir yatırımcının portföyünü, geçen çeyrekten bu yana ne değiştiğini ve en çok hangi hissede buluştuklarını gösteriyor.',
      'Large funds in the US must publish their holdings every quarter. Legendfolio turns those filings into something readable: an investor’s portfolio, what changed since last quarter and which stocks they agree on.',
    ],
    maddeler: [
      ['Her yatırımcının portföyü ve çeyreklik değişim raporu', 'Every investor’s portfolio and a quarterly change report'],
      ['Çok sayıda yatırımcının ortak aldığı hisseler', 'Stocks that many of them bought'],
      ['Bilgi verir, yatırım tavsiyesi vermez', 'Information only, not investment advice'],
    ],
    nasil: [
      'Bir arkadaşımla birlikte yapıyoruz. Veriyi toplayan sunucu onun projesi, telefon uygulamasını ben yazdım.',
      'Made together with a friend. My friend runs the server that collects the data; I wrote the phone app.',
    ],
    teknik: 'React Native, Expo, TypeScript, ASP.NET Core', platform: ['Android, iOS', 'Android, iOS'], kapak: 2,
    resimler: [['Yatırımcılar', 'Investors'], ['Bir portföy', 'A portfolio'], ['Ortak hisseler', 'Consensus'], ['Çeyrek raporu', 'Quarterly report']],
  },
  {
    slug: 'damla', grup: 'mobil', ad: 'Damla', renk: '#cfe3ff', yazi: 'kara', durum: ['Geliştiriliyor', 'In development'],
    kisa: ['Her gün kısa bir bilgi, fıkra ya da güzel söz gönderir.', 'Sends you a short fact, joke or quote every day.'],
    ne: [
      'Seçtiğin konuda, seçtiğin saatte kısa bir bildirim gönderiyor. Yazının tamamı bildirimin içinde okunuyor, uygulamayı açman gerekmiyor. Her bilginin altında kaynağı var.',
      'Sends one short notification on the topic and at the time you chose. The whole text is readable inside the notification, so there is no need to open the app. Every fact links to its source.',
    ],
    maddeler: [
      ['Türkçe ve İngilizce, reklamsız ve ücretsiz', 'Turkish and English, free, no ads'],
      ['Bütün liste bitmeden aynısı gelmez', 'Nothing repeats until the whole list has been shown'],
      ['Ana ekran aracı ve paylaşma kartı', 'Home screen widget and a card to share'],
    ],
    nasil: [
      'Bildirimler telefonda bir ay önceden kuruluyor, sunucu ve hesap yok.',
      'Notifications are scheduled on the phone a month ahead, with no server and no account.',
    ],
    teknik: 'React Native, Expo, TypeScript', platform: ['Android, iOS', 'Android, iOS'],
    resimler: [['Paylaşma kartı', 'Share card'], ['Bildirim', 'The notification'], ['Bilgi ve kaynağı', 'A fact and its source']],
  },
  {
    slug: 'golden-frame', grup: 'mobil', ad: 'Golden Frame', renk: '#3b2fa8', yazi: 'ak', durum: durdu, kod: 'mybestpic',
    kisa: ['Videolarının içindeki en iyi fotoğrafları bulur.', 'Finds the best photos hiding in your videos.'],
    ne: [
      'Fotoğraf çekmek yerine video çekmişsin. Golden Frame galerindeki videoları telefonda tarar, en iyi çıktığın anları bulur ve kart destesi gibi önüne dizer. Beğendiğini sağa kaydırınca tam çözünürlüklü fotoğraf olarak kaydeder.',
      'You recorded a video instead of taking photos. Golden Frame scans your gallery videos on the phone, finds the moments you look your best and deals them out like cards. Swipe right and the frame is saved as a full-resolution photo.',
    ],
    maddeler: [
      ['Gözler açık mı, gülüyor mu, kare net mi diye bakar', 'Looks for open eyes, a smile and a sharp frame'],
      ['Yeni video çektiğin gün haber verir', 'Lets you know on days you recorded something'],
      ['Videolar telefondan çıkmaz', 'Videos never leave the phone'],
    ],
    nasil: [
      'Önce videonun tamamına seyrek bakılıyor, sonra yalnız umut veren anların çevresi kare kare inceleniyor. Böylece uzun videolarda daha az pil ve zaman harcanıyor. Benzerleri tutmadığı için yayınlamadım. Nedenleri GitHub’da yazıyor.',
      'The whole video is sampled lightly first, then only the promising moments are examined frame by frame, which saves time and battery on long videos. Similar apps never took off, so I did not release it. My reasons are on GitHub.',
    ],
    not: ['Örnek videolar: Mixkit.', 'Sample footage: Mixkit.'],
    teknik: 'React Native, Expo, Kotlin, Swift, ML Kit', platform: ['Android, iOS', 'Android, iOS'], kapak: 3,
    resimler: [['İlk açılış', 'First launch'], ['Kareler hazır olunca gelen bildirim', 'Notification when frames are ready'], ['Kaydırarak seç', 'Swipe to keep'], ['Kaydedilenler', 'Saved']],
  },
  {
    slug: 'wakecoach', grup: 'mobil', ad: 'WakeCoach', renk: '#2e1f5e', yazi: 'ak', video: 'dik', durum: durdu, kod: 'WakeCoach',
    kisa: ['Uyandığını kanıtlayana kadar susmayan alarm.', 'An alarm that won’t stop until you prove you’re awake.'],
    ne: [
      'Alarm çalınca karşına bağıran bir megafon çıkıyor. Susması için bir işlem çözmen, kartları eşleştirmen ya da bir cümle yazman gerekiyor. Yanlış cevap verirsen bağırmaya devam ediyor.',
      'When the alarm rings, a shouting megaphone takes over the screen. To silence it you solve a sum, match cards or type a sentence. A wrong answer keeps it shouting.',
    ],
    maddeler: [
      ['Telefon yeniden başlasa bile alarm çalar', 'Rings even after the phone restarts'],
      ['Alarmı engelleyebilecek ayarları önceden kontrol eder', 'Checks beforehand which settings could silence it'],
      ['Matematik, hafıza ve yazma görevleri', 'Math, memory and typing missions'],
    ],
    nasil: [
      'Android için Kotlin ile yazıldı. Benzer uygulamalar 2026’da çoğalınca yayınlamadan durdurdum. Neden durdurduğum da GitHub’da yazıyor.',
      'Written in Kotlin for Android. Similar apps multiplied during 2026, so I stopped before release. My reasons are on GitHub too.',
    ],
    teknik: 'Kotlin, Jetpack Compose', platform: ['Android', 'Android'],
    resimler: [['Alarm çalıyor', 'Ringing'], ['Kalktın', 'You’re up'], ['Alarmlar', 'Alarms'], ['Çalar mı?', 'Will it ring?']],
  },
  {
    slug: 'paket-basi', grup: 'mobil', ad: 'Paket Başı', renk: '#b83a18', yazi: 'ak', durum: durdu, kod: 'paket-basi',
    dene: 'https://paket-basi.expo.app',
    kisa: ['Motokuryeye cebine kalan parayı gösterir.', 'Shows couriers what is left after costs.'],
    ne: [
      'Kendi hesabına çalışan motokuryeler için kazanç ve masraf defteri. Kurye elle yazmıyor, kazanç ekranının ya da yakıt fişinin fotoğrafını seçiyor. Uygulama yazıyı telefonda okuyup kayda çeviriyor ve masraflar düşünce kalan parayı gösteriyor.',
      'An earnings and expense log for self-employed motorcycle couriers. Instead of typing, the courier picks a photo of the earnings screen or a fuel receipt. The app reads it on the phone, turns it into an entry and shows what is left after costs.',
    ],
    maddeler: [
      ['Günlük, saatlik ve paket başına net kazanç', 'Net income per day, per hour and per package'],
      ['Yıllık tahmini vergi', 'An estimate of the yearly tax'],
      ['Fotoğraflar telefondan çıkmaz', 'Photos never leave the phone'],
    ],
    nasil: [
      'Eğik çekilmiş fotoğrafı düzelten ve okunan tutarları haftalık toplamla karşılaştıran bir okuma adımı var. Benzerleri tutmadığı için yayınlamadım, tarayıcı sürümü açık.',
      'The reading step straightens tilted photos and checks the amounts against the weekly total. Similar apps never took off, so I did not release it. The browser version is open.',
    ],
    not: ['Ekrandaki bütün tutarlar uydurmadır.', 'All amounts on screen are made up.'],
    teknik: 'React Native, Expo, SQLite, ML Kit, Vision', platform: ['Android, iOS, tarayıcı', 'Android, iOS, browser'],
    resimler: [['Bugün', 'Today'], ['Fotoğraftan kayıt', 'Entry from a photo'], ['Aylık özet', 'The month'], ['Vergi tahmini', 'Tax estimate']],
  },
  {
    slug: 'pos-destek-ajani', grup: 'is', ad: ['POS Destek Ajanı', 'Card Terminal Support Agent'], renk: '#10233b', yazi: 'ak', video: 'yatay', durum: deneme, kod: 'pos-destek-ajani',
    kisa: ['Esnafın POS sorununu çözen yapay zekâ destek ajanı.', 'An AI support agent that sorts out shops’ card terminal problems.'],
    ne: [
      'Esnaf “dünkü param neden eksik yattı?” diye yazıyor. Ajan ödeme şirketinin sistemine bakıyor, kesintileri kalem kalem açıklıyor, çözemediğini insana devrediyor. İade gibi para hareketlerinde yalnız talep açıyor, kararı bir insan veriyor.',
      'A shop owner writes “why was yesterday’s payout short?”. The agent looks into the payment company’s systems, explains each deduction and hands over what it cannot solve. For money movements such as refunds it only files a request, and a person decides.',
    ],
    maddeler: [
      ['Kart numarası yazılırsa yapay zekâya gitmeden gizlenir', 'A card number is masked before it reaches the model'],
      ['168 deneme konuşmasının 167’sinde istenen davranışı gösterdi', 'Behaved as required in 167 of 168 test conversations'],
      ['Konuşma başına maliyet yaklaşık 0,001 dolar', 'About $0.001 per conversation'],
    ],
    nasil: [
      'Her değişiklikten önce yeni deneme konuşmaları yazıldı, sonuç öncesi ve sonrasıyla ölçüldü. 488 Python testi, bir Android uygulaması ve yetkilinin onay ekranı var.',
      'New test cases were written before every change and results measured before and after. It comes with 488 Python tests, an Android app and an approval screen for staff.',
    ],
    not: ['Ekrandaki işyerleri, kartlar ve tutarlar uydurmadır.', 'The shops, cards and amounts shown are made up.'],
    teknik: 'Python, FastAPI, Claude API, Kotlin', platform: ['Sunucu, Android', 'Server, Android'],
    resimler: [['Arızalı cihaza çözüm', 'Help with a faulty terminal'], ['Yetkilinin onayladığı iade', 'A refund approved by staff'], ['Kart numarası uyarısı', 'Card number warning']],
  },
  {
    slug: 'otel-misafir-ajani', grup: 'is', ad: ['Otel Misafir Ajanı', 'Hotel Guest Agent'], renk: '#7d4326', yazi: 'ak', durum: deneme,
    kisa: ['Otel misafirlerini kendi dillerinde yanıtlayan yapay zekâ asistanı.', 'An AI assistant that answers hotel guests in their own language.'],
    ne: [
      'Misafir otoparkı, giriş saatini ya da kahvaltıyı soruyor, ajan otelin kendi bilgi dosyasından yanıtlıyor. Havlu isteği ya da arıza bildirimi gelirse personelin listesine Türkçe bir kayıt düşüyor.',
      'Guests ask about parking, check-in or breakfast and the agent answers from the hotel’s own fact file. A towel request or a fault becomes an entry in Turkish on the staff list.',
    ],
    maddeler: [
      ['Web sitesindeki sohbet kutusu ve WhatsApp için', 'For the website chat box and WhatsApp'],
      ['Bilmediğini uydurmaz, personele aktarır', 'Passes on what it does not know instead of inventing it'],
      ['Şikâyet, iade ve acil durum hep insana gider', 'Complaints, refunds and emergencies always go to a person'],
    ],
    nasil: [
      'WhatsApp bağlantısı yazıldı ama gerçek bir numarayla henüz denenmedi. Web sohbeti baştan sona çalışıyor.',
      'The WhatsApp connection is written but not yet tried with a real number. The web chat works end to end.',
    ],
    not: ['Ekrandaki oteller kurgusaldır.', 'The hotels shown are fictional.'],
    teknik: 'Python, FastAPI, SQLite, Claude API', platform: ['Web, WhatsApp', 'Web, WhatsApp'],
    resimler: [['Misafir sohbeti', 'Guest chat']],
  },
  {
    slug: 'tez', grup: 'is', ad: ['Tez Biçim Denetimi', 'Thesis Format Checker'], renk: '#1f4d3a', yazi: 'ak', durum: ['Yayına hazırlanıyor', 'Getting ready to launch'],
    kisa: ['Tezdeki kenar boşluğu, punto ve başlık hatalarını bulup düzeltir.', 'Finds and fixes margin, type size and heading errors in a thesis.'],
    ne: [
      'Öğrenci Word dosyasını yüklüyor, araç kenar boşluklarını, puntoları, başlıkları ve sayfa numaralarını enstitünün kılavuzuna göre kontrol ediyor. Bulduklarını açık bir raporda gösteriyor, düzeltilebilenleri düzeltilmiş yeni bir dosyada veriyor.',
      'A student uploads a Word file and the tool checks margins, type sizes, headings and page numbers against the university’s guide. It explains what it found and returns a new file with the fixable errors fixed.',
    ],
    maddeler: [
      ['Okulun kuralları hazır değilse kılavuzu okuyup kendisi çıkarır', 'If a school’s rules are not ready, it reads the guide and extracts them'],
      ['Özgün dosyaya dokunmaz', 'Never touches the original file'],
      ['Tez metni hiçbir dış servise gitmez', 'The thesis text is not sent to any outside service'],
    ],
    nasil: [
      'Kurallar okunabilir metin dosyalarında duruyor, yeni bir okul eklemek için kod yazmak gerekmiyor. Dört yüzden fazla otomatik testi var.',
      'The rules live in readable text files, so adding a school takes no code. It has more than four hundred automated tests.',
    ],
    teknik: 'Python, FastAPI', platform: ['Web', 'Web'],
    resimler: [['Rapor', 'The report'], ['Düzeltilmiş dosya', 'The corrected file'], ['Kural onayı', 'Confirming the rules'], ['Telefonda rapor', 'The report on a phone']],
  },
  {
    slug: 'tur-fotograf', grup: 'is', ad: ['Tur Fotoğrafı', 'Tour Photos'], renk: '#0f5c7a', yazi: 'ak', durum: deneme,
    kisa: ['Tekne turu fotoğraflarını QR kartla misafire ulaştırır.', 'Delivers tour photos to guests with a QR card.'],
    ne: [
      'Fotoğrafçı tur başında her gruba bir kart veriyor ve önce kartı çekiyor. Tur bitince fotoğrafları topluca yüklüyor, sistem onları kartlara göre albümlere ayırıyor. Misafir kartındaki kodu okutup yalnız kendi albümünü görüyor ve satın alabiliyor.',
      'The photographer hands each group a card and photographs the card first. After the tour all photos are uploaded at once and sorted into albums by card. Guests scan their code, see only their own album and can buy it.',
    ],
    maddeler: [
      ['Dört dilde misafir sayfası, giriş yapmak yok', 'Guest page in four languages, no sign-in'],
      ['Ödenene kadar filigranlı, sonra tam çözünürlük', 'Watermarked until paid, then full resolution'],
      ['Tur bitince kaçan satışı sonradan yakalar', 'Catches the sales that used to end with the tour'],
    ],
    nasil: [
      'Her işletme yalnız kendi verisini görebiliyor, bunu uygulama değil veritabanının kendisi sağlıyor.',
      'Each business can only see its own data, enforced by the database itself rather than the app.',
    ],
    not: ['Ekrandaki işletme ve rakamlar uydurmadır.', 'The business and numbers shown are made up.'],
    teknik: 'Python, FastAPI, PostgreSQL, React', platform: ['Web', 'Web'],
    resimler: [['Misafire verilen QR kartlar', 'QR cards for the guests'], ['Yükleme ve albümler', 'Upload and albums'], ['Aylık satışlar', 'Sales by day']],
  },
  {
    slug: 'kavurma', grup: 'is', ad: ['Kavurma Planlayıcı', 'Roast Planner'], renk: '#3a241a', yazi: 'ak', durum: deneme,
    kisa: ['Kahve kavurmacısına bugün ne kavuracağını söyler.', 'Tells a coffee roastery what to roast today.'],
    ne: [
      'Siparişleri topluyor, eldeki taze kahveyi düşüyor, kavururken kaybolan ağırlığı hesaba katıyor ve makineye sığacak partilere bölüyor. Sonunda hangi kahveden kaç kilo kavrulacağı ve yeşil çekirdeğin yetip yetmediği ortaya çıkıyor.',
      'It gathers the orders, subtracts fresh stock, allows for the weight lost in roasting and splits the work into batches that fit the machine. The result is how much of each coffee to roast and whether the green beans will last.',
    ],
    maddeler: [
      ['Her rakama tıklayınca nereden geldiğini açıklar', 'Click any number to see where it came from'],
      ['Harmanları bileşenlerine ayırır', 'Breaks blends down into their beans'],
      ['Siparişleri elle ya da Excel dosyasından alır', 'Takes orders by hand or from an Excel file'],
    ],
    nasil: [
      'Hesabın bütünü ekrandan bağımsız test ediliyor. Kavurma ekranı tablet için, büyük düğmelerle yapıldı.',
      'The whole calculation is tested apart from the screens. The roasting screen is made for a tablet, with large buttons.',
    ],
    not: ['Ekrandaki kavurmahane ve siparişler uydurmadır.', 'The roastery and orders shown are made up.'],
    teknik: 'Python, FastAPI, PostgreSQL, React', platform: ['Web, tablet', 'Web, tablet'],
    resimler: [['Plan önerisi', 'Suggested plan'], ['Paketleme', 'Packing'], ['Raporlar', 'Reports']],
  },
  {
    slug: 'havuz-bahce', grup: 'is', ad: ['Havuz ve Bahçe Bakım', 'Pool and Garden Care'], renk: '#0b625d', yazi: 'ak', durum: deneme,
    kisa: ['Havuz ve bahçe bakımını fotoğraflı rapora çevirir.', 'Turns pool and garden maintenance into photo reports.'],
    ne: [
      'Teknisyen telefonda bugünkü listesini görüyor, havuzun ölçümlerini ya da bahçede yapılan işleri işaretleyip fotoğraf ekliyor. Ev sahibine giriş yapmadan açılan, tarihli bir rapor bağlantısı gidiyor. Yönetici de günün özetini görüyor.',
      'The technician sees today’s list on the phone, records pool readings or garden work and adds photos. The owner gets a dated report link that opens without signing in, and the manager sees the day at a glance.',
    ],
    maddeler: [
      ['İnternet yokken de çalışır, bağlantı gelince gönderir', 'Works offline and sends when the connection returns'],
      ['Aralık dışı su ölçümünü işaretler', 'Flags water readings that are out of range'],
      ['Rapor Türkçe ya da İngilizce', 'Reports in Turkish or English'],
    ],
    nasil: [
      'Mağazadan indirmek gerekmiyor, tarayıcıdan ana ekrana ekleniyor. Uçak modunda alınan kayıtların kaybolmadığı denendi.',
      'No store download: it is added to the home screen from the browser. Records made in airplane mode were tested to survive.',
    ],
    teknik: 'Python, FastAPI, PostgreSQL, React, PWA', platform: ['Web, telefon', 'Web, phone'],
    resimler: [['Bugünkü ziyaretler', 'Today’s visits'], ['Ziyaret formu', 'Visit form'], ['Ev sahibine giden rapor', 'The owner’s report'], ['Yönetici özeti', 'Manager’s view']],
  },
  {
    slug: 'basvuru-autofill', grup: 'arac', ad: ['Başvuru Autofill', 'Application Autofill'], renk: '#187040', yazi: 'ak', durum: calisiyor, kod: 'basvuru-autofill',
    kisa: ['İş başvuru formlarını tek tıkla doldurur.', 'Fills in job application forms with one click.'],
    ne: [
      'Bilgilerini bir kez kaydediyorsun, Chrome eklentisi başvuru formlarını senin yerine dolduruyor. Emin olduğu alanı yeşil, tahmin ettiğini sarı çerçeveyle gösteriyor. Gönder düğmesine hep sen basıyorsun.',
      'You save your details once and this Chrome extension fills application forms for you. Fields it is sure of get a green frame, guesses a yellow one. You always press send yourself.',
    ],
    maddeler: [
      ['Türkçe ve İngilizce formları tanır', 'Understands Turkish and English forms'],
      ['Tanımadığı alanı bir kez öğretirsin', 'Teach it an unknown field once'],
      ['Bilgilerin yalnız kendi tarayıcında kalır', 'Your data stays in your own browser'],
    ],
    nasil: [
      'Sunucu, hesap ya da yapay zekâ servisi yok. Alanları etiketlerine bakan kurallarla eşleştiriyor.',
      'No server, account or AI service. It matches fields with rules that read their labels.',
    ],
    not: ['Ekrandaki kişi uydurmadır.', 'The person shown is made up.'],
    teknik: 'TypeScript, Chrome Manifest V3', platform: ['Chrome', 'Chrome'],
    resimler: [['Doldurulmuş form', 'A filled form'], ['Öğretme', 'Teaching a field'], ['Ayarlar', 'Settings'], ['Eklenti penceresi', 'The popup']],
  },
  {
    slug: 'yz-gorunurluk', grup: 'arac', ad: ['Yapay zekâ kimi öneriyor?', 'Who does AI recommend?'], renk: '#e0e5ed', yazi: 'kara', durum: calisiyor,
    kisa: ['Yapay zekânın hangi markaları önerdiğini ölçer.', 'Measures which brands an AI assistant recommends.'],
    ne: [
      'Claude’a kahveyle ilgili aynı 50 soruyu düzenli aralıklarla soruyor ve yanıtlarda hangi markaların, hangi sitelerin geçtiğini sayıyor. Böylece yapılan bir değişikliğin işe yarayıp yaramadığı sayıyla görülüyor.',
      'Asks Claude the same 50 coffee questions at regular intervals and counts which brands and sites the answers mention, so you can see in numbers whether a change made a difference.',
    ],
    maddeler: [
      ['Ölçümden ölçüme karşılaştırma', 'Comparison from one run to the next'],
      ['Kaynak gösterilen sitelerin listesi', 'A list of the sites cited as sources'],
      ['Her soru üç kez sorulur, 150 yanıt yaklaşık 2 dolar tutar', 'Each question is asked three times; 150 answers cost about $2'],
    ],
    nasil: [
      'Yanıtlar tek dosyalık bir veritabanında saklanıyor. ChatGPT ve Gemini bağlantıları da yazıldı ama henüz ölçüm yapılmadı.',
      'Answers are kept in a single-file database. Connections to ChatGPT and Gemini are written but have not been measured yet.',
    ],
    not: ['Ekrandaki rakamlar uydurma veriyle üretildi.', 'The numbers on screen come from made-up data.'],
    teknik: 'Python, SQLite, Claude API', platform: ['Bilgisayar', 'Computer'],
    resimler: [['Haftalık eğilim', 'Weekly trend'], ['Marka ve kaynak tabloları', 'Brand and source tables']],
  },
  {
    slug: 'kota', grup: 'arac', ad: ['Kota', 'Quota'], renk: '#d9e0e8', yazi: 'kara', durum: calisiyor, kod: 'kota-gostergesi',
    kisa: ['Claude Code hakkını hangi sohbetin harcadığını gösterir.', 'Shows which chat is using up your Claude Code allowance.'],
    ne: [
      'Claude Code kullananlar için küçük bir Windows penceresi. Masaüstündeki simgeye çift tıklıyorsun, haftalık kotanın ne kadarının dolduğunu ve en çok hangi sohbetin harcadığını görüyorsun.',
      'A small Windows window for Claude Code users. Double-click the desktop icon to see how full the weekly quota is and which chat used the most.',
    ],
    maddeler: [
      ['Pencereyi kapatınca arkada hiçbir şey çalışmaz', 'Nothing keeps running once the window closes'],
      ['Kendisi kota harcamaz', 'Uses no quota itself'],
      ['Bilgisayardaki kayıtları okur, internete göndermez', 'Reads local logs and sends nothing out'],
    ],
    nasil: ['Kurulacak paket yok, Node.js ve tek bir HTML sayfasından oluşuyor.', 'No packages to install: just Node.js and one HTML page.'],
    not: ['Ekrandaki sohbetler örnektir.', 'The chats shown are samples.'],
    teknik: 'Node.js, HTML', platform: ['Windows', 'Windows'],
    resimler: [['Örnek pencere', 'The window with sample data']],
  },
  {
    slug: 'renk', grup: 'arac', ad: ['Renk Analizi Deneyi', 'Colour Analysis Experiment'], renk: '#efd9e3', yazi: 'kara', durum: ['Deney', 'Experiment'], kod: 'renk-analizi-deney',
    kisa: ['Fotoğrafa konan beyaz kâğıt ışık farkını siler mi, onu ölçer.', 'Tests whether a white sheet of paper can cancel out the lighting in a photo.'],
    ne: [
      '“Sana hangi renk yakışır” uygulamaları aynı kişiye her fotoğrafta başka sonuç veriyor. Bu araç, kareye konan beyaz bir kâğıtla ışığın etkisi silinince sonucun sabitlenip sabitlenmediğini ölçüyor.',
      'Apps that tell you which colours suit you give a different answer for every selfie. This tool measures whether a white sheet of paper in the frame can cancel out the lighting and keep the answer steady.',
    ],
    maddeler: [
      ['Ten, saç ve göz rengini ayrı ayrı ölçer', 'Measures skin, hair and eye colour separately'],
      ['Düzeltmeden önceki ve sonraki farkı yan yana koyar', 'Puts the spread before and after correction side by side'],
      ['Kareler bilgisayardan çıkmaz', 'Photos never leave the computer'],
    ],
    nasil: ['Araç yapay örneklerle doğrulandı. Gerçek fotoğraflarla ölçüm henüz yapılmadı.', 'The tool has been verified on synthetic samples. It has not been run on real photos yet.'],
    not: ['Ekrandaki 72 kare yapay örnektir, gerçek fotoğraf sonucu değildir.', 'The 72 frames shown are synthetic samples, not results from real photos.'],
    teknik: 'JavaScript, MediaPipe', platform: ['Tarayıcı', 'Browser'],
    resimler: [['Sonuç sayfası', 'Results page']],
  },
];

// Ayrı sayfası olmayan küçük işler: [ad, açıklama, bağlantı ya da null]
export const digerleri = [
  [['Araç teklif karşılaştırma', 'Car offer comparison'], ['Arabanı satarken alıcı platformların tekliflerini yan yana koyan deneme sitesi.', 'A demo site that puts offers from car-buying platforms side by side.'], 'https://arac-teklif-demo.expo.app'],
  [['Reklam videoları', 'Ad videos'], ['Kendi uygulamalarım için kodla üretilen dikey reklam filmleri.', 'Vertical ad films for my own apps, generated with code.'], null],
  [['Fikir tarama', 'Idea finder'], ['Forumlarda ve mağaza yorumlarında tekrar eden ihtiyaçları bulan araç.', 'A tool that finds recurring needs in forums and store reviews.'], null],
];

// İlk öğrenme projeleri (2020-2024): [depo, açıklama]
export const ilkler = [
  ['LibraryProject', ['Kütüphane yönetimi, ASP.NET Core', 'Library management, ASP.NET Core']],
  ['FontResize', ['Telefonda yazı boyutunu değiştiren deneme, Android', 'Changing the text size on a phone, Android']],
  ['ChatApp', ['Sohbet uygulamasının sunucusu, PHP', 'Backend of a chat app, PHP']],
  ['Breakout-Clone', ['Tuğla kırma oyunu, Unity', 'Brick breaker, Unity']],
  ['SnakeGame', ['Yılan oyunu, Python', 'Snake, Python']],
  ['IblackJack', ['Blackjack, Python', 'Blackjack, Python']],
  ['TicTacToe', ['XOX oyunu, Python', 'Tic-tac-toe, Python']],
  ['CatGame', ['Kedi oyunu, Python', 'A cat game, Python']],
];

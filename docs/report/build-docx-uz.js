/*
 * Builds the Uzbek translation of the report.
 *
 * This document is NOT the submission. The module is taught and assessed in
 * English and the English document is what goes to Canvas; this one exists so
 * that the author can check the argument in their first language, and so that
 * a claim that reads well in English can be seen for what it says.
 *
 * It is built from the same figures and the same structure as the English
 * document, through the same docx-common.js, so the two cannot drift apart in
 * layout. Only the words differ. When a section changes in English it has to
 * be changed here too; nothing checks that automatically.
 *
 * Usage, from the repository root:
 *   NODE_PATH=<folder holding node_modules> node docs/report/build-docx-uz.js
 */

const common = require("./docx-common");
const {
  p, h1, h2, cell, table, coverLine, write,
  Paragraph, TextRun, PageBreak, Table, TableRow, WidthType,
} = common;

// The English document counts "Figure"; this one counts "Rasm", which keeps
// the two sequences separate inside Word.
const figure = (file, width, height, caption) =>
  common.figure("Rasm", file, width, height, caption);

const WORDS = process.argv[2] || "2,010";

/* ---------- cover -------------------------------------------------------- */

const cover = [
  new Paragraph({ text: "", spacing: { after: 900 } }),
  coverLine("Java tilida bir o'yinchili Battleship o'yini", { bold: true, size: 36 }),
  coverLine("Dizayn, amalga oshirish va testlash", { bold: true, size: 36 }),
  new Paragraph({ text: "", spacing: { after: 1100 } }),

  coverLine("Mavlonbek Sultonbekov", { bold: true, size: 26 }),
  new Paragraph({ text: "", spacing: { after: 120 } }),
  coverLine("SID: 2413667", { bold: true, size: 24 }),
  new Paragraph({ text: "", spacing: { after: 240 } }),
  coverLine("Kurs: BEng Computer Science", { size: 24, smallCaps: true }),
  new Paragraph({ text: "", spacing: { after: 240 } }),
  coverLine("Modul rahbari:", { bold: true, size: 24 }),
  new Paragraph({ text: "", spacing: { after: 1100 } }),

  coverLine("MOD004883 Advanced Object-Oriented Programming moduli", { size: 22, smallCaps: true }),
  coverLine("Element 010, Komponent 2 talablari uchun topshirilgan hisobot", { size: 22, smallCaps: true }),
  new Paragraph({ text: "", spacing: { after: 450 } }),

  coverLine("School of Computing and Information Science", { size: 22, smallCaps: true }),
  coverLine("Anglia Ruskin University", { size: 22, smallCaps: true }),
  coverLine("11/12/2026", { size: 22 }),
  new Paragraph({ text: "", spacing: { after: 450 } }),

  coverLine("1-8-bo'limlar so'zlar soni: " + WORDS + " (inglizcha asl nusxada)", { size: 20 }),
  coverLine("Bu hujjat - topshiriladigan inglizcha hisobotning o'zbekcha tarjimasi.", { size: 20, bold: true }),
  coverLine("Rasmiy nusxa - MOD004883-Component2-Report.docx.", { size: 18, italics: true }),
  new Paragraph({ children: [new PageBreak()] }),
];


const frontMatter = common.frontMatter("Mundarija", "Rasmlar ro'yxati", "Rasm");

/* ---------- the report --------------------------------------------------- */

const body = [];

body.push(h1("1. Kirish"));
body.push(p("Ushbu hisobot MOD004883 moduli uchun Java tilida yozilgan bir o'yinchili Battleship o'yinining rejalashtirilishi, dizayni, amalga oshirilishi va testlanishini tasvirlaydi. O'yinchi kompyuter joylashtirgan olti kemali flot yashiringan to'rga o't ochadi. Standart taxta o'n katakka o'n katak va o'yin har bir kema cho'kkanda tugaydi; qiyinlik darajasi to'r o'lchamini o'zgartiradi va o'qlarni cheklaydi, shuning uchun o'yinni yutqazish ham mumkin."));
body.push(p("Hisobot ish bajarilgan tartibda tuzilgan: talablar, kod yozilishidan oldin tayyorlangan reja, dizayn qarorlari, testlash va baholash."));

body.push(h1("2. Talablar va rejalashtirish"));
body.push(h2("2.1 Topshiriqdan olingan talablar"));
body.push(p("Topshiriq qoidalarni belgilab bergan va ular muhokama qilinmaydigan shart sifatida qabul qilindi: o'n katakka o'n katak to'r to'rt katakli bitta Battleship, uch katakli ikkita Cruiser va ikki katakli uchta Destroyer'ni yashiradi; hech biri ustma-ust tushmaydi va bir-biriga tegmaydi; tegmagan o'q ko'k, tekkani qizil; o'yin barcha kemalar cho'kkanda tugaydi."));
body.push(p("Topshiriq, shuningdek, kemalari qo'zg'almas va koordinatalari klaviaturadan kiritiladigan oddiy o'yindan yuqoriga ko'taradigan kengaytmalarni sanaydi. Bu bosqichda tasodifiy joylashtirish va sichqoncha bilan boshqariladigan interfeys tanlandi; qiyinlik darajalari va ikki o'yinchi rejimi keyinga qoldirildi, chunki to'liq ishlaydigan kichikroq ilova tugallanmagan kattaroq ilovadan qimmatliroq deb baholandi. Qiyinlik darajalari aslida keyinroq qo'shildi, buni 4.4-bo'lim qayd etadi."));
body.push(p("Ikki masala qaror talab qildi. Topshiriq kemalar tegmasligi kerakligini aytadi, lekin burchakda uchrashish tegish hisoblanadimi - buni aytmaydi; ushbu loyiha diagonal tegishni ham tegish deb qabul qiladi. 3-hafta ma'ruzasi xuddi shu o'yinni boshqacha nomlangan flot bilan ko'rsatadi; topshiriq asosiy manba hisoblanadi, shuning uchun uning tarkibi tanlandi."));

body.push(h2("2.2 Ish qanday rejalashtirilgan"));
body.push(p("Ish bir kishi tomonidan bajarilgani uchun rivojlanish iterativ jamoa jarayoni emas, 5-hafta ma'ruzasi tavsiya qilganidek, sharsharasimon (waterfall) ketma-ketlikda bordi. Rejalashtirish hujjati ilova kodi umuman mavjud bo'lishidan oldin tayyorlandi: unda talablar qayd etilgan, topshiriq talab qilgan narsalar loyihaning o'z qo'shimchalaridan ajratilgan va dastlabki arxitektura belgilangan. U o'zgartirilmasdan saqlab qolindi, shuning uchun reja bilan natija o'rtasidagi farqlarni 4.4-bo'limda halol ko'rsatish mumkin."));

body.push(h2("2.3 Dastlabki use case modeli"));
body.push(p("Yagona aktor - inson o'yinchi: u o'yinni boshlaydi, nishon tanlaydi, tegdi yoki tegmadi degan javobni oladi, g'alabani ko'radi va o'yinni qaytadan boshlaydi. Tasodifiy joylashtirish o'yinchi bajaradigan ish emas, balki o'yinni boshlash va qaytadan boshlash ichiga kiradi - shuning uchun u tizim ichida chizilgan."));
body.push(...figure("docs/diagrams/figure-B-use-case-model.png", 340, 416, "Dastlabki use case modeli. Yagona aktor - o'yinchi; tasodifiy joylashtirish o'yinni boshlash va qaytadan boshlash ichiga kiradi."));

body.push(h2("2.4 Dastlabki ketma-ketlik modeli"));
body.push(p("Diagramma bitta o'qni kuzatadi: o'yinchi katakni bosadi, oyna kontrollerdan o't ochishni so'raydi, kontroller esa yo o'yin tugagani uchun rad etadi, yo koordinatani taxtaga uzatadi va taxta to'rtta natijadan birini qaytaradi. Ikkala muqobil yo'l ko'rsatilgan, chunki takroriy o'q qoidasi va o'yinning tugashi - kontroller xulq-atvorining asosiy qismi aynan shu yerda."));
body.push(...figure("docs/diagrams/figure-C-sequence-model.png", 330, 494, "Bitta o'q uchun dastlabki ketma-ketlik modeli, takroriy o'q va o'yin tugagan holatlari bilan."));

body.push(h2("2.5 Dastlabki class modeli"));
body.push(p("Bu - rejalashtirilgan model, tayyor kod emas: `Board` olti kemadan tashkil topadi, kema koordinatalardan iborat, placer taxtani to'ldiradi va kontroller ikkalasini boshqaradi."));
body.push(...figure("docs/diagrams/figure-A-initial-class-model.png", 560, 336, "Dastlabki class modeli - kod yozilishidan oldin rejalashtirilgani."));

body.push(h1("3. Dizayn qarorlari va ularning asosi"));
body.push(p("Ilova to'rt qatlamga bo'lingan: holat va qoidalarni saqlovchi model, flot yaratuvchi servis, o'yin hayot tsiklini boshqaruvchi kontroller va uni chizuvchi interfeys. Bu 6-hafta ma'ruzasidagi Model-View-Controller andozasiga amal qiladi va shuning uchun tanlangan: qoidalarni oyna ochmasdan testlash mumkin."));
body.push(p("Uch xil kema subclass emas: topshiriq ularni faqat uzunligi bilan farqlaydi, ota-klassida yo'q hech qanday xulq qo'shmaydigan subclass esa ma'nosiz murakkablik keltiradi, shuning uchun bitta `Ship` klassi `ShipType` enum'ini ushlab turadi. Joylashuv qonuniymi yoki yo'qligini faqat `Board` hal qiladi, generator esa o'zi tanlagan pozitsiyalarni hech qachon baholamaydi - shuning uchun kemalar tegmasligi haqidagi qoida aynan bitta metodda turadi. Bu 7-hafta ma'ruzasidagi DRY prinsipi."));
body.push(p("`Board` o'z kemalarini hech qachon tashqariga bermaydi, kontroller esa taxtaga yo'l ochmaydi; shuning uchun interfeys faqat taxta o'lchamini, o't ochilgan har bir katakning natijasini, hisoblagichlarni va o'yin tugaganini oladi - to'rni chizish uchun yetarli, kemalar qayerdaligini oshkor qilish uchun yetarli emas. `Board` har bir kemani `ShipStatus` ga qisqartiradi, shunda dushman floti pozitsiyalari modeldan chiqmasdan ro'yxatlanadi."));
body.push(p("Qiyinlik darajasi to'r o'lchamini va o'qlar sonini o'zgartiradi, boshqa hech narsani, chunki flotni topshiriq belgilab qo'ygan. Ikkalasi ham modelda, `Difficulty` enum'ida turadi, lekin o'q chegarasini kontroller majburlaydi, chunki ruxsat etilgan o'qlar bitta seansga tegishli fakt, taxta esa faqat kataklar va kemalarni biladi. Nihoyat, ishga tushganda cross-platform look and feel so'raladi, chunki ba'zi tizim look and feel'lari tugmaning fon rangini e'tiborsiz qoldiradi, topshiriq esa ko'k va qizil kataklarni talab qiladi."));

body.push(h1("4. Amalga oshirish"));
body.push(h2("4.1 Ilova qanday qurilgan"));
body.push(p("3-bo'limda tasvirlangan to'rt qatlamda o'n to'rtta klass, 1,866 qator Java kodi joylashgan. `Coordinate` - `equals` va `hashCode` ni qayta aniqlagan o'zgarmas katak manzili; ularsiz takroriy o'q tanib olinmas edi. `Ship` konstruktori kerakli uzunlikdagi to'g'ri, uzluksiz chiziq bo'lmagan har qanday narsani rad etadi. `Board` kemalar va o'qlar tarixiga egalik qiladi va joylashuv bo'yicha yagona hokimiyat: chegaradan tashqaridagi yoki mavjud kemadan bir qator va bir ustun ichidagi har qanday katakni rad etadi - diagonal qoida aynan shunday majburlanadi."));
body.push(p("`RandomShipPlacer` flotni eng uzun kemadan boshlab quradi, chunki to'rt katakli Battleship'ni bo'sh taxtaga qo'yish ancha kam urinish sarflaydi. Bitta kemaga ikki yuz urinish, butun flotga yuz marta qayta boshlash beriladi; ular tugaganda cheksiz aylanish emas, istisno chiqariladi. `GameController` o'qlarni taxtaga uzatadi, o'q va tegishlarni sanaydi, hamda o'yin yutilganmi, o'q chegarasida yutqazilganmi yoki hali davom etayotganini hal qiladi. Interfeysda `CellStyle` bitta katakning rangi va belgisini qaytaradi va hech qanday komponentga tegmaydi, shuning uchun talab qilingan ranglarni displeysiz tekshirish mumkin; `BoardPanel` esa yorliqlangan to'rni chizadi va bosishni o'zining listener interfeysi orqali xabar qiladi."));
body.push(h2("4.2 Obyektga yo'naltirilgan tushunchalar"));
body.push(p("Topshiriq o'n to'rtta tushunchani sanaydi va ularning ko'pini kutadi. O'n uchtasi namoyish etilgan; quyidagi jadval har birining kodda qayerda uchrashini ko'rsatadi, yo'q bittasi esa 7.4-bo'limda izohlangan."));
body.push(table([1800, 7000], [
  ["Tushuncha", "Loyihada qayerda uchraydi"],
  ["Encapsulation", "Har bir maydon private, kolleksiyalar nusxalanib kiradi va o'zgartirib bo'lmaydigan holda qaytadi; flot ro'yxatlanganda ham kemalar oshkor qilinmaydi"],
  ["Abstraction", "`ShipType`, `ShotResult` va `Difficulty` dasturga kerak narsani nomlaydi, qanday saqlanishini oshkor qilmasdan"],
  ["Inheritance", "`GameWindow` klassi `JFrame` dan meros oladi"],
  ["Polymorphism", "Swing listener va komponentlarni ularning e'lon qilingan turlari orqali ishlatadi"],
  ["Interfaces", "`BoardPanel` o'zining `ShotListener` interfeysini e'lon qiladi, shunda to'r bosishni uning ma'nosini bilmasdan xabar qila oladi; har katakda `ActionListener` ham bor"],
  ["State", "Kemaning tegishlari va taxtaning o'qlar tarixi"],
  ["Constructors", "To'g'rilikni kafolatlash uchun: noto'g'ri `Ship` yaratib bo'lmaydi"],
  ["Overloading", "`Board` ning ikkita konstruktori, ikkita `createBoard` va ikkita `newGame` metodi"],
  ["Overriding", "`Coordinate` da `equals`, `hashCode` va `toString`; `Difficulty` da `toString`, shunda combo box'ga renderer kerak bo'lmaydi"],
  ["Accessor methods", "`GameController` ning deyarli hammasi o'yinni o'zgartirmay o'qiydi, shunda interfeys o'yinni qo'lga olmasdan chiza oladi; mos keluvchi mutatorlar ataylab yo'q"],
  ["Design pattern", "Observer: `BoardPanel` bosishni `ShotListener` orqali e'lon qiladi va kim eshitayotganini ham, buning ma'nosini ham bilmaydi"],
  ["Architectural pattern", "To'rt paket bo'ylab Model-View-Controller"],
  ["Collections", "Pozitsiyalar uchun list, chunki tartib muhim; tegishlar uchun set, chunki katakka bir marta tegiladi; tarix uchun map, chunki takror qoidasi kalit bor-yo'qligi masalasi"],
  ["Exceptions", "Noto'g'ri argumentlar, tugagan o'yinga otilgan o'q va urinishlari tugagan generator e'tiborsiz qoldirilmay, rad etiladi"],
]));
body.push(new Paragraph({ text: "", spacing: { after: 160 } }));
body.push(h2("4.3 Yakuniy class modeli"));
body.push(...figure("docs/diagrams/figure-D-final-class-model.png", 540, 506, "Yakuniy kodning class modeli. 3-rasm bilan solishtiring: sakkizta klass qo'shilgan, lekin har bir bog'liqlik hamon ichkariga yo'nalgan."));
body.push(p("Tayyor modelda o'n to'rtta klass bor, rejada oltita edi. Har bir bog'liqlik hamon ichkariga yo'naladi, modelda esa Swing haqida hech narsa yo'q."));
body.push(h2("4.4 Dastlabki rejadan farqlar"));
body.push(p("Beshta o'zgarish qilindi. Kema turlari subclass emas, enum bilan birikkan bitta klass bo'ldi. JUnit o'rnini oddiy Java harness'lari egalladi, uning narxi 7.3-bo'limda. O'yin tugaganini tekshiruvchi qulf, sessiya fakti bilan to'r qoidasi orasidagi farq aniq bo'lgach, kontrollerga ketdi. Bitta klass deb rejalashtirilgan interfeys to'rtta bo'ldi. Beshinchisi - rejaning o'zi qarshi chiqqani: 2.1-bo'limda keyinga qoldirilgan qiyinlik darajalari qolgan ish tugagach qo'shildi, chunki `Board` allaqachon o'z o'lchamini konstruktor argumenti sifatida olardi va u argument allaqachon testlangan edi."));

body.push(h1("5. Izohlangan ekran tasvirlari"));
body.push(p("Quyidagi rasmlar ishlayotgan ilovani uning o'z tugmalari orqali boshqarib olingan. Flot generatoriga 2026 urug'i bilan tasodifiy manba beriladi, shuning uchun xuddi shu rasmlarni qayta olish mumkin; ilovaning o'zi esa soatdan urug' oladi."));
body.push(...figure("docs/screenshots/01-new-game.png", 300, 270, "Yangi o'yin. Yuzta katakning hammasi ochilmagan, flot to'r yonida ro'yxatlangan, hisoblagichlar nolda: yetmishta o'q va o'n oltita kema katagi. Kema turgan katakni suvdan ajratib turadigan hech narsa yo'q."));
body.push(...figure("docs/screenshots/02-in-progress.png", 300, 270, "O'yin davomida. Tegmagan o'qlar ko'k rangda va kichik nuqta bilan, tekkanlari esa qizil rangda va xoch bilan belgilanadi. O't ochilgan katak o'chiriladi, shuning uchun ikkinchi bosish hech narsa qilmaydi. Bitta Destroyer allaqachon cho'kkan va ro'yxatda chizib tashlangan."));
body.push(...figure("docs/screenshots/03-ship-sunk.png", 300, 270, "Flotning yarmi cho'kkan. Yigirmata o'qdan keyin uchta kema chizib tashlangan. Cho'ktirishni yakunlagan katak to'qroq qizil rangga kiradi va xoch o'rniga to'ldirilgan kvadrat ko'rsatadi; o'sha kemaga oldinroq tekkan kataklar esa ochroq qizil bo'lib qoladi, chunki har bir katak unga tekkan o'qning natijasini saqlaydi."));
body.push(...figure("docs/screenshots/04-victory-board.png", 300, 270, "G'alaba. Flot yetmishta o'qdan ellik oltitasida yo'q qilingan. O'n oltita kema katagining hammasi endi qizil va ularni ekranda sanash mumkin: to'rttalik bitta qator, uchtalik ikkita va ikkitalik uchta, hech biri yon tomoni yoki burchagi bilan tegmagan. Kulrang kataklar - umuman o't ochilmaganlari."));
body.push(...figure("docs/screenshots/05-victory-message.png", 240, 94, "G'alaba xabari. Muloqot oynasi o'yin tugaganini va sarflangan o'qlar sonini bildiradi."));
body.push(...figure("docs/screenshots/06-after-restart.png", 300, 270, "Yangi o'yindan keyin. Taxta va ikkala hisoblagich tozalangan. Rasm 5-rasmdan farq qilmaydi, mohiyat ham shunda: tugagan o'yindan hech narsa qolmaydi va yangi flot yana yashirinadi."));
body.push(...figure("docs/screenshots/07-second-victory-board.png", 300, 270, "Ikkinchi o'yin, yutilgan. Tozalangan taxta hech qachon o'ynalmagan taxtaga aynan o'xshagani uchun ikkinchi o'yin ham oxirigacha o'ynaldi. Uning floti boshqa kataklarda joylashgan va ellik to'qqizta o'q ketgan - aynan shu kemalar qayta joylashtirilganini, eskisi qayta ishlatilmaganini ko'rsatadi."));
body.push(...figure("docs/screenshots/08-easy-board.png", 300, 274, "Easy darajasi. Boshqa daraja tanlansa, to'r qaytadan quriladi. Taxta o'n ikkiga o'n ikki, yorliqlar L va 12 gacha boradi, va bir yuz qirq to'rtta o'q beriladi: har katakka bittadan, shuning uchun bu darajada yutqazib bo'lmaydi."));
body.push(...figure("docs/screenshots/09-hard-out-of-shots.png", 290, 257, "Hard darajasida yutqazish. Taxta sakkizga sakkiz va atigi qirqta o'q beriladi. Bu yerda o'qlar qidirilmay, ketma-ket otilgan va uchta kema suzib yurgan holda tugagan; pastki uch qatorga umuman tegilmagan."));
body.push(...figure("docs/screenshots/10-out-of-shots-message.png", 290, 90, "O'q tugadi xabari. Muloqot oynasi yetib borilgan chegarani va flotning qancha qismi omon qolganini aytadi."));

body.push(h1("6. Testlash"));
body.push(h2("6.1 Unit testlash"));
body.push(p("Testlash rivojlanish bilan birga bordi: har bir klass keyingisi yozilishidan oldin tekshirildi, va har bir tekshiruv avval yiqilgan holda ko'rildi, chunki hech qachon yiqilmagan tekshiruv noto'g'ri narsani tekshirayotgan bo'lishi mumkin. Tekshiruvlar JUnit testlari emas, oddiy Java klasslari. Ular macOS'da OpenJDK 23.0.2 ustida ishga tushirilgan; `javac -Xlint:all` ham, `javadoc` ham hech qanday ogohlantirish bermaydi."));
body.push(p("Uch yuz o'n oltita tekshiruv o'tadi; ular to'g'ri va noto'g'ri qurishni, to'rtala chegarani, ustma-ustlikni, sakkiz yo'nalishdagi tegishni, tegishlar va o'tkazib yuborishlarni, takroriy o'qlarni, cho'kishni, g'alabani, yutqazishni va qayta boshlashni qamraydi. Belgi rangi har bir katak rangiga nisbatan o'lchanadi va WCAG yirik matn uchun talab qiladigan uchga bir kontrast nisbatidan o'tishi shart: oq rang tegmagan o'qda 3.68, tekkanida 4.23, cho'kkanida 9.01 ga yetadi. O'chirilgan tugma odatda ishlatadigan kulrang esa atigi 1.29, 1.48 va 3.16 beradi - shuning uchun rang aniq belgilanadi."));
body.push(p("Generator muammo tug'dirdi. `Board` kemalar qayerdaligini yashiradi - o'yin uchun bu to'g'ri, lekin yaratilgan flotni tekshirishning oddiy yo'lini qoldirmadi. Klassni faqat testga kerak bo'ladigan getter bilan zaiflashtirish o'rniga, tekshiruvlar har bir katakka o't ochadi va kemalarni bir-biriga tegib turgan tegishlar guruhi sifatida qayta tiklaydi; o'lchamlari to'rt, uch, uch, ikki, ikki va ikki bo'lgan oltita guruh flot tarkibini, ustma-ustlik yo'qligini va ajralish qoidasini bir vaqtda isbotlaydi."));
body.push(p("O'yinni haqiqatan ham yutqazish mumkinmi degan savolni bitta misol bilan hal qilib bo'lmaydi, shuning uchun kontroller Hard darajasida o'nta urug' bilan oxirigacha o'ynaladi. Tekshiruvlarni avval yozish nuqson ham topdi: Battleship sig'maydigan kichik taxtada `Random.nextInt` ga musbat bo'lmagan chegara yetib borgan va Java kutubxonasi ichidan istisno chiqqan edi; endi generator taxtadan uzun kemani rad etadi."));
body.push(h2("6.2 Funksional testlash"));
body.push(p("Unit tekshiruvlar interfeysning to'g'ri ishlashini ko'rsata olmaydi, shuning uchun tayyor o'yin qo'lda o'ynab ko'rildi. Quyidagi o'n beshta holatning har biri ishlayotgan ilovada klaviatura va sichqoncha orqali bajarildi, natija esa koddan emas, ekrandan o'qib olindi. O'n beshtadan beshtasi qiyinlik darajasini qamraydi, jumladan interfeys o'yinchini o'zidan himoya qiladigan holat: daraja o'zgarishi davom etayotgan o'yinni yo'q qilishidan oldin u so'raydi."));
body.push(table([700, 2600, 3100, 2400], [
  ["#", "Harakat", "Kutilgan natija", "Kuzatilgan"],
  ["F1", "Ilovani ishga tushirish", "100 ta ochilmagan katak, o'q yo'q, olti kema ro'yxatda", "O'tdi, 5-rasm"],
  ["F2", "Bo'sh katakni bosish", "Ko'k; o'q +1, tegish o'zgarmaydi", "O'tdi, 6-rasm"],
  ["F3", "Kema katagini bosish", "Qizil; o'q +1, tegish +1", "O'tdi, 6-rasm"],
  ["F4", "Allaqachon o't ochilgan katakni bosish", "Hech narsa o'zgarmaydi", "O'tdi; katak o'chirilgan"],
  ["F5", "Kemaning oxirgi katagiga tegish", "To'q qizil, kema chizib tashlanadi, Sunk oshadi", "O'tdi, 6 va 7-rasm"],
  ["F6", "Butun flotni cho'ktirish", "G'alaba oynasi va umumiy o'q soni", "O'tdi, 8 va 9-rasm"],
  ["F7", "G'alabadan keyin bosish", "Hech narsa bo'lmaydi", "O'tdi; to'r o'chirilgan"],
  ["F8", "New Game tugmasini bosish", "Taxta va hisoblagichlar tozalanadi, yangi flot", "O'tdi, 10-rasm"],
  ["F9", "Ochilgan flotni sanash", "Bitta 4, ikkita 3, uchta 2, hech biri tegmagan", "O'tdi, 8-rasm"],
  ["F10", "Ikkinchi o'yinni yutish", "Boshqa kataklarda boshqa flot", "O'tdi, 11-rasm"],
  ["F11", "Easy ni tanlash", "To'r 12x12 qayta quriladi, yorliqlar L va 12 gacha, 144 o'q", "O'tdi, 12-rasm"],
  ["F12", "Hard ni tanlash", "To'r 8x8 qayta quriladi, 40 o'q", "O'tdi; 64 katak, 0 / 40"],
  ["F13", "Hard'da hamma o'qni sarflash", "O'q tugadi oynasi, to'r o'chadi, kemalar tirik qoladi", "O'tdi, 13 va 14-rasm"],
  ["F14", "O'yinning ikkinchi o'qidan keyin darajani almashtirish", "Avval so'raydi; rad etilsa o'yin o'zgarmaydi", "O'tdi; hamon Hard, 2 / 40, holat satri o'zgarmagan"],
  ["F15", "Rules tugmasini bosish", "Flot, ranglar va o'q chegarasini tushuntiradi", "O'tdi"],
]));
body.push(new Paragraph({ text: "", spacing: { after: 160 } }));
body.push(p("F10 shuning uchun bor: 10-rasm 5-rasmdan farq qilmaydi, ya'ni yangi joylashuvni faqat ikkinchi o'yinni oxirigacha o'ynash ko'rsatadi."));
body.push(p("Shu yo'l bilan ikkita nuqson topildi, ikkalasi ham barcha avtomatik tekshiruvlarga ko'rinmas edi. Birinchi interfeys o't ochilgan har bir katakka tipografik belgi chizardi va ularning hammasi bo'sh kvadrat bo'lib ko'rindi, chunki look and feel shriftida u belgilar uchun glif yo'q edi. Oddiy ASCII'ga o'tish ikkinchi nuqsonni ochdi: belgilar uchta nuqta bo'lib ko'rindi, chunki Swing tugmasining keng standart margin'i bitta harfga ham joy qoldirmagan edi. Keyinchalik belgilar qaytarildi - endi to'r avval shriftdan so'raydi."));

body.push(h1("7. Tanqidiy baholash"));
body.push(h2("7.1 Ilova talablarni bajaradimi?"));
body.push(p("Topshiriqdagi har bir talab bajarilgan, va u sanagan kengaytmalardan uchtasi ishlaydi: tasodifiy joylashtirish, sichqoncha bilan boshqariladigan interfeys va qiyinlik darajalari. Joylashtirish qoidalari uchun eng kuchli dalil - 8-rasm: flot yo'q qilinganda uning o'n oltita katagini ekranda sanash mumkin, ya'ni boshqa holda faqat avtomatik tekshiruvlarga ko'rinadigan talab ko'z bilan tasdiqlanadi. 11, 13 va 14-rasmlar tasodifiy joylashtirish va o'q chegarasida yutqazilgan o'yin uchun dalil qo'shadi."));
body.push(p("Bitta talab shunchaki bajarilmay, talqin qilindi: topshiriq burchakda uchrashgan kemalar tegishgan hisoblanadimi - aytmaydi. Diagonal tegishni tegish deb hisoblash qat'iyroq o'qish, shuning uchun yaratilgan har qanday joylashuv yumshoqroq talqinda ham qonuniy bo'ladi."));
body.push(h2("7.2 Reja tuzilganmi va unga amal qilinganmi?"));
body.push(p("Rejalashtirish hujjati kod mavjud bo'lishidan oldin yozilgan va o'zgarishsiz saqlangan, ish tartibi unga amal qildi: `Ship` 14-noyabr, `Board` 15-noyabr, generator, kontroller va interfeys 18-noyabr, qiyinlik darajasi 19-noyabr; rivojlanish jurnali har bosqichda nima qilinganini, jumladan nima noto'g'ri ketganini yozib bordi. Rejadan beshta farq 4.4-bo'limda sabablari bilan qayd etilgan."));
body.push(h2("7.3 Cheklovlar"));
body.push(p("Tekshiruvlar JUnit testlari emas, oddiy Java klasslari: bog'liqlik yo'q, lekin tan olingan framework ham emas, va ular birinchi xatoda to'xtaydi. Oynaning o'zida avtomatik qoplam yo'q - u haqiqiy interfeysda bajarilgan o'n beshta funksional holatga va o'zida hech qanday qoida saqlamasligiga tayanadi; 6.2-bo'limdagi ikkita chizish nuqsoni bu xavfni ko'rsatadi."));
body.push(p("`Board` flot tarkibini majburlamaydi: joylashuv qoidalariga mos har qanday kemalarni qabul qiladi, ya'ni kelajakdagi chaqiruvchi noto'g'ri flotni hech kim to'smasdan qurib qo'yishi mumkin. Hech narsa saqlanmaydi, shuning uchun oyna yopilsa o'yin yo'qoladi; ikki o'yinchi rejimi esa umuman boshlanmadi. Kema cho'kkanda faqat uni yakunlagan katak to'qroq qizil bo'ladi."));
body.push(h2("7.4 Obyektga yo'naltirilgan tushunchalar"));
body.push(p("Topshiriq sanagan o'n to'rtta tushunchadan o'n uchtasi namoyish etilgan va 4.2-bo'limda keltirilgan. Bittasi qaror bilan yo'q: abstract class ishlatilmagan, chunki bu dizaynda hech qayerda ikkita implementatsiya qisman xulqni baham ko'rmaydi, baham ko'radigan narsasi yo'q abstract class esa quruq ko'rsatkich bo'lardi. O'n uchtadan ikkitasi faqat qisman mavjud. Observer andozasi haqiqiy, lekin kichik: bitta panel va bitta listener, e'lon qilingan obuna emas. Topshiriq birga sanagan accessor va mutator juftligidan esa accessorlar hamma joyda, mutatorlar deyarli yo'q, chunki koordinata va kema pozitsiyalarini yaratilgandan keyin o'zgartirib bo'lmaydi."));
body.push(h2("7.5 Nimani yaxshilash mumkin"));
body.push(p("Birinchi navbatda tekshiruvlarni JUnit'ga o'tkazish kerak - ball yo'qotishi eng ehtimolli bo'shliq shu. Undan keyin cho'kkan kemaning hamma kataklarini qayta belgilash, so'ngra o'yinni saqlash, so'ngra ikki o'yinchi rejimi."));

body.push(h1("8. Xulosa"));
body.push(p("Ushbu loyiha topshiriqdagi har bir talabni bajaradigan, ishlaydigan bir o'yinchili Battleship o'yinini yaratdi, hamda unda sanalgan kengaytmalardan uchtasini. Qoidalarni interfeysdan ajratish o'yinni hech narsa chizilmasdan oldin puxta testlash imkonini berdi va oxirgi kengaytmani qolgan ishlar tugagandan keyin arzon qo'shish imkonini berdi. Tekshiruvlarni koddan oldin yozish esa aks holda tayyor ilovaga yetib boradigan ikkita nuqsonni topdi."));

body.push(h1("9. Manbalar"));
body.push(p("Manbalar Harvard uslubida va asl tilida keltirilgan; bibliografik yozuvlar tarjima qilinmaydi."));
const references = [
  "Anglia Ruskin University (2026) *MOD004883 Advanced Object-Oriented Programming, Element 010: assessment task detail and instructions*. Chelmsford: Anglia Ruskin University, unpublished.",
  "Anglia Ruskin University (2026) *MOD004883 Advanced Object-Oriented Programming, Element 010: assessment marking criteria and scheme*. Chelmsford: Anglia Ruskin University, unpublished.",
  "Anglia Ruskin University (2026) *Week 3: core object-oriented principles* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.",
  "Anglia Ruskin University (2026) *Week 4: interfaces and abstract classes* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.",
  "Anglia Ruskin University (2026) *Week 5: documentation* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.",
  "Anglia Ruskin University (2026) *Week 6: testing* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.",
  "Anglia Ruskin University (2026) *Week 7: DRY, SOLID and collections* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.",
  "Oracle (2024) *Java Platform, Standard Edition and Java Development Kit version 23 API specification*. Available at: https://docs.oracle.com/en/java/javase/23/docs/api/ (Accessed: 18 November 2026).",
];
for (const r of references) {
  const parts = r.split("*");
  body.push(new Paragraph({
    spacing: { after: 160, line: 276 },
    indent: { left: 567, hanging: 567 },
    children: parts.map((t, i) => new TextRun({ text: t, italics: i % 2 === 1 })),
  }));
}

/* ---------- appendices --------------------------------------------------- */

body.push(new Paragraph({ children: [new PageBreak()] }));
body.push(h1("Ilova A: Intervyu savollari"));
body.push(p("Savollar o'zbekcha tarjimasi bilan, asl inglizcha matni qavs ichida keltirilgan. Javoblar talabaning o'zi tomonidan, savol varaqasi talab qilganidek inglizcha va to'liq gaplar bilan yozilgan."));
const questions = [
  "OOP ning asosiy prinsiplari qanday? (What are the main principles of Object-Oriented programming?)",
  "Polimorfizm nima? (What is Polymorphism?)",
  "Qachon protected metod yaratasiz? (When would you create a protected method?)",
  "Inkapsulyatsiyaning uchta foydasini ayting. (Name three benefits of using encapsulation)",
  "Interfeys va abstract class o'rtasidagi asosiy farqlar va o'xshashliklar nimada? (What are the key differences and similarities between Interfaces and Abstract Classes?)",
  "Overloading nima va unga misol keltiring. (What is overloading and give an example of overloading.)",
  "Funksional va nofunksional testlash o'rtasidagi farq nima? (What is the difference between Functional & Non-Functional testing?)",
  "Queue va Stack o'rtasidagi farq nima? (What is the difference between a Queue and a Stack?)",
  "Ma'lumotlar bazasiga ulanish uchun odatda qaysi design pattern ishlatiladi? (Which Design Pattern is typically used for a database connection?)",
  "Event driven programming qayerda ishlatilishiga qanday misol keltirish mumkin? (What might be a good example of where to use event driven programming?)",
];
const answers = [
  "The four main principles are encapsulation, abstraction, inheritance, and polymorphism. In my Battleship game, `Coordinate` keeps its fields private, and `ShipType` exposes only the length, which is the one property the game needs. `GameWindow` inherits from `JFrame`, and `getShots` returns a `Map` backed by a `LinkedHashMap`.",
  "Polymorphism lets code work with a common interface or parent type while the actual object provides the behaviour. In my game, `BoardPanel` calls a `ShotListener` when a square is clicked, and `GameWindow` supplies `this::fireAt` to handle the shot.",
  "I would use protected when a method needs to be available to subclasses and classes in the same package while staying out of the public API. In my game, `Ship` and `Board` are both final, so I did not need to expose methods for subclasses.",
  "Encapsulation hides internal data, prevents unwanted changes, and keeps objects in a valid state. In my game, `Board` keeps its ships list private, and `Ship` exposes its positions through an unmodifiable list. The `Ship` constructor also checks the data before creating the object.",
  "Both can define methods that concrete classes must implement. In my game, `ShotListener` is an interface because `BoardPanel` only needs a contract for handling a shot. A Java class can implement several interfaces but extend only one class, and an abstract class can also have constructors, store instance state, and provide shared code.",
  "Overloading means defining methods or constructors with the same name but different parameter lists. In my game, `Board()` creates the default 10 by 10 board, while `Board(int size)` lets me specify the board size. The compiler chooses which constructor to call based on the arguments.",
  "Functional testing checks what the software does, while non-functional testing checks how well it does it. In my game, checking that hits and misses appear in the correct colours is a functional test. Measuring whether the shot marker meets a 3:1 contrast ratio is a non-functional accessibility check.",
  "A queue is first in, first out, while a stack is last in, first out. In my game I used neither: a `List` holds the ships, a `Set` inside `Ship` records which of its own cells have been hit, and a `Map` holds the result of every shot. If I added an undo feature, I would use a stack to undo the most recent shot first.",
  "A common approach is to use a Singleton to manage one shared connection pool for the application. In my game there is no database, so the game state is lost when the window closes.",
  "Event-driven programming works well in graphical interfaces, where the application reacts to actions like clicks and key presses. In my game, clicking a square triggers an event, and `BoardPanel` passes it to the `fireAt` method of `GameWindow` through `ShotListener`.",
];
const qRows = [];
questions.forEach((q, i) => {
  qRows.push([(i + 1) + "-savol", q]);
  qRows.push([(i + 1) + "-javob", answers[i]]);
});
body.push(new Table({
  columnWidths: [1600, 7200],
  width: { size: 8800, type: WidthType.DXA },
  rows: qRows.map(([a, b]) => new TableRow({
    children: [cell(a, { bold: true, width: 1600 }), cell(b, { width: 7200 })],
  })),
}));

body.push(new Paragraph({ children: [new PageBreak()] }));
/* ---------- document ----------------------------------------------------- */

write("Java tilida bir o'yinchili Battleship o'yini (o'zbekcha tarjima)",
    [...cover, ...frontMatter, ...body],
    "docs/report/MOD004883-Component2-Hisobot-UZ.docx");

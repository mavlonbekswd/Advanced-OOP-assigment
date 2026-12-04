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

const WORDS = process.argv[2] || "2,986";

/* ---------- cover -------------------------------------------------------- */

const cover = [
  new Paragraph({ text: "", spacing: { after: 1200 } }),
  coverLine("Java tilida bir o'yinchili Battleship o'yini", { bold: true, size: 44 }),
  coverLine("Dizayn, amalga oshirish va testlash", { size: 28 }),
  new Paragraph({ text: "", spacing: { after: 600 } }),
  coverLine("MOD004883 Advanced Object-Oriented Programming", { size: 24 }),
  coverLine("Element 010, Komponent 2: rivojlanish hisoboti", { size: 24 }),
  new Paragraph({ text: "", spacing: { after: 600 } }),
  coverLine("Talaba ismi: [to'ldirilsin]", { size: 24 }),
  coverLine("Talaba raqami (SID): [to'ldirilsin]", { size: 24 }),
  coverLine("Anglia Ruskin University", { size: 24 }),
  new Paragraph({ text: "", spacing: { after: 600 } }),
  coverLine("1-8-bo'limlar so'zlar soni: " + WORDS + " (inglizcha asl nusxada)", { size: 22 }),
  new Paragraph({ text: "", spacing: { after: 600 } }),
  coverLine("Bu hujjat - topshiriladigan inglizcha hisobotning o'zbekcha tarjimasi.",
      { size: 22, bold: true }),
  coverLine("Topshiriladigan rasmiy nusxa - inglizcha versiya "
      + "(MOD004883-Component2-Report.docx).", { size: 20, italics: true }),
  new Paragraph({ children: [new PageBreak()] }),
];

const frontMatter = common.frontMatter("Mundarija", "Rasmlar ro'yxati", "Rasm");

/* ---------- the report --------------------------------------------------- */

const body = [];

body.push(h1("1. Kirish"));
body.push(p("Ushbu hisobot MOD004883 moduli uchun Java tilida yozilgan bir o'yinchili Battleship o'yinining rejalashtirilishi, dizayni, amalga oshirilishi va testlanishini tasvirlaydi. O'yinchi kompyuter joylashtirgan olti kemali flot yashiringan to'rga o't ochadi. Standart o'yin o'n katakka o'n katak o'lchamida bo'ladi va har bir kema cho'kkanda tugaydi; qiyinlik darajasi esa to'r o'lchamini o'zgartiradi va ruxsat etilgan o'qlar sonini cheklaydi, shuning uchun o'yinni yutqazish ham mumkin."));
body.push(p("Hisobot ish bajarilgan tartibda tuzilgan: baholash topshirig'idan olingan talablar, kod yozilishidan oldin tayyorlangan reja, dizayn qarorlari va ular amalda qanday qo'llangani, qoidalar to'g'ri ishlashini ko'rsatish uchun o'tkazilgan testlash, va nihoyat tayyor ilovaning dastlabki talablarga nisbatan baholanishi."));

body.push(h1("2. Talablar va rejalashtirish"));
body.push(h2("2.1 Topshiriqdan olingan talablar"));
body.push(p("Topshiriq qoidalarni belgilab bergan va ular muhokama qilinmaydigan shart sifatida qabul qilindi. O'n katakka o'n katak to'r to'rt katakli bitta Battleship, uch katakli ikkita Cruiser va ikki katakli uchta Destroyer'ni yashiradi: yuz katakning o'n oltitasini egallagan olti kema, ular hech biri ustma-ust tushmasligi va bir-biriga tegmasligi kerak. Bosilgan katak bo'sh bo'lsa ko'k, kema ustida bo'lsa qizil rangga kiradi, o'yin esa barcha kemalar cho'kkanda tugaydi."));
body.push(p("Topshiriq ikkita chegarani ham belgilaydi. Kemalar qo'zg'almas joylashgan va koordinatalar klaviaturadan kiritiladigan oddiy o'yin qirq foizdan yuqori baho ololmaydi; ellik foizdan o'tish uchun bir nechta kengaytma sanab o'tilgan. Bu bosqichda ikkitasi tanlandi: tasodifiy joylashtirish va sichqoncha bilan boshqariladigan interfeys - 4-hafta ma'ruzasi ham ikkalasini kutilgan deb ataydi. Qiyinlik darajalari va ikki o'yinchi rejimi ataylab keyinga qoldirildi, chunki to'liq ishlaydigan kichikroq ilova tugallanmagan kattaroq ilovadan qimmatliroq deb baholandi. Aslida qiyinlik darajalari keyinroq, o'yinning qolgan qismi tugagandan so'ng qo'shildi; bu o'zgarish 4.4-bo'limda qayd etilgan. Ikki o'yinchi rejimi esa bajarilmay qoldi."));
body.push(p("Ikki masala qaror talab qildi. Birinchisi: topshiriq kemalar tegmasligi kerakligini aytadi, lekin burchakda uchrashish tegish hisoblanadimi - buni aytmaydi; ushbu loyiha diagonal tegishni ham tegish deb qabul qiladi, bu esa yumshoqroq qoida rad etadigan joylashuvni hech qachon hosil qila olmaydi. Ikkinchisi: 3-hafta ma'ruzasi xuddi shu o'yinni boshqacha nomlangan flot bilan ko'rsatadi; baholash topshirig'i asosiy manba hisoblanadi, shuning uchun uning tarkibi tanlandi."));

body.push(h2("2.2 Ish qanday rejalashtirilgan"));
body.push(p("Ish bir kishi tomonidan bajarilgani uchun rivojlanish iterativ jamoa jarayoni emas, 5-hafta ma'ruzasi tavsiya qilganidek, sharsharasimon (waterfall) ketma-ketlikda bordi: avval talablar, so'ng arxitektura, keyin kod, va har bir qism tugagan sari uning testlari."));
body.push(p("Rejalashtirish hujjati ilova kodi umuman mavjud bo'lishidan oldin tayyorlandi: unda talablar qayd etilgan, topshiriq talab qilgan narsalar loyihaning o'z qo'shimchalaridan ajratilgan, tasdiqlash kerak bo'lgan taxminlar sanab o'tilgan va dastlabki arxitektura belgilangan. U o'zgartirilmasdan saqlab qolindi, shuning uchun reja bilan natija o'rtasidagi farqlarni 4.4-bo'limda halol ko'rsatish mumkin."));
body.push(p("Ish har biri alohida tugatilishi va testlanishi mumkin bo'lgan bosqichlarga bo'lindi: model, generator, kontroller, so'ngra interfeys. Har biri keyingisi boshlanishidan oldin o'z tekshiruvlaridan o'tishi shart edi, shuning uchun qoidalardagi xato interfeysdagi xato bilan adashtirilishi mumkin emas edi."));

body.push(h2("2.3 Dastlabki use case modeli"));
body.push(p("Yagona aktor - inson o'yinchi: u o'yinni boshlaydi, nishon tanlaydi, tegdi yoki tegmadi degan javobni oladi, g'alabani ko'radi va o'yinni qaytadan boshlaydi. Flotni tasodifiy joylashtirish o'yinchi bajaradigan ish emas; u o'yinni boshlash va qaytadan boshlash ichiga kiradi - shuning uchun diagrammada aktorga ulanmasdan, tizim ichida include munosabati bilan chizilgan."));
body.push(...figure("docs/diagrams/figure-B-use-case-model.png", 340, 416, "Dastlabki use case modeli. Yagona aktor - o'yinchi; tasodifiy joylashtirish o'yinni boshlash va qaytadan boshlash ichiga kiradi."));

body.push(h2("2.4 Dastlabki ketma-ketlik modeli"));
body.push(p("Diagramma bitta o'qni kuzatadi. O'yinchi katakni bosadi, oyna kontrollerdan o't ochishni so'raydi, kontroller esa yo o'yin tugagani uchun rad etadi, yo koordinatani taxtaga uzatadi va taxta o'zining to'rtta natijasidan birini qaytaradi. So'ng oyna to'rni kontroller holatidan qayta chizadi. Ikkita muqobil yo'lni ko'rsatish ataylab qilingan: takroriy o'q qoidasi va o'yinning tugashi - kontroller xulq-atvorining asosiy qismi aynan shu yerda."));
body.push(...figure("docs/diagrams/figure-C-sequence-model.png", 330, 494, "Bitta o'q uchun dastlabki ketma-ketlik modeli, takroriy o'q va o'yin tugagan holatlari bilan."));

body.push(h2("2.5 Dastlabki class modeli"));
body.push(p("Bu - rejalashtirilgan model, tayyor kod emas. `Board` olti kemadan tashkil topadi, kema koordinatalardan iborat, placer taxtani to'ldiradi, kontroller ikkalasini boshqaradi, oyna esa kontrollerni boshqaradi. Bu bilan haqiqatda qurilgan narsa o'rtasidagi farqlar 4.4-bo'limda sanab o'tilgan."));
body.push(...figure("docs/diagrams/figure-A-initial-class-model.png", 560, 336, "Dastlabki class modeli - kod yozilishidan oldin rejalashtirilgani."));

body.push(h1("3. Dizayn qarorlari va ularning asosi"));
body.push(p("Ilova to'rt qatlamga bo'lingan: holat va qoidalarni saqlovchi model, flot yaratuvchi servis, o'yin hayot tsiklini boshqaruvchi kontroller va uni chizuvchi interfeys. Bu 6-hafta ma'ruzasida ko'rsatilgan Model-View-Controller andozasiga amal qiladi va amaliy sabab bilan tanlangan: qoidalarni oyna umuman ochmasdan to'liq testlash mumkin."));
body.push(p("Birinchi qaror - uch xil kema alohida subclass bo'lishi kerakmi degan savol edi. Bo'lmadi: topshiriq ularni faqat uzunligi bilan farqlaydi, ota-klassida yo'q hech qanday xulq qo'shmaydigan subclass esa ma'nosiz murakkablik keltiradi. Buning o'rniga bitta `Ship` klassi uzunlikni saqlovchi `ShipType` enum'ini ushlab turadi, va 3-hafta ma'ruzasi ham shu o'yin haqida xuddi shunday xulosaga keladi."));
body.push(p("Ikkinchi qaror - har bir qoida qayerda yashashi haqida. Joylashuv qonuniymi yoki yo'qligini faqat `Board` hal qiladi. Flot generatori pozitsiyalarni tasodifiy tanlaydi, lekin ularni hech qachon baholamaydi; har bir nomzodni taxtaga taklif qiladi va uning hukmini qabul qiladi. Shuning uchun kemalar tegmasligi haqidagi qoida aynan bitta metodda turadi va ikki joyda bir-biriga zid yozilishi mumkin emas - bu 7-hafta ma'ruzasidagi DRY prinsipi."));
body.push(p("Uchinchi qaror - har bir klass nimani oshkor qilishdan bosh tortishi haqida. `Board` o'z kemalarini hech qachon tashqariga bermaydi, kontroller esa taxtaga yo'l ochmaydi; shuning uchun interfeys taxta o'lchamini, o't ochilgan har bir katakning natijasini, hisoblagichlarni va o'yin tugaganini oladi - to'rni chizish uchun yetarli, kemalar qayerdaligini oshkor qilish uchun yetarli emas."));
body.push(p("Qiyinlik darajasi - o'yinning qolgan qismi tugagandan keyin qo'shilgan - ikkala savolni ham qaytadan ko'tardi. Daraja to'r o'lchamini va o'qlar sonini o'zgartiradi, boshqa hech narsani, chunki flotni topshiriq belgilab qo'ygan. Ikkala son ham modelda, `Difficulty` enum'ida turadi, lekin o'q chegarasini kontroller majburlaydi, chunki ruxsat etilgan o'qlar soni bitta o'yin seansiga tegishli fakt, taxta esa faqat kataklar, kemalar va o'qlarni biladi. To'r yonida dushman flotini ro'yxatlash uchinchi qarorni bevosita sinovdan o'tkazdi: interfeys qaysi kemalar cho'kkanini aytishi kerak, lekin ularning qayerdaligini bilmasligi shart - shuning uchun `Board` har bir kemani `ShipStatus` ga qisqartiradi: turi va cho'kkani, pozitsiyalarsiz."));
body.push(p("Nihoyat, ishga tushganda cross-platform look and feel so'raladi, chunki ba'zi tizim look and feel'lari tugmaning fon rangini e'tiborsiz qoldiradi, topshiriq esa ko'k va qizil kataklarni talab qiladi. Bu uni did masalasi emas, talab qiladi."));

body.push(h1("4. Amalga oshirish"));
body.push(h2("4.1 Ilova qanday qurilgan"));
body.push(p("3-bo'limda tasvirlangan to'rt qatlamda, kirish nuqtasi bilan birga, o'n to'rtta klass joylashgan."));
body.push(p("Modelda `Coordinate` - `equals` va `hashCode` ni qayta aniqlagan o'zgarmas katak manzili; ularsiz takroriy o'q tanib olinmas edi. `Ship` o'z turini, kataklarini va shu paytgacha tegilgan kataklarni saqlaydi, uning konstruktori esa kerakli uzunlikdagi to'g'ri, uzluksiz chiziq bo'lmagan har qanday narsani rad etadi - shuning uchun noto'g'ri holatdagi kema umuman mavjud bo'la olmaydi. `Board` kemalar va o'qlar tarixiga egalik qiladi va joylashuv bo'yicha yagona hokimiyat: chegaradan tashqaridagi yoki mavjud kemadan bir qator va bir ustun ichidagi har qanday katakni rad etadi - diagonal qoida aynan shunday majburlanadi. `Difficulty` taxta o'lchamini o'q chegarasi bilan juftlaydi, `ShipStatus` esa bitta kemaning turi va holatini saqlaydi, shunda flotni `Board` dan pozitsiyalar chiqmasdan ro'yxatlash mumkin bo'ladi."));
body.push(p("`RandomShipPlacer` flotni eng uzun kemadan boshlab quradi, chunki to'rt katakli Battleship'ni bo'sh taxtaga qo'yish ancha kam urinish sarflaydi. Qayta urinishlar soni cheklangan, va ular tugaganda cheksiz aylanish emas, istisno chiqariladi. `GameController` o'yinni tanlangan darajada boshlaydi, o'qlarni taxtaga uzatadi, o'q va tegishlarni sanaydi, hamda o'yin yutilganmi, o'q chegarasida yutqazilganmi yoki hali davom etayotganini hal qiladi."));
body.push(p("Interfeys to'rtta klassdan iborat. `CellStyle` bitta katakning rangi va belgisini qaytaradi va hech qanday komponentga tegmaydi - bu talab qilingan ranglarni displeysiz tekshirish imkonini beradi. `BoardPanel` yorliqlangan to'rni chizadi va bosishni o'zining listener interfeysi orqali xabar qiladi. `FleetPanel` dushman kemalari va hisoblagichlarni ro'yxatlaydi. `GameWindow` ularni yig'adi, asboblar qatori va holat satrini ushlab turadi va har o'qdan keyin ikkala panelni qayta chizadi."));
body.push(p("Ikkita nuqson faqat tayyor ilova ishga tushirilgandagina ko'rindi; ikkalasi ham katakning rangi emas, ustiga chizilgan belgiga tegishli edi va 6.2-bo'limda tasvirlangan."));

body.push(h2("4.2 Obyektga yo'naltirilgan tushunchalar"));
body.push(p("Topshiriq sanagan tushunchalardan o'n ikkitasi namoyish etilgan. Ilova C ularning har birini kodda qayerda uchrashi bilan bog'laydi; yo'q uchtasi esa 7.4-bo'limda izohlangan."));

body.push(h2("4.3 Yakuniy class modeli"));
body.push(...figure("docs/diagrams/figure-D-final-class-model.png", 540, 506, "Yakuniy kodning class modeli. 3-rasm bilan solishtiring: sakkizta klass qo'shilgan, lekin har bir bog'liqlik hamon ichkariga yo'nalgan."));
body.push(p("Tayyor modelda o'n to'rtta klass bor, rejada oltita edi. To'rttasi - `ShipType`, `ShotResult` va `Difficulty` enum'lari hamda `ShipStatus` qiymat obyekti; yana uchtasi - `CellStyle` va oyna qurilgan ikkita panel; oxirgisi - kirish nuqtasi `App`. Har bir bog'liqlik hamon ichkariga yo'naladi: oynadan kontrollerga, kontrollerdan taxtaga; modelda esa Swing haqida hech narsa yo'q."));

body.push(h2("4.4 Dastlabki rejadan farqlar"));
body.push(p("Beshta o'zgarish qilindi. Reja kema turlari subclass bo'ladimi degan savolni ochiq qoldirgan edi; buning o'rniga enum bilan birikkan bitta klass ishlatildi, sababi 3-bo'limda. Reja JUnit kutgan edi; o'rniga oddiy Java harness'lari ishlatildi va bu hech qanday tashqi bog'liqlik qoldirmadi, uning narxi esa 6.2-bo'limda. Reja o'yin tugaganini tekshiruvchi qulf qayerda turishini aytmagan edi; sessiya fakti bilan to'r qoidasi orasidagi farq aniq bo'lgach, u kontrollerga ketdi. Shuningdek reja interfeysni bitta klass deb hisoblagan edi, u esa to'rtta bo'ldi."));
body.push(p("Beshinchi o'zgarish - rejaning o'zi qarshi chiqqani. Qiyinlik darajalari 2.1-bo'limda keyinga qoldirilgan deb yozilgan edi va o'yinning qolgan qismi tugab, tekshiruvlari o'tgandan keyin qo'shildi, chunki narxi arzon chiqdi: `Board` allaqachon o'z o'lchamini konstruktor argumenti sifatida olardi va bu argument allaqachon testlangan edi. Shunga qaramay, o'sha paytda uni keyinga qoldirish to'g'ri qaror edi, chunki uni arzon qilgan ish hali bajarilmagan edi."));

body.push(h1("5. Izohlangan ekran tasvirlari"));
body.push(p("Quyidagi rasmlar ishlayotgan ilovani uning o'z tugmalari orqali boshqarib olingan. Harness flot generatoriga urug'langan tasodifiy manba beradi, shuning uchun xuddi shu rasmlarni qayta olish mumkin; u o'yinni odam kabi o'ynaydi: bir katak oralab o't ochadi, biror joyga tekkach esa o'sha nuqtadan atrofga qarab qidiradi."));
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
body.push(p("Testlash rivojlanish bilan birga bordi: har bir klass keyingisi yozilishidan oldin tekshirildi, va har bir tekshiruv uni qanoatlantiradigan kod yozilishidan oldin yiqilgan holda ko'rildi, chunki hech qachon yiqilmagan tekshiruv noto'g'ri narsani tekshirayotgan bo'lishi mumkin. Tekshiruvlar JUnit testlari emas, `main` metodli oddiy Java klasslari; bu loyihani tashqi bog'liqliklardan xoli qoldiradi, lekin ular tan olingan framework hisoblanmaydi."));
body.push(p("Uch yuz o'n oltita tekshiruv o'tadi: `Coordinate` uchun o'nta, `Ship` uchun ellik ikkita, `Board` uchun ellik beshta, `Difficulty` uchun yigirma oltita, `RandomShipPlacer` uchun yigirma bitta, `GameController` uchun bir yuz yigirmata va `CellStyle` uchun o'ttiz ikkita. Ular to'g'ri va noto'g'ri qurishni, to'rtala chegarani, ustma-ustlikni, sakkiz yo'nalishdagi tegishni, tegishlar va o'tkazib yuborishlarni, takroriy o'qlarni, cho'kishni, g'alabani, yutqazishni va qayta boshlashni qamraydi. Belgi rangi har bir katak rangiga nisbatan o'lchanadi va uchga bir kontrast nisbatidan o'tishi shart."));
body.push(p("Generator alohida muammo tug'dirdi. `Board` kemalar qayerdaligini yashiradi - o'yin uchun bu to'g'ri, lekin yaratilgan flotni tekshirishning oddiy yo'lini qoldirmadi. Klassni faqat testga kerak bo'ladigan getter bilan zaiflashtirish o'rniga, tekshiruvlar har bir katakka o't ochadi va kemalarni bir-biriga tegib turgan tegishlar guruhi sifatida qayta tiklaydi. O'lchamlari to'rt, uch, uch, ikki, ikki va ikki bo'lgan oltita guruh topilishi esa flot tarkibini, ustma-ustlik yo'qligini va ajralish qoidasini bir vaqtning o'zida isbotlaydi."));
body.push(p("O'yinni haqiqatan ham yutqazish mumkinmi degan savolni bitta misol bilan hal qilib bo'lmaydi, shuning uchun kontroller Hard darajasida o'nta turli urug' bilan oxirigacha o'ynaladi; tekshiruvlar har bir o'yin tugashini, yutilgan yoki yutqazilgan bo'lib hech qachon ikkalasi birga bo'lmasligini, va o'qlar chegaradan oshmasligini tasdiqlaydi. `Board` qaytaradigan `ShipStatus` ro'yxati esa beparvo chaqiruvchi uni qanday ishlatishi mumkin bo'lsa, shunday tekshiriladi: eski nusxa saqlanadi, yana bitta o'q otiladi, va nusxaning o'zgarmagani tasdiqlanadi."));
body.push(p("Tekshiruvlarni avval yozish haqiqiy nuqson ham topdi: Battleship sig'maydigan kichik taxta Java kutubxonasi ichidan `IllegalArgumentException: bound must be positive` chiqardi, chunki `Random.nextInt` ga musbat bo'lmagan chegara yetib borgan edi. Endi generator taxtadan uzun kemani avval rad etadi."));

body.push(h2("6.2 Funksional testlash"));
body.push(p("Unit tekshiruvlar interfeysning to'g'ri ishlashini ko'rsata olmaydi, shuning uchun tayyor o'yin o'yinchi kabi ham ishlatib ko'rildi. Bajarilgan o'n beshta holat Ilova B da keltirilgan; ulardan beshtasi qiyinlik darajasini qamraydi, jumladan interfeys o'yinchini o'zidan himoya qilishi kerak bo'lgan holat: daraja o'zgarishi davom etayotgan o'yinni yo'q qilishidan oldin u so'raydi."));
body.push(p("Shu yo'l bilan ikkita nuqson topildi, ikkalasi ham barcha avtomatik tekshiruvlarga ko'rinmas edi. Birinchi interfeys o't ochilgan har bir katakka tipografik belgi chizardi va ularning hammasi bo'sh kvadrat bo'lib ko'rindi, chunki look and feel shriftida u belgilar uchun glif yo'q edi. Oddiy ASCII'ga o'tish ikkinchi nuqsonni ochdi: belgilar uchta nuqta bo'lib ko'rindi, chunki Swing tugmasining keng standart margin'i bitta harfga ham joy qoldirmagan edi. Margin'ni nolga tenglash buni tuzatdi. Keyinchalik belgilar to'g'ri yo'l bilan qaytarildi: endi to'r shriftdan uchala belgini ham chiza olasanmi deb so'raydi va ASCII belgilarini zaxira sifatida saqlaydi, shuning uchun ikkala nuqson ham sezilmay qaytib kela olmaydi."));

body.push(h1("7. Tanqidiy baholash"));
body.push(h2("7.1 Ilova talablarni bajaradimi?"));
body.push(p("Topshiriqdagi har bir talab bajarilgan, va u sanagan ellik foizdan yuqori to'rtta kengaytmadan uchtasi ishlaydi: tasodifiy joylashtirish, sichqoncha bilan boshqariladigan interfeys va qiyinlik darajalari. Joylashtirish qoidalari uchun eng kuchli dalil - 8-rasm: flot yo'q qilinganda uning o'n oltita katagini ekranda sanash mumkin, ya'ni boshqa holda faqat avtomatik tekshiruvlarga ko'rinadigan talab ko'z bilan tasdiqlanadi. 11-rasm tasodifiy joylashtirish uchun dalil qo'shadi, 13 va 14-rasmlar esa dastlabki o'yin umuman yeta olmaydigan holatni ko'rsatadi: o'qlar tugagani uchun yutqazilgan o'yin."));
body.push(p("Bitta talab shunchaki bajarilmay, talqin qilindi. Topshiriq burchakda uchrashgan kemalar tegishgan hisoblanadimi - aytmaydi. Bu loyiha diagonal tegishni tegish deb hisoblaydi, ya'ni qat'iyroq o'qishni tanlaydi; shuning uchun u yaratgan har qanday joylashuv yumshoqroq talqinda ham qonuniy bo'ladi. Lekin bu mumkin bo'lgan joylashuvlar sonini kamaytiradi va fakt emas, talqindir."));

body.push(h2("7.2 Reja tuzilganmi va unga amal qilinganmi?"));
body.push(p("Rejalashtirish hujjati ilova kodi mavjud bo'lishidan oldin yozilgan va o'zgarishsiz saqlangan. Ish tartibi unga amal qildi: model, generator, kontroller, interfeys - har biri keyingisidan oldin testlandi; rivojlanish jurnali esa har bosqichda nima qilinganini, jumladan nima noto'g'ri ketganini yozib bordi. Rejaga ko'r-ko'rona amal qilinmadi: beshta farq 4.4-bo'limda sabablari bilan qayd etilgan."));

body.push(h2("7.3 Cheklovlar"));
body.push(p("Tekshiruvlar JUnit testlari emas, oddiy Java klasslari: bog'liqlik yo'q, lekin tan olingan framework ham emas, va ular birinchi xatoda to'xtaydi. Oynaning o'zida avtomatik qoplam yo'q; uning to'g'riligi haqiqiy interfeysda bajarilgan o'n beshta funksional holatga va o'zida hech qanday qoida saqlamasligiga tayanadi - 6.2-bo'limdagi ikkita chizish nuqsoni bu xavfni ko'rsatadi."));
body.push(p("`Board` flot tarkibini majburlamaydi: joylashuv qoidalariga mos har qanday kemalarni qabul qiladi. Bu testlarga bir yoki ikki kemali taxta ishlatish imkonini beradi, lekin kelajakdagi chaqiruvchi noto'g'ri flotni hech kim to'smasdan qurib qo'yishi mumkin. Hech narsa saqlanmaydi, shuning uchun oyna yopilsa o'yin yo'qoladi; topshiriq sanagan oxirgi kengaytma - ikki o'yinchi rejimi - esa umuman boshlanmadi."));
body.push(p("Bitta ko'rinish kamchiligini tan olish kerak: kema cho'kkanda faqat uni yakunlagan katak to'qroq qizil bo'ladi, chunki har bir katak unga tekkan o'qning natijasini saqlaydi. To'r yonidagi flot ro'yxati buni o'ynash uchun yetarlicha tushunarli qiladi, lekin taxtaning o'zi buni ko'rsatmaydi."));

body.push(h2("7.4 Obyektga yo'naltirilgan tushunchalar"));
body.push(p("Topshiriq sanagan o'n to'rtta tushunchadan - u ko'pini kutadi, lekin hammasini emas - bu loyiha o'n ikkitasini namoyish etadi; ular Ilova C da keltirilgan."));
body.push(p("Uchtasi e'tiborsizlikdan emas, qaror bilan yo'q. Abstract class ishlatilmagan, chunki bu dizaynda hech qayerda ikkita implementatsiya qisman xulqni baham ko'rmaydi. Ataylab hech qanday design pattern kiritilmagan: tugma va uning listener'i orasidagi observer munosabati Swing'dan keladi. Mutator metodlar deyarli umuman yo'q, chunki `Coordinate` va kemaning pozitsiyalari o'zgarmas; encapsulation har bir maydonga setter berish emas, o'zgarishni nazorat qilish deb tushunilgan."));

body.push(h2("7.5 Nimani yaxshilash mumkin"));
body.push(p("Birinchi navbatda tekshiruvlarni JUnit'ga o'tkazish kerak, chunki bu ball yo'qotishi eng ehtimolli bo'shliq, tekshirilayotgan xulq esa o'zgarmaydi. Undan keyin - kema cho'kkanda uning hamma kataklarini qayta belgilash, shunda yo'q qilingan kema tegishlar qatori emas, yaxlit shakl bo'lib o'qiladi. So'ngra o'yinni saqlash va ikki o'yinchi rejimi, aynan shu tartibda: birinchisi kontrollerga kichik qo'shimcha, ikkinchisi esa deyarli ikkinchi ilovaga teng."));

body.push(h1("8. Xulosa"));
body.push(p("Ushbu loyiha topshiriqdagi har bir talabni bajaradigan, ishlaydigan bir o'yinchili Battleship o'yinini yaratdi, hamda unda sanalgan kengaytmalardan uchtasini: tasodifiy joylashtirish, sichqoncha bilan boshqariladigan interfeys va qiyinlik darajalari. Qoidalarni interfeysdan ajratish o'yinni hech narsa chizilmasdan oldin puxta testlash imkonini berdi va oxirgi kengaytmani qolgan ishlar tugagandan keyin ham arzon qo'shish imkonini berdi. Tekshiruvlarni koddan oldin yozish esa aks holda tayyor ilovaga yetib boradigan ikkita nuqsonni topdi. Eng qimmatli keyingi qadam - o'sha tekshiruvlarni JUnit'ga o'tkazish."));

/* ---------- references --------------------------------------------------- */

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
body.push(p("Savollar o'zbekcha tarjimasi bilan, asl inglizcha matni qavs ichida keltirilgan. **Javoblarni talabaning o'zi, inglizcha va to'liq gaplar bilan yozishi shart** - savol varaqasi shuni talab qiladi."));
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
const qRows = [];
questions.forEach((q, i) => {
  qRows.push([(i + 1) + "-savol", q]);
  qRows.push([(i + 1) + "-javob", ""]);
});
body.push(new Table({
  columnWidths: [1600, 7200],
  width: { size: 8800, type: WidthType.DXA },
  rows: qRows.map(([a, b]) => new TableRow({
    children: [cell(a, { bold: true, width: 1600 }), cell(b, { width: 7200 })],
  })),
}));

body.push(new Paragraph({ children: [new PageBreak()] }));
body.push(h1("Ilova B: Funksional test holatlari"));
body.push(p("Bu o'n beshta holat tayyor ilovada, uning o'z tugmalari orqali bajarildi; ular 6.2-bo'limda muhokama qilingan."));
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
body.push(p("F10 birinchi rasmlar to'plami ko'rib chiqilgandan keyin qo'shildi: 10-rasm 5-rasmdan farq qilmaydi, shuning uchun yangi joylashuvni faqat ikkinchi o'yinni oxirigacha o'ynash ko'rsata oladi. F11-F15 qiyinlik darajasi bilan birga qo'shildi. Beshtasidan F14 eng muhimi, chunki daraja tanlovchisi - davom etayotgan o'yinni tasodifan yo'q qila oladigan yagona boshqaruv elementi."));

body.push(new Paragraph({ children: [new PageBreak()] }));
body.push(h1("Ilova C: Loyihadagi obyektga yo'naltirilgan tushunchalar"));
body.push(p("Topshiriq sanagan o'n to'rtta tushunchadan o'n ikkitasi namoyish etilgan; yo'q uchtasi 7.4-bo'limda izohlangan. Bu jadval 4.2-bo'limning bir qismi edi va so'z chegarasiga sig'dirish uchun, funksional test holatlari bilan birga, bu yerga ko'chirildi."));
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
  ["Architectural pattern", "To'rt paket bo'ylab Model-View-Controller"],
  ["Collections", "Pozitsiyalar uchun list, chunki tartib muhim; tegishlar uchun set, chunki katakka bir marta tegiladi; tarix uchun map, chunki takror qoidasi kalit bor-yo'qligi masalasi"],
  ["Exceptions", "Noto'g'ri argumentlar, tugagan o'yinga otilgan o'q va urinishlari tugagan generator e'tiborsiz qoldirilmay, rad etiladi"],
]));

/* ---------- document ----------------------------------------------------- */

write("Java tilida bir o'yinchili Battleship o'yini (o'zbekcha tarjima)",
    [...cover, ...frontMatter, ...body],
    "docs/report/MOD004883-Component2-Hisobot-UZ.docx");

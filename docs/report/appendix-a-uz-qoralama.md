# Ilova A — o'zbekcha qoralama (o'qish uchun)

**Bu fayl hisobotga kirmaydi.** Bu — o'nta savolning har biri uchun o'zbek tilida
yozilgan javob materiali. Maqsad: o'qib, tushunib, keyin inglizchada **o'z
so'zlaringiz bilan** yozishingiz. Savol varaqasi javoblar til modeli tomonidan
yozilmasligini talab qiladi, shuning uchun bu matnni so'zma-so'z tarjima qilmang —
o'qing, yoping va o'zingizdan yozing. Tutorial intervyuda bu javoblarni **og'zaki**
aytishingiz kerak bo'ladi, shuning uchun tushunmagan joyni menga aytasiz.

Har javob **2–3 gapdan** oshmasligi kerak: avval ta'rif, keyin o'z loyihangizdan
misol. Quyida ba'zi joylarda uch gapdan ko'p — bu sizga tanlash uchun berilgan
material, hammasini yozish shart emas.

---

| | |
| --- | --- |
| **Savol 1** | OOP ning asosiy prinsiplari qanday? |
| **Javob 1** | To'rtta asosiy prinsip bor: enkapsulyatsiya (ma'lumotni yashirish), abstraksiya (faqat kerakli qismni ko'rsatish), inheritance (meros) va polimorfizm. Mening Battleship o'yinimda to'rttasi ham bor: `Coordinate` klassining `row` va `column` maydonlari `private` — bu enkapsulyatsiya; `ShipType` enum kemaning faqat uzunligini nomlaydi, chunki programmaga shundan ko'pi kerak emas — bu abstraksiya; `GameWindow extends JFrame` — meros; `getShots` metodi `Map` qaytarishi aytilgan, lekin haqiqatda ichida `LinkedHashMap` turadi — bu polimorfizm. |
| **Savol 2** | Polimorfizm nima? |
| **Javob 2** | Polimorfizm — bir xil nom yoki bir xil tur orqali turli xatti-harakatga murojaat qilish imkoni; kod o'zi chaqirayotgan obyektning aniq turini bilmaydi. Mening o'yinimda `BoardPanel` klassi o'zining `ShotListener` interfeysi orqali chaqiradi, `GameWindow` esa unga `this::fireAt` ni beradi — panel o'zi nimani chaqirayotganini hech qachon bilmaydi, shuning uchun unda o'yin qoidalari yo'q. Soddaroq misol: `shots` maydoni `Map` deb e'lon qilingan, ichida `LinkedHashMap` turadi, va kod e'lon qilingan tur bilan ishlaydi. |
| **Savol 3** | Qanday hollarda `protected` metod yaratasiz? |
| **Javob 3** | `protected` metod o'z klassi, uning merosxo'rlari va bir paketdagi klasslarga ko'rinadi, tashqi dunyoga esa yo'q; shuning uchun u merosxo'r klass ichki amaliyotdan foydalanishi kerak, lekin boshqa hech kim foydalanmasligi kerak bo'lganda to'g'ri keladi. Masalan, ota klass umumiy ketma-ketlikni boshqarsa, har bir qadamni merosxo'r to'ldiradigan bo'lsa — o'sha qadamlar `protected` bo'ladi, chunki ular API emas, ichki kelishuv. Mening loyihamda `protected` a'zo yo'q: `Ship` va `Board` klasslari ataylab `final` qilingan, ya'ni ulardan meros olish mo'ljallanmagan, shuning uchun bu ehtiyoj tug'ilmadi. |
| **Savol 4** | Enkapsulyatsiyaning uchta foydasini sanab bering. |
| **Javob 4** | Birinchisi — ma'lumotni yashirish: `Board` klassidagi `ships` ro'yxati `private`, va `getShots` faqat nusxa qaytaradi, shuning uchun interfeys kemalar qayerda turganini o'qib o'yinchiga oshkor qila olmaydi. Ikkinchisi — xavfsizlik: `Ship` o'z `positions` ro'yxatini `unmodifiableList` sifatida qaytaradi, shuning uchun tashqi kod joylashtirilgan kemani surib qo'ya olmaydi. Uchinchisi — obyekt doim to'g'ri holatda bo'ladi: konstruktor hamma shartni tekshiradi, shuning uchun noto'g'ri `Ship` obyekti umuman mavjud bo'la olmaydi. Buning ustiga, ichki tuzilmani keyinroq o'zgartirsa ham tashqi kod buzilmaydi. |
| **Savol 5** | Interfeys va abstrakt klass o'rtasidagi asosiy o'xshashlik va farqlar nimada? |
| **Javob 5** | O'xshashligi: ikkisi ham to'g'ridan-to'g'ri obyekt sifatida yaratilmaydi va ikkisi ham "bu metodlar bo'lishi shart" degan kelishuvni belgilaydi. Farqi: klass bir nechta interfeysni amalga oshira oladi, lekin faqat bitta abstrakt klassdan meros olishi mumkin; abstrakt klass o'z holatini, konstruktorini va qisman tayyor kodini saqlay oladi, interfeys esa asosan kelishuvning o'zi. Mening o'yinimda `BoardPanel` ichidagi `ShotListener` interfeysi bitta metoddan iborat va hech qanday amalga oshirish saqlamaydi; abstrakt klass esa ataylab ishlatilmadi, chunki bu dizaynda ikkita klass qisman xatti-harakatni bo'lishmaydi, shunday holat bo'lmaganda abstrakt klass qo'shish faqat murakkablik qo'shadi. |
| **Savol 6** | Overloading nima va unga misol keltiring. |
| **Javob 6** | Overloading — bir xil nomdagi metod yoki konstruktorning parametrlari soni yoki turi bilan farq qilishi; qaysi biri chaqirilishi kompilyatsiya vaqtida hal qilinadi. Mening o'yinimda `Board` klassida ikkita konstruktor bor: `Board()` brifda talab qilingan standart 10 × 10 taxtani beradi, `Board(int size)` esa har qanday o'lchamdagi taxtani, bu qiyinlik darajasi uchun kerak bo'ldi. Xuddi shunday `RandomShipPlacer` klassida `createBoard()` va `createBoard(int)` bor. Buni overriding bilan aralashtirmaslik kerak: overriding — merosxo'r klass ota metodni almashtirishi va ishlash vaqtida hal qilinadi. |
| **Savol 7** | Functional va non-functional testlash o'rtasida qanday farq bor? |
| **Javob 7** | Functional testlash programma **nimani** qilishini tekshiradi, ya'ni talabni bajaradimi yoki yo'q; non-functional testlash esa **qanchalik yaxshi** qilishini tekshiradi — tezlik, qulaylik, ishonchlilik, imkoniyatlar. Mening loyihamda unit tekshiruvlar o'tgan kataklarning rangi ko'k yoki qizil bo'lishini tasdiqladi — bu functional savol; lekin katak ustidagi belgi o'qiladimi yoki yo'qligini ular ko'rsata olmadi, buni faqat o'yinni ishlatib ko'rish ko'rsatdi. Bitta chinakam non-functional tekshiruv bor: belgi rangi WCAG talab qiladigan 3:1 kontrast nisbatini o'tishi o'lchanadi, bu esa o'qilishlik, ya'ni qulaylik haqidagi tekshiruv; tezlik va bardoshlilik esa bu loyihada tekshirilmadi. |
| **Savol 8** | Queue va Stack o'rtasidagi farq nima? |
| **Javob 8** | Ikkisi ham elementlar ketma-ketligini saqlaydi, lekin chiqish tartibi bilan farq qiladi: Queue — FIFO, ya'ni birinchi kirgan birinchi chiqadi, Stack — LIFO, ya'ni oxirgi kirgan birinchi chiqadi. Queue navbat kerak bo'lganda ishlatiladi, masalan printerga yuborilgan hujjatlar yoki bajarilishini kutayotgan vazifalar; Stack esa oxirgi harakatni qaytarish (undo), metod chaqiruvlari tarixi yoki orqaga qaytib yechim izlashda ishlatiladi. Mening Battleship o'yinimda navbat ham, stek ham kerak bo'lmadi — kemalar uchun `List`, bosilgan kataklar uchun `Set` va o'qlar natijasi uchun `Map` ishlatildi, chunki menga tartib emas, tegishlilikni tez tekshirish kerak edi. Agar o'yinga "oxirgi o'qni qaytarish" funksiyasi qo'shilsa, aynan Stack to'g'ri tanlov bo'lardi. |
| **Savol 9** | Ma'lumotlar bazasiga ulanish uchun qaysi design pattern odatda ishlatiladi? |
| **Javob 9** | Odatda Singleton ishlatiladi: bu pattern klassdan butun programma davomida faqat bitta nusxa bo'lishini kafolatlaydi, chunki bazaga ulanish qimmat resurs va uni har safar qaytadan ochish behuda. Amalda ko'pincha Singleton ulanishlar havzasini (connection pool) saqlaydi, bazaga murojaat qiladigan kod esa alohida ajratiladi, masalan DAO yoki Factory yordamida. Mening loyihamda ma'lumotlar bazasi yo'q va hech narsa saqlanmaydi — oyna yopilsa o'yin yo'qoladi, buni hisobotning 7.3-bo'limi cheklov sifatida yozadi. |
| **Savol 10** | Event-driven programmingni qayerda ishlatish yaxshi misol bo'ladi? |
| **Javob 10** | Event-driven programming programma o'zi tinmay so'rab turmasdan, tashqaridan kelgan hodisaga javob berib ishlaganda qo'llanadi, va eng aniq misoli — grafik interfeys. Mening o'yinim butunlay shunday ishlaydi: programma "bu katak bosildimi?" deb so'ramaydi, balki tugma bosilganda hodisa chiqaradi, `BoardPanel` uni `ShotListener` orqali yetkazadi va `fireAt` metodi javob beradi. Buning aksi — doimiy tekshirib turadigan tsikl (polling), u protsessorni behuda band qiladi. GUIdan tashqari sensorlar, tarmoq so'rovlari va xabar navbatlari ham xuddi shu uslubda yoziladi. |

---

## Yozishda e'tibor bering

1. **Har javobning ikkinchi gapida "mening o'yinimda" bo'lsin** — 1, 2, 4, 5, 6, 7, 10
   savollarida misol loyihadan chiqadi. 3, 8, 9 da misol yo'q, lekin uchtasining ham
   oxirgi gapi loyihaga bog'langan ("`final` qilingan", "`List`/`Set`/`Map`
   ishlatildi", "baza yo'q") — bu javobni bo'sh qoldirmaydi.
2. **Inglizchada qisqa gap yozing.** Uzun gap tarjimaga o'xshab qoladi. Ikki qisqa
   gap bitta uzun gapdan yaxshi.
3. **Kod nomlarini o'zgartirmang:** `Board`, `Ship`, `ShotListener`, `createBoard`,
   `getShots`, `ShipType`, `GameWindow`, `BoardPanel`.
4. Yozib bo'lgach menga bering — grammatikani, atamalarni va har bir misolning
   haqiqatan kodda borligini tekshirib beraman.

## Qaysi kodni ochib ko'rish kerak

To'liq jadval `appendix-a-interview-questions.md` faylining `A.2` bo'limida. Qisqasi:

| Savol | Fayl |
| --- | --- |
| 1 | `Coordinate.java:13-14`, `ShipType.java:10`, `GameWindow.java:40`, `Board.java:119` |
| 2, 5, 10 | `BoardPanel.java:50-57`, `BoardPanel.java:133`, `GameWindow.java:140`, `GameWindow.java:209` |
| 4 | `Board.java:34`, `Board.java:119`, `Ship.java:44-48`, `Ship.java:69` |
| 6 | `Board.java:38`, `Board.java:46`, `RandomShipPlacer.java:67`, `RandomShipPlacer.java:83` |
| 7 | `CellStyleSelfTest.java:79-82`, hisobotning 6.1 va 6.2 bo'limlari |
| 3, 8, 9 | loyihada yo'q — ta'rif ma'ruzadan, oxirgi gap loyihadan |

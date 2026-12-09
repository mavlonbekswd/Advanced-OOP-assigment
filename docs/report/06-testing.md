# 6. Testing

*Target: 400 words. Status: complete.*

---

### 6.1 Unit testing

Testing ran alongside development: each class was checked before the next was
written, and each check was watched failing first, because a check that has
never failed may test the wrong thing. The checks are plain Java classes rather
than JUnit tests, run on OpenJDK 23.0.2 under macOS, where `javac -Xlint:all`
and `javadoc` both report nothing.

Three hundred and sixteen checks pass, covering valid and invalid construction,
the four boundaries, overlap, contact in all eight directions, hits, misses,
repeated shots, sinking, victory, defeat and restart. The mark colour is
measured against each cell colour and must clear the three-to-one contrast
ratio the Web Content Accessibility Guidelines ask of large text: white reaches
3.68, 4.23 and 9.01 on a miss, a hit and a sunk square, where the grey a
disabled button would otherwise use reaches 1.29, 1.48 and 3.16. That is why
the colour is set explicitly.

The generator posed a problem: `Board` hides where the ships are, correctly for
a game, but that left no simple way to check a generated fleet. Rather than
weaken the class with an accessor only tests would use, the checks fire at
every square and rebuild the ships as groups of touching hits; six groups of
four, three, three, two, two and two prove composition, absence of overlap and
the separation rule at once.

Whether a game can really be lost cannot be settled by one example, so the
controller is played out on Hard against ten seeds. Writing checks first also
found a defect: a board too small for the Battleship reached `Random.nextInt`
with a non-positive bound and threw from inside the Java library. The generator
now refuses a ship longer than the board.


### 6.2 Functional testing

Unit checks cannot show that the interface behaves correctly, so the finished
game was played by hand: each of the fifteen cases below was carried out at the
keyboard, and the result read off the screen rather than out of the code. Five
cover the difficulty setting, including the one where the interface has to
protect the player from itself, by asking before a change of setting throws
away a game in progress.

| # | Action | Expected | Observed |
| --- | --- | --- | --- |
| F1 | Start the application | 100 unexplored squares, no shots, six ships | Pass, Figure 5 |
| F2 | Click an empty square | Blue; shots +1, hits unchanged | Pass, Figure 6 |
| F3 | Click a ship square | Red; shots +1, hits +1 | Pass, Figure 6 |
| F4 | Click a square already fired at | Nothing changes | Pass; square disabled |
| F5 | Hit the last square of a ship | Dark red, the ship crossed off | Pass, Figures 6 and 7 |
| F6 | Sink the whole fleet | Victory dialog and total shots | Pass, Figures 8 and 9 |
| F7 | Click after victory | Nothing happens | Pass; grid disabled |
| F8 | Press New Game | Board and counters cleared, new fleet | Pass, Figure 10 |
| F9 | Count the revealed fleet | One 4, two 3s, three 2s, none touching | Pass, Figure 8 |
| F10 | Win a second game | A different fleet in different squares | Pass, Figure 11 |
| F11 | Choose Easy | Grid rebuilt 12 by 12, 144 shots | Pass, Figure 12 |
| F12 | Choose Hard | Grid rebuilt 8 by 8, 40 shots | Pass; 64 squares, 0 / 40 |
| F13 | Use every shot on Hard | Out-of-shots dialog, grid disabled | Pass, Figures 13 and 14 |
| F14 | Change the setting mid-game | Asks first; declining changes nothing | Pass; still Hard at 2 / 40 |
| F15 | Press Rules | Explains fleet, colours and shot limit | Pass |

Two defects were found this way, both invisible to every automated check. The
first interface drew a typographic symbol on each fired-at square and every one
appeared as an empty box, because the look and feel font had no glyph for them.
Switching to plain ASCII revealed a second fault: the marks showed as three
dots, because a Swing button's wide default margin left too little room for one
character. The symbols were restored once the grid learned to ask the font
first.

<!-- UZ -->

### 6.1 Unit testlash

Testlash rivojlanish bilan birga bordi: har bir klass keyingisi yozilishidan
oldin tekshirildi, va har bir tekshiruv avval yiqilgan holda ko'rildi, chunki
hech qachon yiqilmagan tekshiruv noto'g'ri narsani tekshirayotgan bo'lishi
mumkin. Tekshiruvlar JUnit testlari emas, oddiy Java klasslari; ular macOS'da
OpenJDK 23.0.2 ustida ishga tushirilgan va `javac -Xlint:all` ham, `javadoc`
ham hech qanday ogohlantirish bermaydi.

Uch yuz o'n oltita tekshiruv o'tadi; ular to'g'ri va noto'g'ri qurishni,
to'rtala chegarani, ustma-ustlikni, sakkiz yo'nalishdagi tegishni, tegishlar va
o'tkazib yuborishlarni, takroriy o'qlarni, cho'kishni, g'alabani, yutqazishni
va qayta boshlashni qamraydi. Belgi rangi har bir katak rangiga nisbatan
o'lchanadi va WCAG yirik matn uchun talab qiladigan uchga bir kontrast
nisbatidan o'tishi shart: oq rang tegmagan o'q, tekkan va cho'kkan katakda
3.68, 4.23 va 9.01 ga yetadi, o'chirilgan tugmaning kulrangi esa 1.29, 1.48 va
3.16. Shuning uchun rang aniq belgilanadi.

Generator muammo tug'dirdi: `Board` kemalar qayerdaligini yashiradi - o'yin
uchun to'g'ri, lekin yaratilgan flotni tekshirishning oddiy yo'lini qoldirmadi.
Klassni faqat testga kerak bo'ladigan getter bilan zaiflashtirish o'rniga,
tekshiruvlar har bir katakka o't ochadi va kemalarni bir-biriga tegib turgan
tegishlar guruhi sifatida qayta tiklaydi; to'rt, uch, uch, ikki, ikki va ikki
o'lchamli oltita guruh flot tarkibini, ustma-ustlik yo'qligini va ajralish
qoidasini bir vaqtda isbotlaydi.

O'yinni haqiqatan ham yutqazish mumkinmi degan savolni bitta misol bilan hal
qilib bo'lmaydi, shuning uchun kontroller Hard darajasida o'nta urug' bilan
oxirigacha o'ynaladi. Tekshiruvlarni avval yozish nuqson ham topdi: Battleship
sig'maydigan kichik taxtada `Random.nextInt` ga musbat bo'lmagan chegara yetib
borgan va Java kutubxonasi ichidan istisno chiqqan edi; endi generator taxtadan
uzun kemani rad etadi.


### 6.2 Funksional testlash

Unit tekshiruvlar interfeysning to'g'ri ishlashini ko'rsata olmaydi, shuning
uchun tayyor o'yin qo'lda o'ynab ko'rildi. Quyidagi o'n beshta holatning har
biri ishlayotgan ilovada klaviatura va sichqoncha orqali bajarildi, natija esa
koddan emas, ekrandan o'qib olindi. O'n beshtadan beshtasi qiyinlik darajasini
qamraydi, jumladan interfeys o'yinchini o'zidan himoya qiladigan holat: daraja
o'zgarishi davom etayotgan o'yinni yo'q qilishidan oldin u so'raydi.

| # | Harakat | Kutilgan natija | Kuzatilgan |
| --- | --- | --- | --- |
| F1 | Ilovani ishga tushirish | 100 ta ochilmagan katak, o'q yo'q, olti kema ro'yxatda | O'tdi, 5-rasm |
| F2 | Bo'sh katakni bosish | Ko'k; o'q +1, tegish o'zgarmaydi | O'tdi, 6-rasm |
| F3 | Kema katagini bosish | Qizil; o'q +1, tegish +1 | O'tdi, 6-rasm |
| F4 | Allaqachon o't ochilgan katakni bosish | Hech narsa o'zgarmaydi | O'tdi; katak o'chirilgan |
| F5 | Kemaning oxirgi katagiga tegish | To'q qizil, kema chizib tashlanadi, Sunk oshadi | O'tdi, 6 va 7-rasm |
| F6 | Butun flotni cho'ktirish | G'alaba oynasi va umumiy o'q soni | O'tdi, 8 va 9-rasm |
| F7 | G'alabadan keyin bosish | Hech narsa bo'lmaydi | O'tdi; to'r o'chirilgan |
| F8 | New Game tugmasini bosish | Taxta va hisoblagichlar tozalanadi, yangi flot | O'tdi, 10-rasm |
| F9 | Ochilgan flotni sanash | Bitta 4, ikkita 3, uchta 2, hech biri tegmagan | O'tdi, 8-rasm |
| F10 | Ikkinchi o'yinni yutish | Boshqa kataklarda boshqa flot | O'tdi, 11-rasm |
| F11 | Easy ni tanlash | To'r 12x12 qayta quriladi, yorliqlar L va 12 gacha, 144 o'q | O'tdi, 12-rasm |
| F12 | Hard ni tanlash | To'r 8x8 qayta quriladi, 40 o'q | O'tdi; 64 katak, 0 / 40 |
| F13 | Hard'da hamma o'qni sarflash | O'q tugadi oynasi, to'r o'chadi, kemalar tirik qoladi | O'tdi, 13 va 14-rasm |
| F14 | O'yinning ikkinchi o'qidan keyin darajani almashtirish | Avval so'raydi; rad etilsa o'yin o'zgarmaydi | O'tdi; hamon Hard, 2 / 40, holat satri o'zgarmagan |
| F15 | Rules tugmasini bosish | Flot, ranglar va o'q chegarasini tushuntiradi | O'tdi |

Shu yo'l bilan ikkita nuqson topildi, ikkalasi ham barcha avtomatik
tekshiruvlarga ko'rinmas edi. Birinchi interfeys o't ochilgan har bir katakka
tipografik belgi chizardi va ularning hammasi bo'sh kvadrat bo'lib ko'rindi,
chunki look and feel shriftida u belgilar uchun glif yo'q edi. Oddiy ASCII'ga
o'tish ikkinchi nuqsonni ochdi: belgilar uchta nuqta bo'lib ko'rindi, chunki
Swing tugmasining keng standart margin'i bitta harfga ham joy qoldirmagan edi.
Belgilar to'r avval shriftdan so'rashni o'rgangach qaytarildi.

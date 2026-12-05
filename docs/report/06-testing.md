# 6. Testing

*Target: 400 words. Status: complete.*

---

## 6.1 Unit testing

Testing ran alongside development: each class was checked before the next was
written, and each check was watched failing first, because a check that has
never failed may be testing the wrong thing. The checks are plain Java classes
rather than JUnit tests.

Three hundred and sixteen checks pass, covering valid and invalid construction,
all four boundaries, overlap, contact in all eight directions, hits, misses,
repeated shots, sinking, victory, defeat and restart. The mark colour is
measured against each cell colour and must clear a three-to-one contrast ratio.

The generator posed a problem. `Board` hides where the ships are, correctly for
a game, but that left no simple way to check a generated fleet. Rather than
weaken the class with an accessor only tests would use, the checks fire at every
square and rebuild the ships as groups of touching hits; six groups of sizes
four, three, three, two, two and two prove composition, absence of overlap and
the separation rule at once.

Whether a game can really be lost cannot be settled by one example, so the
controller is played out on Hard against ten seeds. Writing checks first also
found a defect: a board too small for the Battleship reached `Random.nextInt`
with a non-positive bound and threw from inside the Java library; the generator
now refuses a ship longer than the board.

## 6.2 Functional testing

Unit checks cannot show the interface behaves correctly, so the finished game
was also worked as a player would. The fifteen cases are listed in Appendix B;
five cover the difficulty setting, including the one where the interface
protects the player from itself, by asking before a change of setting throws
away a game in progress.

Two defects were found this way, both invisible to every automated check. The
first interface drew a typographic symbol on each fired-at square and every one
appeared as an empty box, because the look and feel font had no glyph for them.
Switching to plain ASCII revealed a second fault: the marks showed as three
dots, because a Swing button wide default margin left too little room for one
character. The symbols were later restored, the grid now asking the font first.

<!-- UZ -->

---

## O'zbekcha (tekshirish uchun — hisobotga kirmaydi)

## 6.1 Unit testlash

Testlash rivojlanish bilan birga bordi: har bir klass keyingisi yozilishidan
oldin tekshirildi, va har bir tekshiruv avval yiqilgan holda ko'rildi, chunki
hech qachon yiqilmagan tekshiruv noto'g'ri narsani tekshirayotgan bo'lishi
mumkin. Tekshiruvlar JUnit testlari emas, oddiy Java klasslari.

Uch yuz o'n oltita tekshiruv o'tadi; ular to'g'ri va noto'g'ri qurishni,
to'rtala chegarani, ustma-ustlikni, sakkiz yo'nalishdagi tegishni, tegishlar va
o'tkazib yuborishlarni, takroriy o'qlarni, cho'kishni, g'alabani, yutqazishni va
qayta boshlashni qamraydi. Belgi rangi har bir katak rangiga nisbatan o'lchanadi
va uchga bir kontrast nisbatidan o'tishi shart.

Generator muammo tug'dirdi. `Board` kemalar qayerdaligini yashiradi - o'yin
uchun bu to'g'ri, lekin yaratilgan flotni tekshirishning oddiy yo'lini
qoldirmadi. Klassni faqat testga kerak bo'ladigan getter bilan zaiflashtirish
o'rniga, tekshiruvlar har bir katakka o't ochadi va kemalarni bir-biriga tegib
turgan tegishlar guruhi sifatida qayta tiklaydi; o'lchamlari to'rt, uch, uch,
ikki, ikki va ikki bo'lgan oltita guruh flot tarkibini, ustma-ustlik yo'qligini
va ajralish qoidasini bir vaqtda isbotlaydi.

O'yinni haqiqatan ham yutqazish mumkinmi degan savolni bitta misol bilan hal
qilib bo'lmaydi, shuning uchun kontroller Hard darajasida o'nta urug' bilan
oxirigacha o'ynaladi. Tekshiruvlarni avval yozish nuqson ham topdi: Battleship
sig'maydigan kichik taxtada `Random.nextInt` ga musbat bo'lmagan chegara yetib
borgan va Java kutubxonasi ichidan istisno chiqqan edi; endi generator taxtadan
uzun kemani rad etadi.

## 6.2 Funksional testlash

Unit tekshiruvlar interfeysning to'g'ri ishlashini ko'rsata olmaydi, shuning
uchun tayyor o'yin o'yinchi kabi ham ishlatib ko'rildi. O'n beshta holat Ilova B
da keltirilgan; ulardan beshtasi qiyinlik darajasini qamraydi, jumladan
interfeys o'yinchini o'zidan himoya qiladigan holat: daraja o'zgarishi davom
etayotgan o'yinni yo'q qilishidan oldin u so'raydi.

Shu yo'l bilan ikkita nuqson topildi, ikkalasi ham barcha avtomatik
tekshiruvlarga ko'rinmas edi. Birinchi interfeys o't ochilgan har bir katakka
tipografik belgi chizardi va ularning hammasi bo'sh kvadrat bo'lib ko'rindi,
chunki look and feel shriftida u belgilar uchun glif yo'q edi. Oddiy ASCII'ga
o'tish ikkinchi nuqsonni ochdi: belgilar uchta nuqta bo'lib ko'rindi, chunki
Swing tugmasining keng standart margin'i bitta harfga ham joy qoldirmagan edi.
Keyinchalik belgilar qaytarildi - endi to'r avval shriftdan so'raydi.

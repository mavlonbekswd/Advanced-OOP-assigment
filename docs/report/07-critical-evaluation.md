# 7. Critical Evaluation

*Target: 330 words. Status: complete.*

---

### 7.1 Does the application meet the requirements?

Every requirement from the brief is met, and three of its extensions work:
random placement, a mouse-controlled interface and difficulty levels. The
strongest evidence for the placement rules is Figure 8: when the fleet is
destroyed its sixteen squares can be counted on screen, confirming by eye what
is otherwise visible only to automated checks. Figures 11, 13 and 14 cover
random placement and a game lost on the shot limit.

One requirement was interpreted rather than simply met. Treating diagonal
contact as touching is the stricter reading of a brief that does not say, so
every layout produced would also be legal under the looser one.


### 7.2 Was a plan made, and was it followed?

A planning document was written before any code existed and preserved
unchanged, and the order of work followed it: `Ship` on 14 November, `Board` on
the 15th, the generator, the controller and the interface on the 18th, and the
difficulty setting on the 19th. A development log records each stage, including
what went wrong, and section 4.4 gives five differences from the plan with
their reasons.


### 7.3 Limitations

The checks need no dependencies but are not a recognised framework, and they
stop at the first failure. The window has no automated coverage, resting
instead on fifteen functional cases and on holding no rule of its own; the two
rendering faults in section 6.2 show the risk in that.

`Board` does not enforce the fleet composition, accepting any ships that fit
the placement rules, so a future caller could build a wrong fleet unchallenged.
Nothing is saved, so closing the window loses the game, and two-player play was
not attempted. When a ship sinks, only the square that finished it turns the
darker red.


### 7.4 Object-oriented concepts

Thirteen of the fourteen concepts are demonstrated, as section 4.2 sets out.
One is absent by decision: no abstract class, because nowhere do two
implementations share partial behaviour, and an abstract class with nothing to
share would be an empty gesture. Two more are partial. The observer pattern is
real but small, one panel and one listener rather than a published
subscription; and of the accessor and mutator pair the brief names together,
the accessors are everywhere while the mutators are almost absent, because a
coordinate and a ship’s positions cannot be changed once made.


### 7.5 What could be improved

Converting the checks to JUnit would come first, as the gap most likely to cost
marks. Re-marking every square of a sunk ship would follow, then saving a game
in progress, then two-player play.

<!-- UZ -->

### 7.1 Ilova talablarni bajaradimi?

Topshiriqdagi har bir talab bajarilgan va uning kengaytmalaridan uchtasi
ishlaydi: tasodifiy joylashtirish, sichqoncha bilan boshqariladigan interfeys
va qiyinlik darajalari. Joylashtirish qoidalari uchun eng kuchli dalil -
8-rasm: flot yo'q qilinganda uning o'n oltita katagini ekranda sanash mumkin,
ya'ni boshqa holda faqat avtomatik tekshiruvlarga ko'rinadigan talab ko'z bilan
tasdiqlanadi. 11, 13 va 14-rasmlar tasodifiy joylashtirish va o'q chegarasida
yutqazilgan o'yin uchun dalil qo'shadi.

Bitta talab shunchaki bajarilmay, talqin qilindi. Diagonal tegishni tegish deb
hisoblash, buni aytmaydigan topshiriqning qat'iyroq o'qilishi, shuning uchun
yaratilgan har qanday joylashuv yumshoqroq talqinda ham qonuniy.


### 7.2 Reja tuzilganmi va unga amal qilinganmi?

Rejalashtirish hujjati kod mavjud bo'lishidan oldin yozilgan va o'zgarishsiz
saqlangan, ish tartibi unga amal qildi: `Ship` 14-noyabr, `Board` 15-noyabr,
generator, kontroller va interfeys 18-noyabr, qiyinlik darajasi 19-noyabr;
rivojlanish jurnali har bosqichda nima qilinganini, jumladan nima noto'g'ri
ketganini yozib bordi. Rejadan beshta farq 4.4-bo'limda sabablari bilan qayd
etilgan.


### 7.3 Cheklovlar

Tekshiruvlarga bog'liqlik kerak emas, lekin ular tan olingan framework ham emas
va birinchi xatoda to'xtaydi. Oynaning o'zida avtomatik qoplam yo'q - u haqiqiy
interfeysda bajarilgan o'n beshta funksional holatga va o'zida hech qanday
qoida saqlamasligiga tayanadi; 6.2-bo'limdagi ikkita chizish nuqsoni bu xavfni
ko'rsatadi.

`Board` flot tarkibini majburlamaydi: joylashuv qoidalariga mos har qanday
kemalarni qabul qiladi, ya'ni kelajakdagi chaqiruvchi noto'g'ri flotni hech kim
to'smasdan qurib qo'yishi mumkin. Hech narsa saqlanmaydi, shuning uchun oyna
yopilsa o'yin yo'qoladi; ikki o'yinchi rejimi esa umuman boshlanmadi. Kema
cho'kkanda faqat uni yakunlagan katak to'qroq qizil bo'ladi.


### 7.4 Obyektga yo'naltirilgan tushunchalar

O'n to'rtta tushunchadan o'n uchtasi namoyish etilgan, buni 4.2-bo'lim
ko'rsatadi. Bittasi qaror bilan yo'q: abstract class ishlatilmagan, chunki hech
qayerda ikkita implementatsiya qisman xulqni baham ko'rmaydi, baham ko'radigan
narsasi yo'q abstract class esa quruq ko'rsatkich bo'lardi. Yana ikkitasi
qisman. Observer andozasi haqiqiy, lekin kichik: bitta panel va bitta listener,
e'lon qilingan obuna emas. Topshiriq birga sanagan accessor va mutator
juftligidan esa accessorlar hamma joyda, mutatorlar deyarli yo'q, chunki
koordinata va kema pozitsiyalarini yaratilgandan keyin o'zgartirib bo'lmaydi.


### 7.5 Nimani yaxshilash mumkin

Birinchi navbatda tekshiruvlarni JUnit'ga o'tkazish kerak - ball yo'qotishi eng
ehtimolli bo'shliq shu. Undan keyin cho'kkan kemaning hamma kataklarini qayta
belgilash, so'ngra o'yinni saqlash, so'ngra ikki o'yinchi rejimi.

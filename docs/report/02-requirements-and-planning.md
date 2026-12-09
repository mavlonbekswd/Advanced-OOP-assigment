# 2. Requirements and Planning

*Target: 400 words plus three UML models. Status: complete.*

---

### 2.1 Requirements taken from the brief

The brief fixes the rules, which are non-negotiable: a ten by ten grid hiding
one Battleship of four squares, two Cruisers of three and three Destroyers of
two, none overlapping or touching; blue for a miss, red for a hit; and an end
once every ship is sunk.

It also lists extensions beyond a basic game of fixed positions and typed
coordinates. Random placement and a mouse-controlled interface were chosen at
this stage; difficulty levels and two-player play were deferred, because a
smaller application that works completely was judged more valuable than a
larger unfinished one.

Two points required a decision. The brief says ships must not touch but not
whether meeting at a corner counts; this project treats diagonal contact as
touching. The Week 3 lecture names the fleet differently; the brief is
authoritative, so its composition was followed.


### 2.2 How the work was planned

As the work of one person, development followed a waterfall sequence rather
than an iterative team process, as the Week 5 lecture advises. A planning
document written before any application code recorded the requirements,
separated what the brief demands from what this project added, and set out an
initial architecture. It is preserved unchanged, so section 4.4 can show the
differences between plan and outcome honestly.


### 2.3 Initial use case model

The only actor is the human player, who starts a game, selects a target, sees
hit or miss feedback, sees victory and restarts. Random placement is drawn
inside the system because it is included by starting and restarting rather than
done by the player.

> **Figure 1** — Initial use case model. The player is the only actor; random
> placement is included by starting and restarting a game.


### 2.4 Initial sequence model

The diagram follows one shot, from the click to one of the four outcomes the
board can answer with. Both alternatives are drawn, a refusal because the game
is over and a shot that reaches the board, because that is where most of the
controller lives.

> **Figure 2** — Initial sequence model for a single shot, including the
> duplicate-shot and game-over alternatives.


### 2.5 Initial class model

This is the model as planned, not the finished code: `Board` composes six
ships, a placer fills a board and a controller drives both.

> **Figure 3** — Initial class model, as planned before any code was written.

<!-- UZ -->

### 2.1 Topshiriqdan olingan talablar

Topshiriq qoidalarni belgilab bergan va ular muhokama qilinmaydi: o'n katakka
o'n katak to'r to'rt katakli bitta Battleship, uch katakli ikkita Cruiser va
ikki katakli uchta Destroyer'ni yashiradi; hech biri ustma-ust tushmaydi va
tegmaydi; tegmagan o'q ko'k, tekkani qizil; o'yin barcha kemalar cho'kkanda
tugaydi.

U, shuningdek, kemalari qo'zg'almas va koordinatalari klaviaturadan
kiritiladigan oddiy o'yindan yuqoriga ko'taradigan kengaytmalarni sanaydi. Bu
bosqichda tasodifiy joylashtirish va sichqoncha bilan boshqariladigan interfeys
tanlandi; qiyinlik darajalari va ikki o'yinchi rejimi keyinga qoldirildi,
chunki to'liq ishlaydigan kichikroq ilova tugallanmagan kattaroq ilovadan
qimmatliroq deb baholandi.

Ikki masala qaror talab qildi. Topshiriq kemalar tegmasligi kerakligini aytadi,
lekin burchakda uchrashish tegish hisoblanadimi - buni aytmaydi; ushbu loyiha
diagonal tegishni ham tegish deb qabul qiladi. 3-hafta ma'ruzasi flotni
boshqacha nomlaydi; topshiriq asosiy manba, shuning uchun uning tarkibi
tanlandi.


### 2.2 Ish qanday rejalashtirilgan

Ish bir kishi tomonidan bajarilgani uchun rivojlanish iterativ jamoa jarayoni
emas, 5-hafta ma'ruzasi tavsiya qilganidek, sharsharasimon (waterfall)
ketma-ketlikda bordi. Kod yozilishidan oldin tayyorlangan rejalashtirish
hujjati talablarni qayd etdi, topshiriq talab qilgan narsalarni loyihaning
qo'shimchalaridan ajratdi va dastlabki arxitekturani belgiladi. U
o'zgartirilmasdan saqlandi, shuning uchun 4.4-bo'lim reja bilan natija farqini
halol ko'rsata oladi.


### 2.3 Dastlabki use case modeli

Yagona aktor - inson o'yinchi: u o'yinni boshlaydi, nishon tanlaydi, tegdi yoki
tegmadi degan javobni oladi, g'alabani ko'radi va o'yinni qaytadan boshlaydi.
Tasodifiy joylashtirish tizim ichida chizilgan, chunki u o'yinchining ishi
emas, o'yinni boshlash va qaytadan boshlash ichiga kiradi.

> **Rasm 1** — Dastlabki use case modeli. Yagona aktor - o'yinchi; tasodifiy
> joylashtirish o'yinni boshlash va qaytadan boshlash ichiga kiradi.


### 2.4 Dastlabki ketma-ketlik modeli

Diagramma bitta o'qni, bosishdan taxta qaytaradigan to'rtta natijadan birigacha
kuzatadi. Ikkala muqobil yo'l - o'yin tugagani uchun rad etish va taxtaga yetib
boradigan o'q - chizilgan, chunki kontrollerning asosiy qismi aynan shu yerda.

> **Rasm 2** — Bitta o'q uchun dastlabki ketma-ketlik modeli, takroriy o'q va
> o'yin tugagan holatlari bilan.


### 2.5 Dastlabki class modeli

Bu - rejalashtirilgan model, tayyor kod emas: `Board` olti kemadan tashkil
topadi, placer taxtani to'ldiradi va kontroller ikkalasini boshqaradi.

> **Rasm 3** — Dastlabki class modeli - kod yozilishidan oldin
> rejalashtirilgani.

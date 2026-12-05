# 2. Requirements and Planning

*Target: 400 words plus three UML models. Status: complete.*

---

## 2.1 Requirements taken from the brief

The brief fixes the rules, treated here as non-negotiable: a ten by ten grid
hiding one Battleship of four squares, two Cruisers of three and three
Destroyers of two, no two overlapping and no two touching; blue for a miss and
red for a hit; and an end once every ship is sunk.

The brief also lists extensions that lift a submission above a basic game of
fixed positions and typed coordinates. Random placement and a mouse-controlled
interface were chosen at this stage; difficulty levels and two-player play were
deferred, because a smaller application that works completely was judged more
valuable than a larger unfinished one. Difficulty levels were in fact added
later, as section 4.4 records.

Two points required a decision. The brief says ships must not touch but not
whether meeting at a corner counts; this project treats diagonal contact as
touching. The Week 3 lecture illustrates the same game with a differently named
fleet; the brief is authoritative, so its composition was followed.

## 2.2 How the work was planned

As the work of one person, development followed a waterfall sequence rather than
an iterative team process, as the Week 5 lecture advises. A planning document
was produced before any application code existed, recording the requirements,
separating what the brief demands from what this project added, and setting out
an initial architecture. It has been preserved unchanged, so section 4.4 can
show the differences between plan and outcome honestly.

## 2.3 Initial use case model

The only actor is the human player, who starts a game, selects a target, sees
hit or miss feedback, sees victory and restarts. Random placement is included by
starting and by restarting rather than done by the player, which is why it is
drawn inside the system.

> **Figure 1** — Initial use case model. The player is the only actor; random
placement is included by starting and restarting a game.

## 2.4 Initial sequence model

The diagram follows one shot: the player clicks a square, the window asks the
controller to shoot, and the controller either refuses because the game is over
or passes the coordinate to the board, which answers with one of four outcomes.
Both alternatives are shown because the duplicate-shot rule and the end of the
game are where most of the controller behaviour lives.

> **Figure 2** — Initial sequence model for a single shot, including the
duplicate-shot and game-over alternatives.

## 2.5 Initial class model

This is the model as planned, not the finished code: `Board` composes six ships,
a ship is made of coordinates, a placer fills a board and a controller drives
both.

> **Figure 3** — Initial class model, as planned before any code was written.

<!-- UZ -->

---

## O'zbekcha (tekshirish uchun — hisobotga kirmaydi)

## 2.1 Topshiriqdan olingan talablar

Topshiriq qoidalarni belgilab bergan va ular muhokama qilinmaydigan shart
sifatida qabul qilindi: o'n katakka o'n katak to'r to'rt katakli bitta
Battleship, uch katakli ikkita Cruiser va ikki katakli uchta Destroyer'ni
yashiradi; hech biri ustma-ust tushmaydi va bir-biriga tegmaydi; tegmagan o'q
ko'k, tekkani qizil; o'yin barcha kemalar cho'kkanda tugaydi.

Topshiriq, shuningdek, kemalari qo'zg'almas va koordinatalari klaviaturadan
kiritiladigan oddiy o'yindan yuqoriga ko'taradigan kengaytmalarni sanaydi. Bu
bosqichda tasodifiy joylashtirish va sichqoncha bilan boshqariladigan interfeys
tanlandi; qiyinlik darajalari va ikki o'yinchi rejimi keyinga qoldirildi, chunki
to'liq ishlaydigan kichikroq ilova tugallanmagan kattaroq ilovadan qimmatliroq
deb baholandi. Qiyinlik darajalari aslida keyinroq qo'shildi, buni 4.4-bo'lim
qayd etadi.

Ikki masala qaror talab qildi. Topshiriq kemalar tegmasligi kerakligini aytadi,
lekin burchakda uchrashish tegish hisoblanadimi - buni aytmaydi; ushbu loyiha
diagonal tegishni ham tegish deb qabul qiladi. 3-hafta ma'ruzasi xuddi shu
o'yinni boshqacha nomlangan flot bilan ko'rsatadi; topshiriq asosiy manba
hisoblanadi, shuning uchun uning tarkibi tanlandi.

## 2.2 Ish qanday rejalashtirilgan

Ish bir kishi tomonidan bajarilgani uchun rivojlanish iterativ jamoa jarayoni
emas, 5-hafta ma'ruzasi tavsiya qilganidek, sharsharasimon (waterfall)
ketma-ketlikda bordi. Rejalashtirish hujjati ilova kodi umuman mavjud
bo'lishidan oldin tayyorlandi: unda talablar qayd etilgan, topshiriq talab
qilgan narsalar loyihaning o'z qo'shimchalaridan ajratilgan va dastlabki
arxitektura belgilangan. U o'zgartirilmasdan saqlab qolindi, shuning uchun reja
bilan natija o'rtasidagi farqlarni 4.4-bo'limda halol ko'rsatish mumkin.

## 2.3 Dastlabki use case modeli

Yagona aktor - inson o'yinchi: u o'yinni boshlaydi, nishon tanlaydi, tegdi yoki
tegmadi degan javobni oladi, g'alabani ko'radi va o'yinni qaytadan boshlaydi.
Tasodifiy joylashtirish o'yinchi bajaradigan ish emas, balki o'yinni boshlash va
qaytadan boshlash ichiga kiradi - shuning uchun u tizim ichida chizilgan.

> **Rasm 1** — Dastlabki use case modeli. Yagona aktor - o'yinchi; tasodifiy
joylashtirish o'yinni boshlash va qaytadan boshlash ichiga kiradi.

## 2.4 Dastlabki ketma-ketlik modeli

Diagramma bitta o'qni kuzatadi: o'yinchi katakni bosadi, oyna kontrollerdan o't
ochishni so'raydi, kontroller esa yo o'yin tugagani uchun rad etadi, yo
koordinatani taxtaga uzatadi va taxta to'rtta natijadan birini qaytaradi. Ikkala
muqobil yo'l ko'rsatilgan, chunki takroriy o'q qoidasi va o'yinning tugashi -
kontroller xulq-atvorining asosiy qismi aynan shu yerda.

> **Rasm 2** — Bitta o'q uchun dastlabki ketma-ketlik modeli, takroriy o'q va
o'yin tugagan holatlari bilan.

## 2.5 Dastlabki class modeli

Bu - rejalashtirilgan model, tayyor kod emas: `Board` olti kemadan tashkil
topadi, kema koordinatalardan iborat, placer taxtani to'ldiradi va kontroller
ikkalasini boshqaradi.

> **Rasm 3** — Dastlabki class modeli - kod yozilishidan oldin
rejalashtirilgani.

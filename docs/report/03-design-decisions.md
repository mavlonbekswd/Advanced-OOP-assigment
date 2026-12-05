# 3. Design Decisions and Justification

*Target: 250 words. Status: complete.*

---

The application is divided into four layers: a model holding the state and the
rules, a service generating a fleet, a controller running the lifecycle of a
game, and an interface drawing it. This follows the Model-View-Controller
pattern from the Week 6 lecture, chosen so the rules can be tested without
opening a window.

The three kinds of ship are not subclasses: the brief distinguishes them only by
length, and a subclass adding no behaviour its parent lacks adds complexity
without meaning, so a single `Ship` class holds a `ShipType` enum. Only `Board`
decides whether a placement is legal, the generator never judging the positions
it chooses, so the rule about ships not touching appears in exactly one method.
That is the DRY principle from the Week 7 lecture.

`Board` never hands out its ships and the controller offers no route to it, so
the interface receives only the board size, the outcome of every square fired
at, the counts and whether the game is over: enough to draw the grid, not enough
to expose where the ships are. `Board` reduces each ship to a `ShipStatus` so
the enemy fleet can be listed without its positions leaving the model.

The difficulty setting changes the grid size and the number of shots and nothing
else, since the brief fixes the fleet. Both belong in the model, as a
`Difficulty` enum, but the shot limit is enforced by the controller, because the
shots allowed are a fact about one session while the board knows only squares
and ships. The cross-platform look and feel is requested at start-up, because
some native ones ignore a button background colour while the brief requires blue
and red squares.

<!-- UZ -->

---

## O'zbekcha (tekshirish uchun — hisobotga kirmaydi)

Ilova to'rt qatlamga bo'lingan: holat va qoidalarni saqlovchi model, flot
yaratuvchi servis, o'yin hayot tsiklini boshqaruvchi kontroller va uni chizuvchi
interfeys. Bu 6-hafta ma'ruzasidagi Model-View-Controller andozasiga amal qiladi
va shuning uchun tanlangan: qoidalarni oyna ochmasdan testlash mumkin.

Uch xil kema subclass emas: topshiriq ularni faqat uzunligi bilan farqlaydi,
ota-klassida yo'q hech qanday xulq qo'shmaydigan subclass esa ma'nosiz
murakkablik keltiradi, shuning uchun bitta `Ship` klassi `ShipType` enum'ini
ushlab turadi. Joylashuv qonuniymi yoki yo'qligini faqat `Board` hal qiladi,
generator esa o'zi tanlagan pozitsiyalarni hech qachon baholamaydi - shuning
uchun kemalar tegmasligi haqidagi qoida aynan bitta metodda turadi. Bu 7-hafta
ma'ruzasidagi DRY prinsipi.

`Board` o'z kemalarini hech qachon tashqariga bermaydi, kontroller esa taxtaga
yo'l ochmaydi; shuning uchun interfeys faqat taxta o'lchamini, o't ochilgan har
bir katakning natijasini, hisoblagichlarni va o'yin tugaganini oladi - to'rni
chizish uchun yetarli, kemalar qayerdaligini oshkor qilish uchun yetarli emas.
`Board` har bir kemani `ShipStatus` ga qisqartiradi, shunda dushman floti
pozitsiyalari modeldan chiqmasdan ro'yxatlanadi.

Qiyinlik darajasi to'r o'lchamini va o'qlar sonini o'zgartiradi, boshqa hech
narsani, chunki flotni topshiriq belgilab qo'ygan. Ikkalasi ham modelda,
`Difficulty` enum'ida turadi, lekin o'q chegarasini kontroller majburlaydi,
chunki ruxsat etilgan o'qlar bitta seansga tegishli fakt, taxta esa faqat
kataklar va kemalarni biladi. Nihoyat, ishga tushganda cross-platform look and
feel so'raladi, chunki ba'zi tizim look and feel'lari tugmaning fon rangini
e'tiborsiz qoldiradi, topshiriq esa ko'k va qizil kataklarni talab qiladi.

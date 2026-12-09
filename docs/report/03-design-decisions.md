# 3. Design Decisions and Justification

*Target: 250 words. Status: complete.*

---

The application is divided into four layers: a model holding the state and the
rules, a service generating a fleet, a controller running a game, and an
interface drawing it. This is the Model-View-Controller pattern from the Week 6
lecture, chosen so the rules can be tested without opening a window.

The three kinds of ship are not subclasses: the brief distinguishes them only
by length, and a subclass adding no behaviour is complexity without meaning, so
one `Ship` class holds a `ShipType` enum. Only `Board` judges a placement, so
the rule about ships not touching lives in exactly one method, which is the DRY
principle from the Week 7 lecture.

`Board` never hands out its ships and the controller offers no route to it, so
the interface receives only the board size, the outcome of every square fired
at, the counts and whether the game is over: enough to draw the grid, not
enough to expose the ships. Each ship is reduced to a `ShipStatus`, so the
fleet is listed without its positions leaving the model.

The difficulty setting changes the grid size and the shot limit and nothing
else, since the brief fixes the fleet. Both live in a `Difficulty` enum in the
model, but the limit is enforced by the controller, because shots allowed are a
fact about one session while the board knows only squares and ships. The
cross-platform look and feel is requested at start-up, because some native ones
ignore a button background colour, which the brief requires.

<!-- UZ -->

Ilova to'rt qatlamga bo'lingan: holat va qoidalarni saqlovchi model, flot
yaratuvchi servis, o'yinni boshqaruvchi kontroller va uni chizuvchi interfeys.
Bu 6-hafta ma'ruzasidagi Model-View-Controller andozasi, shuning uchun
tanlangan: qoidalarni oyna ochmasdan testlash mumkin.

Uch xil kema subclass emas: topshiriq ularni faqat uzunligi bilan farqlaydi,
hech qanday xulq qo'shmaydigan subclass esa ma'nosiz murakkablik, shuning uchun
bitta `Ship` klassi `ShipType` enum'ini ushlab turadi. Joylashuvni faqat
`Board` baholaydi, shuning uchun kemalar tegmasligi qoidasi aynan bitta metodda
turadi - bu 7-hafta ma'ruzasidagi DRY prinsipi.

`Board` o'z kemalarini hech qachon tashqariga bermaydi, kontroller esa taxtaga
yo'l ochmaydi; shuning uchun interfeys faqat taxta o'lchamini, o't ochilgan har
bir katakning natijasini, hisoblagichlarni va o'yin tugaganini oladi - to'rni
chizish uchun yetarli, kemalarni oshkor qilish uchun yetarli emas. Har bir kema
`ShipStatus` ga qisqartiriladi, shunda flot pozitsiyalari modeldan chiqmasdan
ro'yxatlanadi.

Qiyinlik darajasi to'r o'lchamini va o'q chegarasini o'zgartiradi, boshqa hech
narsani, chunki flotni topshiriq belgilab qo'ygan. Ikkalasi `Difficulty`
enum'ida turadi, lekin chegarani kontroller majburlaydi, chunki ruxsat etilgan
o'qlar bitta seansga tegishli fakt, taxta esa faqat kataklar va kemalarni
biladi. Ishga tushganda cross-platform look and feel so'raladi, chunki ba'zi
tizim look and feel'lari topshiriq talab qiladigan tugma fon rangini e'tiborsiz
qoldiradi.

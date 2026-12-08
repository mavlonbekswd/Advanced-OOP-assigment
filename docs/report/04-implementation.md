# 4. Implementation

*Target: 300 words plus the final class model. Status: complete.*

---

## 4.1 How the application is built

Fourteen classes, 1,866 lines of Java, sit in the four layers described in
section 3. `Coordinate` is an immutable square location overriding `equals` and
`hashCode`, without which a repeated shot would not be recognised. The `Ship`
constructor rejects anything that is not a straight unbroken line of the right
length. `Board` owns the ships and the shot history and is the sole authority on
placement, rejecting any square out of bounds or within one row and one column
of an existing ship: that is how the diagonal rule is enforced.

`RandomShipPlacer` builds a fleet longest ship first, since placing the
four-square Battleship on an empty board wastes far fewer attempts. It allows a
ship two hundred attempts and the whole fleet a hundred restarts, and raises an
exception when those run out rather than looping. `GameController` passes shots
to the board, counts shots and hits, and decides whether a game has been won,
lost on the shot limit, or neither. In the interface, `CellStyle` returns the
colour and mark for one square and touches no component, so the required colours
can be checked with no display, while `BoardPanel` draws the labelled grid and
reports a click through a listener interface of its own.

## 4.2 Object-oriented concepts

The brief lists fourteen concepts and expects most of them. Thirteen are
demonstrated; the table below names where each appears, and the one that is
absent is explained in section 7.4.

| Concept | Where it appears in this project |
| --- | --- |
| Encapsulation | Every field private; collections copied in and returned unmodifiable; ships never exposed, even when the fleet is listed |
| Abstraction | `ShipType`, `ShotResult` and `Difficulty` name what the program needs without revealing storage |
| Inheritance | `GameWindow` extends `JFrame` |
| Polymorphism | Swing handles listeners and components through their declared types |
| Interfaces | `BoardPanel` declares its own `ShotListener`, so the grid reports a click without knowing what one means |
| State | A ship’s hits, and the board’s shot history |
| Constructors | Used to guarantee validity: an invalid `Ship` cannot be created |
| Overloading | Two `Board` constructors, two `createBoard` methods and two `newGame` methods |
| Overriding | `equals`, `hashCode` and `toString` on `Coordinate`; `toString` on `Difficulty` so a combo box needs no renderer |
| Accessor methods | Nearly all of `GameController` reads the game rather than changes it, so the interface can draw a game without being handed one; the matching mutators are absent on purpose |
| Design pattern | Observer: `BoardPanel` announces a click through `ShotListener` and never learns who is listening or what it means |
| Architectural pattern | Model-View-Controller across the four packages |
| Collections | A list for positions (order matters), a set for hits (a square is struck once), a map for history (the duplicate rule is key presence) |
| Exceptions | Invalid arguments, a shot at a finished game and an exhausted generator are all refused |

## 4.3 Final class model

> **Figure 1** — Class model of the final code. Compare with Figure 3: eight
classes were added, and every dependency still points inwards.

The finished model has fourteen classes where the plan had six. Every dependency
still runs inwards, and nothing in the model knows about Swing.

## 4.4 Differences from the initial plan

Five changes were made. Ship types became one class composed with an enum rather
than subclasses. JUnit gave way to plain Java harnesses, at the cost given in
section 7.3. The game-over guard went to the controller, once the difference
between a session fact and a grid rule became clear. The interface, planned as
one class, became four. The fifth is the change the plan argued against:
difficulty levels, deferred in section 2.1, were added once the rest was
finished, because `Board` already took its size as a constructor argument that
was already tested.

<!-- UZ -->

---

## O'zbekcha (tekshirish uchun — hisobotga kirmaydi)

## 4.1 Ilova qanday qurilgan

3-bo'limda tasvirlangan to'rt qatlamda o'n to'rtta klass, 1,866 qator Java kodi
joylashgan. `Coordinate` - `equals` va `hashCode` ni qayta aniqlagan o'zgarmas
katak manzili; ularsiz takroriy o'q tanib olinmas edi. `Ship` konstruktori
kerakli uzunlikdagi to'g'ri, uzluksiz chiziq bo'lmagan har qanday narsani rad
etadi. `Board` kemalar va o'qlar tarixiga egalik qiladi va joylashuv bo'yicha
yagona hokimiyat: chegaradan tashqaridagi yoki mavjud kemadan bir qator va bir
ustun ichidagi har qanday katakni rad etadi - diagonal qoida aynan shunday
majburlanadi.

`RandomShipPlacer` flotni eng uzun kemadan boshlab quradi, chunki to'rt katakli
Battleship'ni bo'sh taxtaga qo'yish ancha kam urinish sarflaydi. Bitta kemaga
ikki yuz urinish, butun flotga yuz marta qayta boshlash beriladi; ular tugaganda
cheksiz aylanish emas, istisno chiqariladi. `GameController` o'qlarni taxtaga
uzatadi, o'q va tegishlarni sanaydi, hamda o'yin yutilganmi, o'q chegarasida
yutqazilganmi yoki hali davom etayotganini hal qiladi. Interfeysda `CellStyle`
bitta katakning rangi va belgisini qaytaradi va hech qanday komponentga
tegmaydi, shuning uchun talab qilingan ranglarni displeysiz tekshirish mumkin;
`BoardPanel` esa yorliqlangan to'rni chizadi va bosishni o'zining listener
interfeysi orqali xabar qiladi.

## 4.2 Obyektga yo'naltirilgan tushunchalar

Topshiriq o'n to'rtta tushunchani sanaydi va ularning ko'pini kutadi. O'n
uchtasi namoyish etilgan; quyidagi jadval har birining kodda qayerda uchrashini
ko'rsatadi, yo'q bittasi esa 7.4-bo'limda izohlangan.

| Tushuncha | Loyihada qayerda uchraydi |
| --- | --- |
| Encapsulation | Har bir maydon private, kolleksiyalar nusxalanib kiradi va o'zgartirib bo'lmaydigan holda qaytadi; flot ro'yxatlanganda ham kemalar oshkor qilinmaydi |
| Abstraction | `ShipType`, `ShotResult` va `Difficulty` dasturga kerak narsani nomlaydi, qanday saqlanishini oshkor qilmasdan |
| Inheritance | `GameWindow` klassi `JFrame` dan meros oladi |
| Polymorphism | Swing listener va komponentlarni ularning e'lon qilingan turlari orqali ishlatadi |
| Interfaces | `BoardPanel` o'zining `ShotListener` interfeysini e'lon qiladi, shunda to'r bosishni uning ma'nosini bilmasdan xabar qila oladi; har katakda `ActionListener` ham bor |
| State | Kemaning tegishlari va taxtaning o'qlar tarixi |
| Constructors | To'g'rilikni kafolatlash uchun: noto'g'ri `Ship` yaratib bo'lmaydi |
| Overloading | `Board` ning ikkita konstruktori, ikkita `createBoard` va ikkita `newGame` metodi |
| Overriding | `Coordinate` da `equals`, `hashCode` va `toString`; `Difficulty` da `toString`, shunda combo box'ga renderer kerak bo'lmaydi |
| Accessor methods | `GameController` ning deyarli hammasi o'yinni o'zgartirmay o'qiydi, shunda interfeys o'yinni qo'lga olmasdan chiza oladi; mos keluvchi mutatorlar ataylab yo'q |
| Design pattern | Observer: `BoardPanel` bosishni `ShotListener` orqali e'lon qiladi va kim eshitayotganini ham, buning ma'nosini ham bilmaydi |
| Architectural pattern | To'rt paket bo'ylab Model-View-Controller |
| Collections | Pozitsiyalar uchun list, chunki tartib muhim; tegishlar uchun set, chunki katakka bir marta tegiladi; tarix uchun map, chunki takror qoidasi kalit bor-yo'qligi masalasi |
| Exceptions | Noto'g'ri argumentlar, tugagan o'yinga otilgan o'q va urinishlari tugagan generator e'tiborsiz qoldirilmay, rad etiladi |

## 4.3 Yakuniy class modeli

> **Rasm 1** — Yakuniy kodning class modeli. 3-rasm bilan solishtiring: sakkizta
klass qo'shilgan, lekin har bir bog'liqlik hamon ichkariga yo'nalgan.

Tayyor modelda o'n to'rtta klass bor, rejada oltita edi. Har bir bog'liqlik
hamon ichkariga yo'naladi, modelda esa Swing haqida hech narsa yo'q.

## 4.4 Dastlabki rejadan farqlar

Beshta o'zgarish qilindi. Kema turlari subclass emas, enum bilan birikkan bitta
klass bo'ldi. JUnit o'rnini oddiy Java harness'lari egalladi, uning narxi
7.3-bo'limda. O'yin tugaganini tekshiruvchi qulf, sessiya fakti bilan to'r
qoidasi orasidagi farq aniq bo'lgach, kontrollerga ketdi. Bitta klass deb
rejalashtirilgan interfeys to'rtta bo'ldi. Beshinchisi - rejaning o'zi qarshi
chiqqani: 2.1-bo'limda keyinga qoldirilgan qiyinlik darajalari qolgan ish
tugagach qo'shildi, chunki `Board` allaqachon o'z o'lchamini konstruktor
argumenti sifatida olardi va u argument allaqachon testlangan edi.

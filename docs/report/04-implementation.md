# 4. Implementation

*Target: 300 words plus the final class model. Status: complete.*

---

### 4.1 How the application is built

Fourteen classes, 1,866 lines of Java, sit in the four layers of section 3.
Three carry rules the diagram cannot show. `Coordinate` overrides `equals` and
`hashCode`, without which a repeated shot would not be recognised. The `Ship`
constructor rejects anything that is not a straight unbroken line of the right
length. `Board` refuses any square out of bounds or within one row and one
column of an existing ship, which is how the diagonal rule is enforced.

`RandomShipPlacer` builds a fleet longest ship first, since the four-square
Battleship wastes far fewer attempts on an empty board; it allows a ship two
hundred attempts and the fleet a hundred restarts, then raises an exception
rather than looping. `CellStyle` returns the colour and mark for one square and
touches no component, which is what lets the required colours be checked with
no display.


### 4.2 Object-oriented concepts

The table names where each concept the brief lists appears; the one absent is
explained in section 7.4.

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


### 4.3 Final class model

> **Figure 4** — Class model of the final code. Compare with Figure 3: eight
> classes were added, and every dependency still points inwards.

Every dependency still runs inwards, and nothing in the model knows about
Swing.


### 4.4 Differences from the initial plan

Five changes were made. Ship types became one class composed with an enum
rather than subclasses. JUnit gave way to plain Java harnesses, at the cost
given in section 7.3. The game-over guard moved to the controller. The
interface, planned as one class, became four. The fifth is the change the plan
argued against: difficulty levels, deferred in section 2.1, were added once the
rest was finished, because `Board` already took its size as a tested
constructor argument.

<!-- UZ -->

### 4.1 Ilova qanday qurilgan

3-bo'limdagi to'rt qatlamda o'n to'rtta klass, 1,866 qator Java kodi
joylashgan. Uchtasi diagramma ko'rsata olmaydigan qoidalarni saqlaydi.
`Coordinate` `equals` va `hashCode` ni qayta aniqlaydi; ularsiz takroriy o'q
tanib olinmas edi. `Ship` konstruktori kerakli uzunlikdagi to'g'ri, uzluksiz
chiziq bo'lmagan har qanday narsani rad etadi. `Board` chegaradan tashqaridagi
yoki mavjud kemadan bir qator va bir ustun ichidagi har qanday katakni rad
etadi - diagonal qoida aynan shunday majburlanadi.

`RandomShipPlacer` flotni eng uzun kemadan boshlab quradi, chunki to'rt katakli
Battleship bo'sh taxtada ancha kam urinish sarflaydi; bitta kemaga ikki yuz
urinish, flotga yuz marta qayta boshlash beriladi, ular tugaganda cheksiz
aylanish emas, istisno chiqariladi. `CellStyle` bitta katakning rangi va
belgisini qaytaradi va hech qanday komponentga tegmaydi - aynan shu talab
qilingan ranglarni displeysiz tekshirish imkonini beradi.


### 4.2 Obyektga yo'naltirilgan tushunchalar

Jadval topshiriq sanagan har bir tushuncha kodda qayerda uchrashini ko'rsatadi;
yo'q bittasi 7.4-bo'limda izohlangan.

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


### 4.3 Yakuniy class modeli

> **Rasm 4** — Yakuniy kodning class modeli. 3-rasm bilan solishtiring:
> sakkizta klass qo'shilgan, lekin har bir bog'liqlik hamon ichkariga
> yo'nalgan.

Har bir bog'liqlik hamon ichkariga yo'naladi, modelda esa Swing haqida hech
narsa yo'q.


### 4.4 Dastlabki rejadan farqlar

Beshta o'zgarish qilindi. Kema turlari subclass emas, enum bilan birikkan bitta
klass bo'ldi. JUnit o'rnini oddiy Java harness'lari egalladi, uning narxi
7.3-bo'limda. O'yin tugaganini tekshiruvchi qulf kontrollerga ko'chdi. Bitta
klass deb rejalashtirilgan interfeys to'rtta bo'ldi. Beshinchisi - rejaning
o'zi qarshi chiqqani: 2.1-bo'limda keyinga qoldirilgan qiyinlik darajalari
qolgan ish tugagach qo'shildi, chunki `Board` o'z o'lchamini allaqachon
testlangan konstruktor argumenti sifatida olardi.

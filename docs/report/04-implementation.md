# 4. Implementation

*Target: 300 words plus the final class model. Status: complete.*

---

## 4.1 How the application is built

Fourteen classes sit in the four layers described in section 3. `Coordinate` is
an immutable square location overriding `equals` and `hashCode`, without which a
repeated shot would not be recognised. The `Ship` constructor rejects anything
that is not a straight unbroken line of the right length. `Board` owns the ships
and the shot history and is the sole authority on placement, rejecting any
square out of bounds or within one row and one column of an existing ship: that
is how the diagonal rule is enforced.

`RandomShipPlacer` builds a fleet longest ship first, since placing the
four-square Battleship on an empty board wastes far fewer attempts; exhaustion
raises an exception rather than looping. `GameController` passes shots to the
board, counts shots and hits, and decides whether a game has been won, lost on
the shot limit, or neither. In the interface, `CellStyle` returns the colour and
mark for one square and touches no component, so the required colours can be
checked with no display, while `BoardPanel` draws the labelled grid and reports
a click through a listener interface of its own.

## 4.2 Object-oriented concepts

Appendix C ties twelve of the concepts the brief lists to the code; the three
absent are explained in section 7.4.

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

3-bo'limda tasvirlangan to'rt qatlamda o'n to'rtta klass joylashgan.
`Coordinate` - `equals` va `hashCode` ni qayta aniqlagan o'zgarmas katak
manzili; ularsiz takroriy o'q tanib olinmas edi. `Ship` konstruktori kerakli
uzunlikdagi to'g'ri, uzluksiz chiziq bo'lmagan har qanday narsani rad etadi.
`Board` kemalar va o'qlar tarixiga egalik qiladi va joylashuv bo'yicha yagona
hokimiyat: chegaradan tashqaridagi yoki mavjud kemadan bir qator va bir ustun
ichidagi har qanday katakni rad etadi - diagonal qoida aynan shunday
majburlanadi.

`RandomShipPlacer` flotni eng uzun kemadan boshlab quradi, chunki to'rt katakli
Battleship'ni bo'sh taxtaga qo'yish ancha kam urinish sarflaydi; urinishlar
tugaganda cheksiz aylanish emas, istisno chiqariladi. `GameController` o'qlarni
taxtaga uzatadi, o'q va tegishlarni sanaydi, hamda o'yin yutilganmi, o'q
chegarasida yutqazilganmi yoki hali davom etayotganini hal qiladi. Interfeysda
`CellStyle` bitta katakning rangi va belgisini qaytaradi va hech qanday
komponentga tegmaydi, shuning uchun talab qilingan ranglarni displeysiz
tekshirish mumkin; `BoardPanel` esa yorliqlangan to'rni chizadi va bosishni
o'zining listener interfeysi orqali xabar qiladi.

## 4.2 Obyektga yo'naltirilgan tushunchalar

Ilova C topshiriq sanagan tushunchalardan o'n ikkitasini kodga bog'laydi; yo'q
uchtasi 7.4-bo'limda izohlangan.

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

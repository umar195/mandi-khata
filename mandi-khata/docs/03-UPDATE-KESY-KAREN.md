# App Update Karne Ka Tareeqa (Roman Urdu)

Jab bhi koi naya feature ya tabdeeli aaye, aap ko **poori app dobara install nahi karni parti**. Sirf ek file badalni hoti hai.

---

## Sab se pehle: Aap ka data mehfooz rehta hai

Data app se **alag jagah** rehta hai:

```
C:\Users\<username>\AppData\Roaming\Mandi Khata\khata.db
```

App ki files `D:\MandiKhata\` mein hain. Yani app badalne se data ko **kuch nahi hota**. Koi entry nahi jati, kuch dobara nahi karna parta.

---

## Update ke 5 steps

### Step 1 — Backup lein (30 second)
1. App kholen → **Settings** → **Data & backup**
2. **Backup file (.json)** dabayen
3. File kahin mehfooz rakh lein (Desktop ya USB)

> Ye har update se pehle karen. Kuch ghalat ho jaye to **Restore file** se sab wapas.

### Step 2 — App band karen
Agar app khuli hai to poori band kar den.

### Step 3 — Nayi file rakhen
Main aap ko nayi **`index.html`** file doonga.

1. Purani file ka backup: `D:\MandiKhata\renderer\index.html` ko copy kar ke usi jagah `index-purani.html` naam se rakh lein
2. Nayi `index.html` ko `D:\MandiKhata\renderer\` mein paste karen (purani ke upar — "Replace" dabayen)

### Step 4 — Pehle test karen (build se pehle)
`D:\MandiKhata\run-dev.bat` par double click.

App khul jayegi — nayi tabdeeliyan check kar lein. Sab theek lage to aage barhen.

### Step 5 — Naya .exe banayen
1. Start menu → `cmd` likhen → **right click → Run as administrator**
2. Ye lines chalayen:

```
D:
cd \MandiKhata
set CSC_IDENTITY_AUTO_DISCOVERY=false
npx electron-builder --win portable
```

3. `D:\MandiKhata\dist\` mein nayi **`Mandi Khata 1.1.0.exe`** ban jayegi
4. Purani exe ko delete ya rename kar den, nayi wali chalayen aur uska shortcut bana lein

**Ho gaya.** App kholen — poora purana data wahin mojood milega.

---

## Client ke computer par update kaise karen

Do tareeqe hain.

### Tareeqa A — Sirf nayi exe le jayen (asaan)
1. Apne computer par upar wale steps se nayi `.exe` banayen
2. Wo **ek file** USB mein daal kar client ke PC par le jayen
3. Client ke PC par purani exe ki jagah nayi rakh den, shortcut update kar den
4. Bas — **data waisa ka waisa rahega**, kyunke data alag folder mein hai

> Client ke PC par Node.js waghera kuch nahi chahiye.

### Tareeqa B — win-unpacked wala version chal raha ho
Agar client `win-unpacked\Mandi Khata.exe` chala raha hai, to **poora `win-unpacked` folder** naye se badal den (purana rename kar ke rakh lein jab tak tasalli na ho jaye).

---

## Update ke baad ye check karen

1. App khulti hai aur login ho jata hai
2. **Records** mein purana data mojood hai
3. **Settings → Data & backup** mein likha hai **"SQLite database"**
4. Sidebar ke neeche **"khata.db (SQLite)"** aur save ka waqt
5. Nayi entry karen, app band karen, dobara kholen — entry mojood ho

---

## Agar update ke baad koi masla ho

**App khulti hi nahi / khali screen aati hai**
Purani `index-purani.html` ko wapas `index.html` bana den aur `run-dev.bat` chala lein. Purana version wapas chal jayega.

**Data gayab lagta hai**
Ghabrayen nahi — data `khata.db` mein mojood hota hai. Pehle upar wala season aur address book check karen. Phir bhi na mile to **Settings → Restore file** se apni backup `.json` file wapas daal den.

**"Windows protected your PC"**
Har nayi exe par ye aata hai. **More info → Run anyway**.

---

## Version ka hisaab rakhen

`package.json` mein har update par version barhaate rahen:

```
"version": "1.1.0"   →   "1.2.0"
```

Isse exe ka naam bhi badal jata hai (`Mandi Khata 1.2.0.exe`) aur pata chalta rehta hai kaun sa version chal raha hai.

---

## Kaunsi tabdeeli mein kaunsi file badalti hai

| Tabdeeli | File | Build zaroori? |
|---|---|---|
| Naya tab, naya field, column, report design, hisaab | `renderer\index.html` | Haan |
| Database mein naya table | `renderer\index.html` + `db.js` | Haan |
| Window ka size, menu, printing | `main.js` | Haan |

Zyada tar cheezen sirf pehli line wali hoti hain — yani ek hi file badalni parti hai.

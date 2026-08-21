# Mandi Khata — Install aur `.exe` banane ki Guide (Roman Urdu)

Aap ke paas do tareeqe hain. **Tareeqa A** foran chalta hai (kuch install nahi karna). **Tareeqa B** se asal Windows app aur `.exe` installer banta hai.

---

## Tareeqa A — Portable file (foran, bina install)

1. `MandiKhata-Portable.html` file ko computer par kisi folder mein rakh lein (jaise `D:\MandiKhata\`).
2. Us par **double click** karen — Chrome ya Edge mein khul jayegi.
3. Login karen aur kaam shuru.

- Data isi computer ke browser mein **permanent** mehfooz rehta hai — PC band karne par bhi rehta hai.
- Har hafte **Settings → Data & backup → Backup file (.json)** zaroor le lein.
- **Khayal rakhen:** browser ka "history / site data clear" karne se ye data mit sakta hai. Isi liye asal kaam ke liye **Tareeqa B** behtar hai.

---

## Tareeqa B — Asal desktop app aur `.exe` installer

### Aap ko sirf ek cheez chahiye: Node.js

1. Browser mein kholen: **https://nodejs.org**
2. **LTS** wala bara bara button dabayen (jaise "20.x.x LTS") — Windows Installer download hoga.
3. Us file par double click → Next → Next → Install. Bas.
4. Ye sirf **ek dafa** karna hai, aur sirf **app banane ke liye**. Jis computer par app chalani hai, wahan Node.js ki zaroorat **nahi**.

### Ab app banayen

1. `MandiKhata` folder ko computer par rakhen (jaise `D:\MandiKhata\`).
2. Folder ke andar **`build.bat`** par double click karen.
3. Pehli baar 5–10 minute lagte hain (zaroori files download hoti hain). Internet on rakhen.
4. Kaam khatam hone par **`dist`** folder khud khul jayega. Us mein:

   | File | Kya hai |
   |---|---|
   | `Mandi Khata Setup 1.0.0.exe` | **Installer** — install karne se Desktop aur Start Menu par shortcut ban jata hai |
   | `Mandi Khata 1.0.0.exe` | **Portable** — bina install seedha chalane ke liye (USB se bhi) |

5. Jis bhi computer par app chalani ho, sirf ye `.exe` le jayen aur chala den. **Wahan na Node.js chahiye, na internet.**

### Sirf test karna ho (bina exe banaye)
`run-dev.bat` par double click karen — app seedha khul jayegi.

---

## Data kahan rehta hai (desktop app)

- **Database:** `C:\Users\<aap ka naam>\AppData\Roaming\Mandi Khata\khata.db`
- **Backups:** usi folder ke andar `backups\` — **roz ka backup khud** banta hai, 30 din tak rehta hai
- App ke menu se seedha kholen: **File → Data folder kholen**

### Backup ka mashwara
Hafte mein ek dafa `khata.db` file (ya `backups` folder) copy kar ke **USB / Google Drive** par rakh lein. Naye computer par app install kar ke ye file usi jagah rakh den — poora data wapas aa jayega.

Isi tarah **Settings → Data & backup → Backup file (.json)** wali file bhi kaam karti hai, aur usay **Restore file** se kahin bhi wapas daal sakte hain.

---

## Database khud dekhna ho to

`khata.db` aam SQLite file hai. Free tool **DB Browser for SQLite** (https://sqlitebrowser.org) se khol kar tables dekh sakte hain:

`sales`, `mudda`, `mudda_lines`, `transfers`, `orders`, `books`, `parties`, `unloads`, `profiles`, `settings`

(Ye sirf dekhne ke liye hai — aam istemal mein zaroorat nahi paregi.)

---

## Naya version banana ho

`package.json` mein `"version": "1.0.0"` ko badal kar `1.0.1` kar den, phir dobara `build.bat` chalayen.

---

## Aam masle

| Masla | Hal |
|---|---|
| `build.bat` mein "npm not recognized" | Node.js install nahi hua, ya install ke baad computer restart nahi kiya |
| Download beech mein ruk gaya | Internet check karen aur `build.bat` dobara chalayen |
| Windows ne "unknown publisher" ki warning di | Normal hai (app par paid code-signing certificate nahi hai). "More info → Run anyway" dabayen |
| Antivirus ne rok liya | `dist` folder ko antivirus mein "exception" mein daal den |
| App khuli lekin data khali | Pehli baar aisa hi hota hai. Settings se godown/party add karen aur entry shuru karen |

---

## Folder mein kya kya hai

```
MandiKhata/
├── build.bat              ← .exe banane ke liye (double click)
├── run-dev.bat            ← sirf test karne ke liye
├── main.js                ← app ki window aur menu
├── preload.js             ← app aur database ka pul
├── db.js                  ← SQLite database ka kaam
├── package.json           ← app ki settings aur version
├── renderer/
│   └── index.html         ← poora system (saare tabs)
└── docs/
    ├── 01-ISTEMAL-GUIDE.md
    └── 02-SETUP-AUR-EXE-BANANA.md
```

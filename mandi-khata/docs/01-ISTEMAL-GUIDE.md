# Mandi Khata — Istemal ki Guide (Roman Urdu)

Ye system aap ke poore khate ka kaam sambhalta hai — **sale entries, mudda, godown transfer, sale order, reports aur invoice** — sab kuch **offline**, isi computer par. Internet ki bilkul zaroorat nahi.

---

## 1. Login

App khulte hi login screen aati hai.

- **Username:** `demo`
- **Password:** `demo123`

Password baad mein **Settings → Login & password** se khud badal sakte hain.
Sidebar ke neeche **Logout** ka button hai.

> Yaad rahe: ye login sirf is computer par doosre logon ko rokne ke liye hai. Asal hifazat ke liye Windows ka apna password bhi laga kar rakhen.

---

## 2. Sab se pehle kya karen (pehli baar)

Naya system bilkul khali hota hai. Tarteeb ye rakhen:

1. **Settings** tab kholen
   - **Dealers:** apne bandon ke naam theek karen (JAVED, ABID, ASIF, TUFAIL, AKRAM, SHOKAT). Naya dealer bhi add kar sakte hain.
   - Har dealer ke saamne ✏️ dabayen aur uska **gari target** likhen (jaise 600).
   - **Unload points (godown):** apne saare godown add karen.
   - **Party names (mills):** apni saari parties / mills add karen.
2. **Profile** tab kholen — Mandi Khata ka naam, phone, address, email bharen. Yehi invoice aur DK slip ke header par chhapega. Har dealer ki apni profile bhi alag bhar sakte hain.
3. Ab **New sale** se entries shuru karen.

---

## 3. Upar aur bayen taraf kya hai

- **Season (sidebar mein sabse upar):** Summer = **1 June se 31 October**, Winter = **1 November se 31 May**.
  Poora system usi season ka data dikhata hai jo yahan chuna hua ho. "Sab seasons" ka option bhi hai.
- **Address book / dealer:** kis bande ka khata dekhna hai. Nayi entry bhi isi mein jaati hai.
- **Search (Ctrl + K):** upar ka search box. Tab badalte hi khud khali ho jata hai.

---

## 4. Tabs — ek ek kar ke

### Dashboard
Ek nazar mein: rate average, total weight aur man, moisture average, bonus, entries.
Neeche **gari vs target** ki patti, daily weight ka chart, is mahine ki party wise sale, aur aakhri entries.

### New sale (entry)
Fields: **Address book, Date, Farmar name, Weight (kg), Rate (Rs/man), Moisture, Party name, Unload point, Gari no, Bonus, DK no**.

- Dayen taraf **live totals**: man (÷40), bonus weight, gari (÷13,200).
- **DK no khud aap likhen ge** — jo likhen ge wohi record hoga.
- **Save sale** ya **Save & print slip** (slip turant chhapne ke liye).
- Save hote hi saare fields khali ho jate hain, sirf date aur address book wahi rehte hain — lagataar entry asaan ho.
- Gari no mein apni gari ke liye **ZATI** likhen.

### Records
Saari sale entries + godown transfers ek jagah.

- Upar toggle: **Dono / Sirf sale / Sirf transfer**
- Date ke liye: **Aaj · 7 din · 30 din · Ye month · Sab**, ya From/To calendar se apni marzi ki range
- Filter: farmar, party, unload
- Har row par ✏️ **edit** (aur wahin **delete**) aur 🖨 **DK slip**
- Neeche **pagination** — 25/50/100/200/500 per page
- **Export CSV** se poori list Excel mein

### Stats
- Counters: total gari, weight, moisture average, rate average, entries, godown transfer
- Har dealer ka **gauge** apne target ke muqable, aur bara **Total Gari** gauge
- **Daily stats:** kisi bhi din ke gauges, us din ka banda wise hisaab, aur "din ba din" table
- **Party wise total** (sale + transfer) aur **Godown wise total** (sale + transfer in)
- **Season by season** — pichle saalon ka moqabla, aur "Kholen" se seedha us season mein

### Monthly reports
Party / unload / banda / farmar ke hisaab se mahina-ba-mahina table.
Har row ke aakhir **🧾** ka button — us party ya mill ki **invoice** ban jati hai (print / Save as PDF).

### Directory
Farmars, parties aur unload points ki list — rank number ke saath, **zyada se kam** tarteeb mein. Sort badal sakte hain (weight, gari, man, entries, rate avg, naam). Cards ya list view.

### Sale order
Bilkul alag khata — **iska data kisi doosre tab mein shamil nahi hota, na kisi total mein jama ya minus hota hai.**

- Form: **Tareekh, Party, Mill, Godown, Wazan (kg), Rate, Gari no, Order no, Note**
- Upar apne stats: orders, total wazan, total man, rate average, pending
- Search: party wise, mill wise, godown wise, status, aur date range
- Har order par **View / Edit / Delivered**
- **PDF report:** Mill wise ya Party wise chunein → phir "Sab" (total + har ek ki detail) ya kisi **ek** mill/party ki report → **PDF banayen** → **Print / Save as PDF**

### Godown transfer
Ek godown se doosre godown maal ki movement.

- Form: **Date, Party, Godown se (from), Godown tak (to), Weight, Rate, Moisture, Gari no, DK no, Driver, Note**
- Status: **IN TRANSIT** → **Received**
- Summary: route wise total aur **godown balance**
- **Zaroori usool:** jis godown se maal nikla uske total mein se **minus nahi hota**; jis godown mein aaya uske total mein **plus** ho jata hai. "Bahar gaya" ka column sirf record ke liye hai.

### Mudda
Har party/farmar ka alag mudda, uski rows ke saath (weight, rate, DK, expense, JV).

- **New mudda** ka gold button; ek row se shuru hota hai, **+ Add row** se aur rows
- Filter: **har banda (selector)**, **har farmar/party**, **har godown**, date range
- Har mudda par **View / Edit / Close**
- **Close** karne par mudda "Closed" mein chala jata hai aur wahan likha hota hai ke **kitne din baad khud delete hoga (1 month)**. "Run cleanup" se purane khud hat jate hain.
- Summary: banda wise, farmar wise, godown transfers

### Import Excel
Apni purani Excel file (.xlsx / .xlsm / .csv) yahan drag karen ya "File chunen" dabayen.

App khud pehchan leti hai:
- Sheet mein **DATE + WEIGHT** ho → **address book** ki sheet (phir chunen kis dealer ki book mein daalni hai)
- **S NO + WEIGHT + JV** ho → **mudda** ki sheet

Dates bhi khud theek ho jati hain (Excel jahan 1–12 tarikh ko month samajh leta hai, ya galat saal).

### Settings
- Dealers add / remove, aur ✏️ se **target** badalna
- **Unload points (godown)** add / remove
- **Party names (mills)** add / remove
- **Data & backup** (neeche dekhen)
- **Login & password**

### Profile
Mandi Khata (master) aur har dealer ki alag profile — Name, Phone, Address, Email. Master wali info invoice aur DK slip ke header par chhapti hai.

---

## 5. Save aur Backup

- **Har tabdeeli khud save hoti hai.** Sidebar ke neeche "Save ho gaya" aur waqt likha aata hai.
- Desktop app mein data **`khata.db`** naam ki SQLite file mein rehta hai, aur **roz ka backup** khud banta hai.
- **Settings → Data & backup** se:
  - **Abhi save karen**
  - **Backup file (.json)** — download kar ke USB ya Drive par rakh lein
  - **Restore file** — backup se poora system wapas
  - **Sab data mitayen** — sirf tab jab bilkul naya shuru karna ho (pehle backup zaroor lein)
- App ke menu se: **File → Backup abhi banayen**, aur **File → Data folder kholen**

---

## 6. Print aur PDF

Har print (invoice, DK slip, sale order report) browser/app ke print dialog se hoti hai — wahan **"Save as PDF"** chunein to PDF file ban jati hai.

> Print dialog mein **"Background graphics"** ka option **on** kar lein, warna gold rang wali lines print mein nahi aayen gi.

---

## 7. Kuch kaam ke shortcuts

| Shortcut | Kaam |
|---|---|
| `Ctrl + K` | Search box par jayen |
| `Enter` (DK no field mein) | Sale save + agli entry |
| `Esc` | Koi bhi panel / modal band |
| `Ctrl + P` | Print |

---

## 8. Hisaab kaise lagta hai

| Cheez | Formula |
|---|---|
| Man | Weight ÷ 40 |
| Gari | (Weight + bonus weight) ÷ 13,200 (yani 330 man) |
| Bonus weight | Weight × bonus |
| Baqi | Target − gari |

Rate aur moisture ka **average** liya jata hai (khali rows chhod kar).
Rupay ka total system nahi lagata — wo aap apne hisaab se lagate hain.

---

## 9. Aam masle

**"Nayi entry nazar nahi aa rahi"**
Dekhen ke upar wala **season** aur **address book** wohi hai jismein entry ki thi. System khud bhi switch kar deta hai aur toast mein bata deta hai.

**"Purana data gayab ho gaya"**
Settings → Data & backup mein storage ka tareeqa dekhen. Agar "Sirf session" likha ho to file browser mein khuli hai jahan storage band hai — desktop (.exe) version istemal karen ya backup file se restore karen.

**"Print mein rang nahi aa raha"**
Print dialog mein "Background graphics" on karen.

**"Excel import mein kuch nahi mila"**
Sheet ke column headings check karen — address book ke liye DATE aur WEIGHT, mudda ke liye S NO, WEIGHT aur JV zaroori hain.

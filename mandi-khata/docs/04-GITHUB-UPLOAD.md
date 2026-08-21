# GitHub par upload karne ka tareeqa (Roman Urdu)

## Step 1 — Account banayen
1. https://github.com → **Sign up**
2. Username professional rakhen (jaise `yasirhanif`)
3. Email verify karen

## Step 2 — Repository banayen
1. Upar dayen **+** → **New repository**
2. Name: `mandi-khata`
3. Description: `Offline desktop ledger for grain traders — Electron + SQLite`
4. **Public** chunein
5. README, .gitignore, license — **kuch bhi tick na karen** (ye pehle se mojood hain)
6. **Create repository**

## Step 3 — Files upload karen
1. Nayi repo ke page par **uploading an existing file** ka link dabayen
2. `mandi-khata` folder ke **saare items** drag karen
3. Neeche **Commit changes**

`node_modules`, `dist` aur `.db` files khud ba khud chhoot jayengi (`.gitignore` mein likhi hain).

## Step 4 — Live demo on karen
1. Repo → **Settings** → bayen menu se **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` · Folder: **`/docs`** → **Save**
4. 2 minute baad link aa jayega:
   `https://<username>.github.io/mandi-khata/`
5. Kholen → login `demo` / `demo123` → **Settings → Sample data load karen**

## Step 5 — README theek karen
README aur `package.json` mein `YOUR-USERNAME` likha hai — usay apne GitHub username se badal den.
GitHub par file kholen → **pencil icon** → badlen → **Commit changes**.

## Step 6 — Screenshots lagayen
1. Demo link kholen, sample data load karen
2. `Win + Shift + S` se 4 screenshots lein: dashboard, stats, mudda, PDF report
3. Repo → `screenshots` folder → **Add file → Upload files**
4. Naam bilkul ye rakhen: `dashboard.png`, `stats.png`, `mudda.png`, `report.png`

## Step 7 — Repo ko sajayen
Repo ke home page par dayen taraf **About** ke saath ⚙️ icon:
- Website: apna GitHub Pages link
- Topics: `electron` `sqlite` `offline-first` `desktop-app` `javascript` `erp`

## Aakhri check
- [ ] Koi asal password nahi (sirf `demo` / `demo123`)
- [ ] Client ka asal data ya `khata.db` upload nahi hui
- [ ] `YOUR-USERNAME` har jagah badal diya
- [ ] Demo link chal raha hai
- [ ] Screenshots nazar aa rahe hain

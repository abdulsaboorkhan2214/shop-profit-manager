# Shop Profit Manager (Windows desktop app)

Simple shop app in Urdu and English: categories → products (photo + buying price) → sell at any price (retail / bulk) → bill → profit.

## For the shop (client)
**Option A, installer:** run `Shop-Profit-Manager-Setup-1.0.0.exe` → Next → Install. It puts an icon on the desktop.
**Option B, zip:** unzip `Shop-Profit-Manager-Windows-1.0.0.zip` anywhere (for example `C:\Shop Profit Manager`), open the folder, double-click **Shop Profit Manager.exe**. Right-click it → *Send to → Desktop (create shortcut)*.

Windows may show "Windows protected your PC" the first time, because the app is not code-signed. Click **More info → Run anyway**.

* Data is saved on the laptop in `%APPDATA%\Shop Profit Manager\data`.
* A backup is made automatically every day in `%APPDATA%\Shop Profit Manager\backups` (the last 60 days are kept). Settings → *Open backups folder* / *Restore from backup*.
* No internet needed. Bills print straight to the shop's printer.

## For the developer
```
npm install          # also copies the offline fonts into app/fonts
npm start            # run the app
node_modules/.bin/electron scripts/smoke.js   # automatic test: adds items, sells, checks saved files
npm run dist         # build the Windows installer (run on Windows, or an Intel/Rosetta Mac)
```
The installer can also be built by GitHub: push this folder to a GitHub repo → Actions → *Build Windows installer* → Run workflow → download the `.exe` from the run's artifacts.

Code: `main.js` (window, saving files, daily backup, printing), `preload.js` (safe bridge), `app/index.html` + `app/app.js` (the app screens).

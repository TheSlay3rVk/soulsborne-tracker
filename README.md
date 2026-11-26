# Soulsborne Boss Tracker

A spoiler-free boss skill tree for Demon's Souls, Dark Souls I–III, Bloodborne, Sekiro, Elden Ring and Nightreign.
It runs entirely in the browser. There are no accounts, no server and no tracking, and **each person's progress stays on their own device**.

---

## 1. What's in this folder

```
soulsborne-tracker/
├── index.html              ← the whole app (all screens, styles and logic)
├── manifest.webmanifest    ← name, colours and icons used when installing the app
├── sw.js                   ← service worker: makes the app open offline after the first visit
├── README.md               ← this guide
└── icons/
    ├── favicon.svg              ← browser tab icon
    ├── icon-192.png             ← app icon (Android / desktop)
    ├── icon-512.png             ← app icon, large
    ├── icon-maskable-192.png    ← Android adaptive icon (safe-zone padded)
    ├── icon-maskable-512.png
    └── apple-touch-icon.png     ← iPhone / iPad Home Screen icon (180×180)
```

Upload **all of it, with the same structure**. `index.html` still works on its own if you double-click it,
but install and offline support need it to be hosted with the other files.

---

## 2. Put it online with GitHub Pages (free)

You need a free GitHub account. Everything below happens in your web browser, with no command line.

1. Sign in at **github.com** and click **+** (top right) → **New repository**.
2. Name it `soulsborne-tracker`, choose **Public**, then click **Create repository**.
   (GitHub Pages is free for public repositories.)
3. On the new, empty repository page, click **uploading an existing file**.
4. Unzip the folder you downloaded, open it, select **everything inside it** (`index.html`, `manifest.webmanifest`,
   `sw.js`, `README.md` and the `icons` folder) and drag it onto the upload page.
   Make sure `index.html` sits at the top level of the repository, **not** inside another folder.
5. Click **Commit changes**.
6. Go to **Settings** (tab under the repository name) → **Pages** (in the "Code and automation" section of the sidebar).
7. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
8. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
9. Wait a minute or two, then refresh the Pages settings screen. It shows your link:

   **`https://YOUR-USERNAME.github.io/soulsborne-tracker/`**

Open that link to check it works, then share it.

> **Alternative: Netlify Drop (also free).** Go to **app.netlify.com/drop**, sign in, and drag the unzipped folder onto the page.
> You get a link like `https://something.netlify.app`. Updating means dragging the new folder onto your site's **Deploys** page.

---

## 3. Sharing with friends

Send them the link. That's all.

* Everyone who opens the link gets **their own empty tracker**. Your progress is never uploaded, shared or visible to anyone.
* Progress is stored in each person's browser (localStorage) **on that device**. A friend's phone and laptop are separate trackers unless they move progress with **Export / Import backup** (see section 6).
* Inside the app, **☰ → Share app link** shares the same link from your phone.

---

## 4. Install on iPhone or iPad

Use **Safari** (Add to Home Screen is a Safari feature on iPhone).

1. Open the link in **Safari**.
2. Tap **Share**. If you don't see it, tap **⋯** next to the address bar first, then **Share**.
3. Scroll down and tap **Add to Home Screen**.
   (If it's missing, scroll to the bottom of the list, tap **Edit Actions** and add it.)
4. Leave **Open as Web App** switched **on**, then tap **Add**.

The tracker now opens full-screen from its own icon and works without signal after the first launch.

> **Important on iPhone:** Safari may clear website data for sites you haven't visited in a while. Adding the tracker to the
> Home Screen and using it from there keeps your progress much safer. Export a backup now and then (☰ → Export backup).

## 5. Install on Android (and desktop)

**Android, Chrome:** open the link, then tap **Install** in the tracker's top bar, or open Chrome's **⋮** menu → **Install app**
(on some phones it says **Add to Home screen**) → **Install**.

**Samsung Internet:** menu **≡** → **Add page to** → **Home screen**.

**Windows / Mac / Linux, Chrome or Edge:** click **Install** in the tracker's top bar, or the install icon at the right end
of the address bar.

In every case, the installed app opens in its own window and keeps working offline.

---

## 6. Bring over the progress you already have

Browsers keep saved data separately for every address. Progress you recorded in the old double-clicked file
(`file://…`) doesn't automatically appear on your new `github.io` link. To move it:

1. Save the new `index.html` **over your old tracker file**, keeping the same name and location you've always opened.
   (Same name and place means the same saved progress. Your existing save is upgraded automatically and nothing is lost.)
2. Double-click it to open it as usual and check your progress is there.
3. Click **☰** (top right) → **Export backup**. A `soulsborne-tracker-backup-YYYY-MM-DD.json` file is downloaded.
4. Open your new hosted link (on any device, including your phone) → **☰** → **Import backup** → pick that file →
   **Merge** (adds it to whatever is there) or **Replace** (uses exactly the backup).

The same Export / Import steps move progress between your own phone, tablet and computer, or between browsers.
Before any import, the tracker keeps a safety copy of what was there.

---

## 7. Updating the hosted app later

1. Edit the files on your computer (usually just `index.html`).
2. Open **`sw.js`** and bump the version number near the top, e.g.
   `const VERSION = '3.0.0';` → `const VERSION = '3.0.1';`
   This tells installed copies to refresh their offline files. **Do this every time you publish.**
3. On GitHub, open the repository → **Add file** → **Upload files** → drag in the changed files (same names) → **Commit changes**.
4. GitHub Pages republishes in about a minute.

What your friends see:

* The next time they open the app (or bring the installed app back to the screen), it picks up the new version and
  shows a short "The tracker was updated" notice. Occasionally, closing and reopening the app is needed.
* **Their progress is untouched.** Updates replace only the app files; saved progress lives separately in each browser.

You can also edit a file directly on GitHub: click it → pencil icon → **Commit changes**. Remember to bump `VERSION` in `sw.js` too.

---

## 8. Troubleshooting

| Problem | Fix |
|---|---|
| The link shows a 404 page | Wait two minutes after setting up Pages. Check that `index.html` is at the top level of the repository and the branch is **main / (root)**. Repository names are case-sensitive in the link. |
| No **Install** option | Use the `https://` link (not a downloaded file). On iPhone use Safari's Share → Add to Home Screen. Private/Incognito windows can't install apps. |
| Changes don't show up | Check `VERSION` in `sw.js` was bumped, then close the app fully and reopen it. |
| Progress missing on another device | Expected: each device keeps its own save. Use ☰ → Export backup, then Import backup on the other device. |
| "Storage is blocked" warning | You're in a private/incognito window, or the browser is blocking site data. Open the link in a normal window. |
| Progress disappeared after clearing browser data | Clearing site data for the link deletes the save. Import your latest backup. |

## Privacy

* The app makes **no network requests** except downloading its own files from wherever you host them.
* Nothing you record is ever sent anywhere. The service worker only caches the app files and never touches your saves.
* Everyone on `YOUR-USERNAME.github.io` shares one web "origin", so the tracker uses its own uniquely named storage key and cache
  names. It won't clash with other projects you host there.

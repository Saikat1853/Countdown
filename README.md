# ⏳ Countdown PWA

A mobile-first Progressive Web App to track events with daily notifications.

## 📱 Install on Android (5 minutes, free)

### Step 1 — Host on GitHub Pages (free)

1. Go to **github.com** → Sign in (or create a free account)
2. Click **"New repository"** (the green button or + icon)
3. Name it: `countdown` → Set to **Public** → Click **Create repository**
4. Click **"uploading an existing file"** link
5. Drag & drop ALL 5 files:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon-192.svg`
   - `icon-512.svg`
6. Click **Commit changes**
7. Go to **Settings → Pages**
8. Under **Source**, select **Deploy from a branch → main → / (root)**
9. Click **Save**
10. Wait ~60 seconds. Your app is live at:
    `https://YOUR-USERNAME.github.io/countdown/`

### Step 2 — Add to Android Home Screen

1. Open **Chrome** on your Android phone
2. Visit your GitHub Pages URL above
3. Tap the **3-dot menu (⋮)** in the top right
4. Tap **"Add to Home screen"** or **"Install app"**
5. Tap **Add** — done! ✅

The app icon appears on your home screen like a real app.

### Step 3 — Enable Notifications

1. Open the app from your home screen
2. Tap **+** to add an event
3. Keep "Daily Reminder" toggled ON
4. Tap **Add Event** — Chrome will ask for notification permission
5. Tap **Allow**

From now on, every time you open the app on a new day, it sends a notification for each upcoming event. 🎉

---

## 🔔 How notifications work

- **When you open the app** each day → fires notifications for all events with reminders on
- **Immediately when you add** a new event → shows a preview notification
- Works even when the app is in the background (via Service Worker)

---

## 💡 Tips

- Events are saved locally on your phone (no account needed)
- Numbers turn **yellow** when ≤ 7 days away, **red** when it's today
- Switch to the **Past** tab to see completed events
- The app works fully offline after first load

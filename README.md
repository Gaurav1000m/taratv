# TARA TV 🍿🎬

TARA TV is a feature-rich, ultra-modern web application for streaming the latest HD movies, TV series, anime, and Live TV formats, all tailored with a sleek glassmorphism design and seamless performance. 

## 🌟 Key Features

- **Cross-Platform Responsive Design:** Dedicated desktop (`index.html`) and mobile (`mobileview.html`) experiences with auto-device redirection for the perfect view on any screen size.
- **Progressive Web App (PWA):** Installable on Android/iOS via Service Workers (`sw.js`). Includes an offline experience and blazing-fast loading speeds.
- **Robust Media Player:** Integrates **Plyr.io** and **HLS.js** within a standalone `videoplayer.html` for playing high-quality video formats including standard mp4 and live `.m3u8` streaming channels.
- **Authentication System:** Integrated with **Firebase** to provide secure Email/Password & Anonymous Guest Login functionalities natively on the platforms.
- **Interactive UI/UX:**
  - Modern Glassmorphism aesthetic with CSS-based hover states & pulse animations.
  - Native CSS scroll-snap sliders for mobile cards ensuring buttery smooth swipes.
  - Watchlist integration & "Mood Bot" which recommends movies based on the user's current mood.
  - Notifications & Dynamic Search interface.
- **Admin Backend:** Includes a secure admin portal mockup (`taratv-secure-admin-portal.html`) for managing video catalogs.
- **Anti-Debug Security Setup:** Pre-configured with basic DevTools shortcut blockers and anti-right-click options restricting unauthorized code copying.

## 🛠️ Technology Stack

- **Frontend:** HTML5, Modern CSS Variables & Animations, Vanilla JavaScript.
- **Backend & DB:** Google Firebase (Realtime Database & Authentication).
- **Libraries:**
  - [Firebase JS SDK](https://firebase.google.com/docs/web/setup) (Compat Version `9.15.0`)
  - [Plyr.js](https://plyr.io/) for fluid media playback.
  - [HLS.js](https://github.com/video-dev/hls.js/) for live TV (HTTP Live Streaming) handling.
  - [FontAwesome](https://fontawesome.com/) for crisp iconography.

## 📱 Project Structure

```text
📁 taratv
├── 📄 index.html                      # Main Desktop Application entry
├── 📄 mobileview.html                 # Main Mobile Application Entry
├── 📄 videoplayer.html                # Shared Video Player Component
├── 📄 taratv-secure-admin-portal.html # Content Upload / Admin CMS
├── 📄 sw.js & manifest.json           # Service workers and PWA manifests
├── 📄 .htaccess                       # Server redirect and routing rules
└── 📁 upload/                         # Local static assets & logos
```

## 🚀 How to Run Locally

1. Clone or download the repository to your local machine.
2. Because this project uses Service Workers and Firebase fetch APIs, it must be run on a local development server avoiding CORS issues. 
   - *Tip:* Use tools like VS Code **Live Server**, Node's `http-server`, or XAMPP.
3. Open `index.html` on your desktop or `mobileview.html` on your smartphone browser. 
4. The built-in device checker will automatically route you to the correct layout format for your screen size!

## 🔐 Configuration (Firebase)

To connect this application to your own Firebase backend:
1. Create a project at the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** (Email/Password & Anonymous).
3. Enable **Realtime Database**.
4. Swap the Firebase configuration credentials located inside the `<script>` tags across `.html` files (e.g., `index.html`, `mobileview.html`, `taratv-secure-admin-portal.html`).

---

*Enjoy high-quality streaming tailored for all devices!*

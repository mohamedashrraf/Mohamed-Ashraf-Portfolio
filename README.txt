PORTFOLIO — how it works
========================

FILES
  index.html          -> your public portfolio (deploy & share this)
  dashboard.html      -> private editor (keep for yourself)
  data.json           -> offline/fallback content
  firebase-config.js  -> your Firebase keys + dashboard password

HOW CONTENT LOADS (index.html tries in this order):
  1. Firebase Firestore  (live, updates instantly for everyone)
  2. data.json           (if Firebase isn't configured)
  3. built-in defaults   (last resort)

So BOTH methods work. Set up Firebase for live editing, and data.json
stays as a backup.

-----------------------------------------------------------------
FIREBASE SETUP (one time, ~10 min)
-----------------------------------------------------------------
1. Go to https://console.firebase.google.com  ->  Add project.

2. Build > Firestore Database > Create database > production mode.

3. Register a Web app (</> icon) and copy the firebaseConfig object.

4. Open firebase-config.js and:
     - paste your firebaseConfig values
     - change DASHBOARD_PASSWORD to your own password

5. Firestore > Rules  -> paste this, then Publish:

   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /portfolio/{doc} {
         allow read: if true;
         allow write: if true;   // simple mode (password is enforced in the dashboard)
       }
     }
   }

   NOTE: "allow write: if true" means anyone who knows the Firestore URL
   could technically write. The in-dashboard password only guards the UI.
   For real protection later, switch to Firebase Authentication and use
   "allow write: if request.auth != null".

EDITING & PUBLISHING
  1. Open dashboard.html (loads current live content automatically).
  2. Edit anything: profile, projects, skills, experience, education, icons.
  3. Click "Publish to Firebase" -> enter your password -> live for everyone.
     (Or "Download data.json" to update the fallback file.)

-----------------------------------------------------------------
RUNNING LOCALLY
-----------------------------------------------------------------
Browsers block fetch() and Firebase on file://, so don't just double-click.
Run a tiny server from this folder:

    python3 -m http.server 8000

then open  http://localhost:8000/index.html  and  /dashboard.html

DEPLOYING (free): upload the folder to Netlify (drag & drop), GitHub Pages,
or Vercel. Firebase works automatically over https.

ICONS: every icon is a Font Awesome class (e.g. "fa-brands fa-react").
Browse: https://fontawesome.com/icons

/* Scheduler Plus sign-in: Google accounts through Firebase.
   The pages call the same functions as the demo: SPAuth.ready() -> the signed-in account or null, SPAuth.signIn(), SPAuth.signOut().
   SPAuth.firebase() hands the app the loaded Firebase pieces for syncing. */
window.SP_FIREBASE = {
  "apiKey": "AIzaSyCWwq-5MGEZn9BcJt5CPSlg2jCED5wZgfM",
  "authDomain": "scheduler-pro-d237f.firebaseapp.com",
  "projectId": "scheduler-pro-d237f",
  "storageBucket": "scheduler-pro-d237f.firebasestorage.app",
  "messagingSenderId": "58573099360",
  "appId": "1:58573099360:web:9581e8ad4de5cb16264e05"
};
window.SPAuth = (() => {
  const V = '12.19.0', base = `https://www.gstatic.com/firebasejs/${V}/`;
  const load = (async () => {
    const [appM, authM, fsM] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
    const app = appM.initializeApp(window.SP_FIREBASE);
    const auth = authM.getAuth(app);
    let db;
    // A copy of your schedule is kept on this device, so the app opens and works offline; it syncs when you're back online.
    try { db = fsM.initializeFirestore(app, { localCache: fsM.persistentLocalCache({ tabManager: fsM.persistentMultipleTabManager() }) }); }
    catch (e) { db = fsM.getFirestore(app); }
    if (window.SP_EMULATOR) { authM.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); }
    return { appM, authM, fsM, app, auth, db };
  })();
  const toUser = u => u && { uid: u.uid, name: u.displayName || '', email: u.email || '', photo: u.photoURL || '' };
  let cur = null;
  const ready = load.then(f => new Promise(res => { const off = f.authM.onAuthStateChanged(f.auth, u => { cur = toUser(u); off(); res(cur); }); }));
  return {
    mode: 'google',
    current: () => cur,
    ready: () => ready,
    firebase: () => load,
    async signIn() {
      const f = await load, p = new f.authM.GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      try { const r = await f.authM.signInWithPopup(f.auth, p); cur = toUser(r.user); return cur; }
      catch (e) {
        // Browsers that block the sign-in window get a full-page sign-in instead; it returns here signed in.
        if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) { await f.authM.signInWithRedirect(f.auth, p); return null; }
        throw e;
      }
    },
    async signOut() { const f = await load; if (window.SP_BEFORE_SIGNOUT) try { window.SP_BEFORE_SIGNOUT(); } catch (e) {} await f.authM.signOut(f.auth); cur = null; },
  };
})();

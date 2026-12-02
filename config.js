/* SETTINGS FOR THE G11 CIT FINAL PROJECT (Online Store SQL)
   Firebase: the same database as your lessons and labs ("insertion-games").
   SESSION_KEY keeps this project's records separate from your other lessons. Change it for a new year/term.
   TEACHER_PIN opens board.html: share it with the teachers. ADMIN_PIN: keep it to yourself.                                         */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyApQArObKJckRxiLJjGJMyJv8YHgKW1AOM",
  authDomain: "insertion-games.firebaseapp.com",
  databaseURL: "https://insertion-games-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "insertion-games",
  storageBucket: "insertion-games.firebasestorage.app",
  messagingSenderId: "429460043685",
  appId: "1:429460043685:web:32fa41256cb84cacb1da4c"
};
window.SESSION_KEY = "g11t1-cit-final-store-2026";

/* MIS branches. The short code (left) is used in links, e.g. index.html?branch=salamah */
window.BRANCHES = {
  "salamah": "Al Salamah",
  "downtown-girls": "Downtown Girls",
  "downtown-boys": "Downtown Boys",
  "muhammadiyah": "Al Muhammadiyah"
};
window.TEACHER_PIN = "2026";   // for all teachers: opens board.html
window.ADMIN_PIN = "7319";     // only for you: needed to clear ALL sections at once
window.MAX_CHECKS = 3;   // how many times a student may press "Check answer" on each fill-in-the-blanks question

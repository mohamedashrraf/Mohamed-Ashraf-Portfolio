/* =============================================================
   FIREBASE CONFIG  —  الوحيد اللي محتاج تعدّله
   -------------------------------------------------------------
   1) من Firebase Console > Project settings > Your apps > Web app
      انسخ الـ firebaseConfig والصقه هنا بدل القيم الفاضية.
   2) غيّر DASHBOARD_PASSWORD لباسورد قوي من عندك.

   ملاحظة: مفاتيح firebaseConfig مش سرية (Firebase مصمم كده)،
   الحماية الحقيقية من الـ Rules في Console. الباسورد ده مجرد
   حاجز بسيط لفتح الداشبورد — كفاية لبورتفوليو.
   ============================================================= */

const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

/* غيّر ده لباسورد من عندك */
const DASHBOARD_PASSWORD = "change-me-123";

/* مكان تخزين البيانات في Firestore (سيبه زي ما هو) */
const FIRESTORE_COLLECTION = "portfolio";
const FIRESTORE_DOC = "content";

/* هل الإعداد مكتمل؟ (لو لأ، الموقع هيرجع لـ data.json) */
const FIREBASE_READY = Boolean(firebaseConfig.projectId && firebaseConfig.apiKey);

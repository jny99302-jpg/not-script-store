# Not script — متجر منتجات (عربي RTL)

متجر جاهز بألوان **وردي / بنفسجي / أزرق** مع:
- تحريك ماوس قوي (Cursor مخصص + بارالاكس + خلفية متحركة)
- صفحات: الرئيسية / المنتجات / صفحة منتج / السلة / الدفع / حول-تواصل
- Firebase: Auth + Firestore + Storage
- الدفع: **Visa + Apple Pay عبر Stripe** (وتحويل بنكي يدوي كخيار إضافي)

---

## 1) التشغيل محليًا

```bash
npm i
npm run dev
```

افتح: http://localhost:3000

---

## 2) إعداد Firebase

### A) أنشئ مشروع Firebase
1. Firebase Console → Create project
2. **Authentication** → Sign-in method → فعّل **Email/Password**
3. **Firestore Database** → Create database
4. **Storage** → Get started

### B) أنشئ Web App وخذ مفاتيح NEXT_PUBLIC
من Project settings → Your apps → Web app.

### C) إعداد صلاحيات لوحة التحكم (Admin)
حط الإيميلات المسموح لها بالدخول في:
`NEXT_PUBLIC_ADMIN_EMAILS` (مفصولة بفواصل).

> ملاحظة أمنية: هذا أسلوب بسيط (MVP). الأفضل لاحقًا استخدام Custom Claims + Rules.

---

## 3) إعداد Stripe (Visa + Apple Pay)

### A) مفاتيح Stripe
من Stripe Dashboard:
- Publishable key → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- Secret key → `STRIPE_SECRET_KEY`

### B) Apple Pay
Apple Pay يحتاج:
- حساب Stripe مفعّل
- تفعيل Wallets/Apple Pay
- التحقق من الدومين (Domain verification) داخل Stripe

> الدفع يستخدم `automatic_payment_methods` لذلك Apple Pay يظهر تلقائيًا إذا توفرت الشروط.

### C) Webhook (اختياري لكن مُهم)
للتحديث التلقائي لحالة الطلب بعد الدفع (Success/Failed)، أضف Webhook:
- Endpoint: `https://YOUR_DOMAIN/api/stripe/webhook`
- Events: `payment_intent.succeeded`, `payment_intent.payment_failed`

(غير مضاف في هذا الإصدار — تقدر تضيفه بسهولة لاحقًا)

---

## 4) ملف env

أنشئ ملف `.env.local` داخل المشروع:

```bash
# Firebase (Client)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_SECRET_KEY=sk_...

# Firebase Admin (Server) — لازم service account
FIREBASE_ADMIN_PROJECT_ID=...
FIREBASE_ADMIN_CLIENT_EMAIL=...
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

> ملاحظة: `FIREBASE_ADMIN_PRIVATE_KEY` غالبًا يجي فيه `\n`، وهذا الكود يحولها إلى أسطر فعلية تلقائيًا.

---

## 5) هيكلة قاعدة البيانات (Firestore)

Collection: `products`
```json
{
  "title": "تيشيرت Not script",
  "description": "وصف…",
  "priceSar": 99.0,
  "imageUrl": "https://...",
  "active": true,
  "createdAt": 1710000000000
}
```

Collection: `orders` (يُنشأ تلقائيًا عند بدء الدفع)
```json
{
  "createdAt": 1710000000000,
  "status": "pending_payment",
  "currency": "sar",
  "amount": 9900,
  "lines": [{ "productId": "...", "qty": 1, "title": "...", "priceSar": 99 }]
}
```

---

## 6) نشره على Vercel (اقتراح)

1. ارفع المشروع على GitHub
2. Vercel → Import Project
3. ضف متغيرات البيئة نفسها في إعدادات Vercel

---

## الصفحات المهمة
- `/` الرئيسية
- `/products` المنتجات
- `/products/[id]` صفحة المنتج
- `/cart` السلة
- `/checkout` الدفع (Stripe أو تحويل بنكي)
- `/admin` لوحة التحكم
- `/admin/products` إدارة المنتجات
- `/admin/orders` الطلبات
- `/admin/analytics` تقارير سريعة
- `/admin/settings` إعدادات (قراءة من الكونيفق)

---

## تعديل الإعدادات من الكونيفق (بدون ENV)

كل شيء تقدر تعدله من:
`src/config/site.ts`

- اسم المتجر وشعاره
- روابط التواصل
- بيانات التحويل البنكي
- **إيميل/إيميلات الأدمن**

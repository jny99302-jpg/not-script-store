/**
 * هذا ملف الكونيفق الأساسي للمشروع.
 * أي شيء تبغى تعدله (الهوية/التواصل/التحويل/الأدمن) عدله هنا.
 *
 * ملاحظة: لأنه يُستخدم في الواجهة، لا تحط فيه أسرار (مثل مفاتيح Stripe أو Service Account).
 */

export const siteConfig = {
  brand: {
    name: "Not Script",
    short: "NS",
    tagline: "متجر منتجات — وردي/بنفسجي/أزرق + تجربة جبارّة",
  },

  admin: {
    // إيميلات الأدمن
    emails: ["naif_520@outlook.com"],
  },

  contact: {
    whatsapp: "05xxxxxxxx",
    email: "hello@notscript.com",
    instagramUrl: "https://instagram.com/",
    tiktokOrSnapUrl: "https://tiktok.com/@",
  },

  bankTransfer: {
    beneficiaryName: "Not Script",
    iban: "SA00 0000 0000 0000 0000 0000",
    note: "بعد التحويل ارسل رقم العملية/الإيصال على واتساب.",
  },

  // نصوص الواجهة
  uiText: {
    heroBadge: "تحريك ماوس جبار • لوحة تحكم • دفع (Visa + Apple Pay)",
    heroTitlePrefix: "متجر",
    heroDescription:
      "موقع بيع منتجات عربي (RTL) بألوان وردي/بنفسجي/أزرق، مع سلة، صفحة منتج، ولوحة تحكم لإضافة منتجاتك ورفع الصور.",
  },
} as const;
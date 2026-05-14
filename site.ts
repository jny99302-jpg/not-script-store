/**
 * هذا ملف الكونيفق الأساسي للمشروع.
 * أي شيء تبغى تعدله (الهوية/التواصل/التحويل/الأدمن) عدله هنا.
 *
 * ملاحظة: لأنه يُستخدم في الواجهة، لا تحط فيه أسرار (مثل مفاتيح Stripe أو Service Account).
 */

export const siteConfig = {
  brand: {
    name: "Not script",
    short: "NS",
    tagline: "متجر منتجات — وردي/بنفسجي/أزرق + تجربة جبارّة",
  },

  admin: {
    // تقدر تعدل إيميل الأدمن من هنا (بدون ENV)
    emails: ["naif_520@gmail.com"],
  },

  contact: {
    whatsapp: "0500882410",
    email: "hello@notscript.com",
    instagramUrl: "https://instagram.com/",
    tiktokOrSnapUrl: "https://tiktok.com/@",
  },

  bankTransfer: {
    beneficiaryName: "Not script",
    iban: "SA00 0000 0000 0000 0000 0000",
    note: "بعد التحويل ارسل رقم العملية/الإيصال على واتساب.",
  },

  // نصوص الواجهة (تقدر تبدلها بسهولة)
  uiText: {
    heroBadge: "تحريك ماوس جبار • لوحة تحكم • دفع (Visa + Apple Pay)",
    heroTitlePrefix: "متجر",
    heroDescription:
      "موقع بيع منتجات عربي (RTL) بألوان وردي/بنفسجي/أزرق، مع سلة، صفحة منتج، ولوحة تحكم لإضافة منتجاتك ورفع الصور.",
  },
} as const;


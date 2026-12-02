# واجهات المصادقة (Auth UI)

خمس صفحات مصادقة تستخدم قالب نموذج واحدًا لتقليل تكرار JSX. التنقل عبر React Router، وإدارة قيم النماذج عبر Formik. لا توجد API أو Yup أو منطق مصادقة.

## ترتيب التنفيذ

1. `src/main.jsx` يشغّل React داخل `BrowserRouter`.
2. `src/App.jsx` يربط المسارات الخمسة بـ`AuthLayout`.
3. `src/layouts/AuthLayout.jsx` يعرض العلامة التجارية و`Outlet` للصفحة الحالية.
4. `src/pages/auth/authPageData.js` يحتوي بيانات العناوين والحقول والروابط والقيم الابتدائية.
5. `src/pages/auth/AuthPage.jsx` يرسم كل النماذج من البيانات باستخدام Formik.
6. ملفات الصفحات الصغيرة تختار اسم الإعداد المناسب.
7. المكونات المشتركة: `AuthCard` للعنوان، و`AuthField` للحقل، و`AuthSubmitButton` للزر.

## الصفحات والمسارات

| الصفحة | المسار | الحقول |
|---|---|---|
| تسجيل الدخول | `/auth/login` | البريد، كلمة المرور، تذكّر الحساب |
| إنشاء حساب | `/auth/register` | الاسم الأول، الاسم الأخير، البريد، كلمة المرور |
| استعادة كلمة المرور | `/auth/forgot-password` | البريد |
| التحقق بالرمز | `/auth/otp-verification` | رمز من 6 أرقام |
| إعادة تعيين كلمة المرور | `/auth/reset-password` | كلمة المرور وتأكيدها |

## التنسيق والنماذج

- `src/designTokens.js` يجمع ألوان Tailwind الدلالية.
- JSX يستخدم كلاسات Tailwind مباشرةً، و`src/index.css` يحتوي استيراد Tailwind فقط.
- Formik يطبع القيم في Console عند الإرسال؛ لا تُرسل البيانات لخدمة خارجية، ولا توجد قواعد تحقق.

## تشغيل المشروع

من مجلد المشروع:

```cmd
npm install
npm run dev
```

للبناء وفحص التنسيق:

```cmd
npm run build
npm run lint
```

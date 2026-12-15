# ثلاثية النمو

موقع ثلاثية النمو للتأهيل والاستشارات. مبني باستخدام TanStack Start وReact وTypeScript وTailwind CSS، ويُبنى للنشر على Cloudflare Workers.

الموقع صفحة تعريفية فقط: لا يستخدم ذكاءً اصطناعيًا أو قاعدة بيانات أو تحليلات، ولا يحفظ تفضيل اللغة أو بيانات الزوار. التواصل العائلي يفتح WhatsApp، ورابط المؤسسات يفتح تطبيق البريد الافتراضي مع موضوع جاهز؛ يكتب المستخدم الرسالة ويرسلها من بريده، ولا تُرسل البيانات إلى خادم الموقع.

## المتطلبات

- Node.js 20.19+ (or 22.12+)
- npm

```sh
npm install
npm run dev
```

## التحقق والبناء والنشر

```sh
npm test
npm run lint
npm run build
npm run deploy:cloudflare
```

ينتج البناء تطبيق Cloudflare Workers داخل `.output`. يتطلب النشر تسجيل الدخول إلى حساب Cloudflare وإعداده عبر Wrangler.

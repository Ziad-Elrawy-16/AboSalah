# Mostafa Suits – الواجهة الأمامية (React + Vite)

## التشغيل (بدون باك إند)
```bash
npm install
npm run dev        # http://localhost:5173
```
الملف `.env.development` يفعّل **الوضع التجريبي** (`VITE_USE_MOCK=true`): منتجات وتصنيفات وإعدادات تجريبية من `src/mock/` بدون أي خادم، فتعمل التصفية والسلة والـ checkout كاملة. (تسجيل الدخول والحجز ولوحة الأدمن تحتاج الباك إند.)

## الربط بالباك إند
1. في `.env.development` اجعل `VITE_USE_MOCK=false` وشغّل الباك إند على المنفذ 5000 (الـ proxy في `vite.config.js` يوجّه `/api` و`/uploads`).
2. **اللون:** الواجهة تقرأ `product.colors` (اختياري) بالشكل `[{ "name": "كحلي", "hex": "#14213D" }]`. أضف الحقل في موديل `Product` وفي نموذج الأدمن ليظهر اختيار اللون والفلتر. بدونه تعمل الواجهة بدون ألوان.
3. **الطلبات بالنموذج:** عند تنفيذ `POST /api/orders` اجعل `VITE_ORDERS_API=true` لتفعيل خيار "إرسال مباشر للمتجر". الجسم المرسل:
```json
{ "ref": "ORD-1A2B3C", "channel": "form",
  "customer": { "name": "", "phone": "", "address": "", "notes": "" },
  "items": [{ "productId": "", "name": "", "size": "", "color": "", "qty": 1, "price": 4500 }],
  "subtotal": 4500 }
```
والرد المتوقع `{ "ref": "ORD-1A2B3C" }`. واتساب يعمل من الآن (يقرأ رقم `whatsapp` من إعدادات المتجر).

## التصميم (Tailwind + daisyUI + HeroUI)
- **كل التنسيق بكلاسات Tailwind داخل الـ JSX**، ولا يوجد ملف CSS مكتوب. الملف `src/index.css` فيه 3 توجيهات Tailwind فقط (`@tailwind base/components/utilities`) وهو شرط من Tailwind نفسه.
- **daisyUI 4:** الأزرار والحقول والـ badge والجداول والـ toggle والـ progress (`btn btn-primary`, `input input-bordered`, `badge`, `table`...).
- **HeroUI 2.7:** المكوّنات التفاعلية فقط: `Modal` (نوافذ التأكيد وبيانات المستخدم)، و`Dropdown` (قائمة الحساب)، و`Pagination`.
- **الألوان والتدرج** في ملف واحد: `tailwind.config.js` (الكحلي `#14213D` والذهبي `#C6A15B`). تدرج الـ Hero هو `bg-hero-gradient` وهو نفس تدرج ملف التصميم. غيّر اللون في ثيمَي daisyUI وHeroUI معًا ليبقيا متطابقين.
- **الوضع الداكن:** `ThemeContext` يضبط `data-theme` (لـ daisyUI) وكلاس `dark` (لـ HeroUI) معًا، ويحفظ الاختيار.
- **RTL:** كل الاتجاهات بخصائص منطقية (`ms-`, `me-`, `ps-`, `start-`, `border-s`)، ولا تستخدم `left/right` حتى يبقى الاتجاه صحيحًا.
- **لا تحدّث حزم `@heroui/*` تلقائيًا:** مثبّتة بإصدار محدد (بدون `^`) لأن الإصدارات الأحدث من `@heroui/theme` تتطلب Tailwind 4. الترقية تعني ترقية Tailwind وdaisyUI معًا.
- الاستثناء الوحيد من الكلاسات: لون دوائر الألوان (`style={{ background: hex }}`) لأنه قادم من البيانات.

## بنية الكود
- `src/config.js`: مفاتيح التشغيل. `src/mock/`: بيانات تجريبية بنفس شكل الـ API.
- `src/services/`: كل نداءات الشبكة (`productService` يختار Mock أو API، `orderService` يبني الطلب ورسالة واتساب).
- `src/context/`: `CartContext` (السلة في المتصفح فقط، محفوظة في localStorage)، `SiteContext`، `AuthContext`، `ThemeContext`.
- `src/utils/productFilters.js`: منطق التصفية (لون/مقاس/سعر/بحث/ترتيب). حاليًا في المتصفح، ويمكن نقله للسيرفر بتغيير `listAll` فقط.
- `src/components/`: `ColorPicker`, `QuantityInput`, `ProductFilters`, `CartItemRow`, `OrderSummary`… و`src/pages/`: `Cart`, `Checkout`, `CategoryProducts`, `ProductDetails`… و`src/admin/` للوحة الأدمن.

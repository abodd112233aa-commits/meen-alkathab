# مين الكذاب؟

لعبة حفلات من 3 إلى 20 لاعب: شاشة كبيرة للعرض، وكل لاعب يلعب من جواله.

## النشر (5 خطوات)

1. **Supabase:** أنشئ مشروع جديد، ثم افتح `SQL Editor` والصق محتوى `supabase.sql` واضغط Run.
2. **انسخ القيمتين:** اضغط `Connect` أعلى لوحة المشروع وانسخ **Project URL**. ثم من `Settings ← API Keys` انسخ **Publishable key** (أو `anon` القديم).
3. **GitHub:** فك الضغط، وارفع **محتويات المجلد** إلى مستودع جديد (بحيث يكون `package.json` في الصفحة الأولى للمستودع).
4. **Vercel:** `Add New ← Project` واختر المستودع، وقبل الضغط على Deploy أضف في `Environment Variables`:

   | Name | Value |
   |---|---|
   | `SUPABASE_URL` | الـ Project URL |
   | `SUPABASE_ANON_KEY` | الـ Publishable أو anon key |

5. اضغط **Deploy**. لو أضفت المتغيرات بعد النشر أو عدّلتها لازم **Redeploy**.

> لا تستخدم مفتاح `secret` أو `service_role` أبداً (البناء يرفضه).
> في `Supabase ← Realtime ← Settings` خلّ خيار **Allow public access** مفعّل (هو الافتراضي).

## اللعب

- على التلفزيون أو اللابتوب: `https://اسم-موقعك.vercel.app/host`
- اللاعبين: يمسحون الباركود، أو يفتحون رابط الموقع ويدخلون الكود.

## ملاحظات

- شاشة العرض هي اللي تدير اللعبة: خلّ صفحتها مفتوحة وظاهرة. تحديثها عادي، وإغلاقها ينهي الغرفة.
- مشاريع Supabase المجانية تتوقف إذا قلّ استخدامها 7 أيام، وترجّعها بزر `Resume project`.
- لو ما اشتغل الدخول بعد فترة طويلة، تأكد أول إن المشروع مو متوقف.

## للمطوّر

```bash
npm install
npm test
cp .env.example .env   # عبّ القيمتين
npm run build          # الناتج في dist/
```

الأسئلة في `data/questions.json`.

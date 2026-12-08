# Block Sazan — بلوک‌سازان

Next.js (App Router) + SQLite. نیازی به PHP، XAMPP یا MySQL نیست.

## اجرا

```bash
npm install
npm run dev        # http://localhost:3000
```

- اولین اجرا خودکار دیتابیس (`data/block-sazan.db`) را می‌سازد.
- در حالت توسعه ادمین پیش‌فرض ساخته می‌شود: **admin / admin1234** — بعد از ورود از `/admin/admins` رمز را عوض کنید.
- پنل مدیریت: `/admin`

## ساخت / ریست رمز ادمین

```bash
npm run admin:create -- <username> <password>
```

## بهینه‌سازی عکس‌ها

عکس‌هایی که از پنل آپلود می‌شوند خودکار کوچک و به WebP تبدیل می‌شوند (حداکثر ۱۶۰۰ پیکسل، لوگو ۶۰۰ و عکس اصلی صفحه اول ۲۰۰۰ پیکسل). برای عکس‌هایی که از قبل آپلود شده‌اند، یک بار این دستور را اجرا کنید:

```bash
npm run images:optimize
```

## Production

```bash
cp .env.example .env.local   # SESSION_SECRET را مقدار بدهید
npm run build && npm start
```

`SESSION_SECRET` در production الزامی است. برای ساخت اولین ادمین، `ADMIN_USERNAME` و `ADMIN_PASSWORD` را قبل از اولین اجرا تنظیم کنید یا از `admin:create` استفاده کنید.
فایل‌های دیتابیس (`data/`) و عکس‌های آپلودی (`uploads/`) را در بکاپ و روی دیسک پایدار نگه دارید.

## ساختار

| مسیر | توضیح |
|---|---|
| `src/app/(site)`, `src/app/(contact)` | صفحات عمومی |
| `src/app/admin` | پنل مدیریت (+ `actions/` = Server Actions) |
| `src/styles/site.css` | سیستم طراحی سایت عمومی (رنگ، تایپوگرافی، لبه‌ی دندانه‌ی بلوک). همه‌چیز زیر `.site` اسکوپ شده تا به پنل ادمین نشت نکند |
| `src/components/site/` | هدر، فوتر، کارت محصول، برش بلوک (SVG) |
| `src/lib/db.ts` | اتصال SQLite، اسکیما و داده‌ی اولیه |
| `src/lib/auth.ts` | نشست با کوکی امضاشده (JWT) |
| `src/lib/uploads.ts` | آپلود امن: بررسی امضای واقعی فایل (jpg/png/webp) و سقف ۵MB |
| `legacy-php/` | نسخه‌ی قدیمی PHP/MySQL (فقط مرجع) |

## فونت‌ها
وزیرمتن و نوتو کوفی عربی از طریق `@fontsource-variable` همراه خود پروژه سرو می‌شوند و به گوگل‌فونت وابسته نیستند.

## نکات امنیتی که نسبت به نسخه PHP اضافه شد
- همه‌ی اکشن‌های ادمین سمت سرور احراز هویت می‌شوند؛ حذف‌ها با POST انجام می‌شود نه لینک GET.
- محدودیت تلاش ناموفق ورود، لینک‌های `javascript:` در شبکه‌های اجتماعی حذف می‌شوند.
- فایل آپلودی با محتوای واقعی بررسی می‌شود (نه فقط پسوند)؛ SVG مجاز نیست.

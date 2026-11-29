# Clicon — eCommerce (React + Supabase)

Real backend bilan ishlaydigan onlayn do'kon. Barcha ma'lumot (products,
categories, cart, wishlist, orders, reviews, blog, FAQ) Supabase'dan o'qiladi,
rasmlar esa Supabase Storage'da saqlanadi. `src/mock` butunlay olib tashlandi.

## Talablar

- Node.js 20+
- Bitta Supabase loyihasi (bepul yetarli)

## 1. Supabase loyihasini tayyorlash

1. [supabase.com](https://supabase.com) da loyiha yarating.
2. **Project Settings → API** dan oling:
   - `Project URL` → `VITE_SUPABASE_URL`
   - `anon public` key → `VITE_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (faqat seed uchun!)
3. **SQL Editor** da `supabase/schema.sql` faylini to'liq ochib **Run** bosing.
   Bu jadval/indeks/trigger/RLS/policy va `place_order()` funksiyasini yaratadi.
4. **Storage** bo'limida uchta bucket qayta yaratilgan bo'lishi kerak
   (schema qiladi): `product-images`, `category-images`, `blog-images`.

## 2. Environment

`.env.example` faylini `.env` ga nusxalang va qiymatlarni yozing:

```bash
cp .env.example .env   # Windows: copy .env.example .env
```

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

> `SUPABASE_SERVICE_ROLE_KEY` ni hech qachon `VITE_` bilan nomlamang va
> frontend'ga yubormang — bu butun bazani o'qish/yozish huquqini beradi.

## 3. Ma'lumotlarni yuklash (seed)

```bash
npm install
npm run seed
```

Skript `src/assets` dagi barcha rasmlarni Storage'ga yuklaydi va keyin
katalog, product list'lar, blog postlari va FAQ larni bazaga yozadi.
Idempotent emas — har safar katalog va foydalanuvchi savatlari/qat'iy
ma'lumotlari (`cart_items`, `wishlist_items`, `orders`, `order_items`)
tozalanadi, `profiles` va `auth.users` esa saqlanadi.

## 4. Ishga tushirish

```bash
npm run dev
```

## Tuzilma

```
supabase/schema.sql       DB: jadvalar, trigger'lar, RLS, Storage, place_order()
scripts/catalog.mjs       seed katalogi (category/product/list/blog/FAQ)
scripts/seed.mjs          Storage upload + DB insert
src/lib/supabase.js       client, narx formatlash, storage URL
src/lib/products.js       products + categories + product list query'lar
src/lib/cart.js           server-side cart (auth qilinganda)
src/lib/wishlist.js       server-side wishlist
src/lib/orders.js         orders + place_order RPC
src/lib/reviews.js        reviews (o'z review'ini edit/delete)
src/lib/blog.js           blog postlar
src/lib/support.js        newsletter + support xabarlari
src/context/              Auth / Cart / Wishlist provider + hook'lar
src/hooks/useAsync.js     async data-fetch hook (loading/error/retry)
```

## Qanday ishlaydi

- **Guest** holatda cart va wishlist `localStorage` da saqlanadi.
- **Login qilinganda** guest ma'lumotlar server'dagi cart/wishlist'ga
  birlashtiriladi (localStorage tozalanadi).
- **Narxlar** hech qachon client'dan olinmaydi — `place_order()` SQL
  funksiyasi narxlarni `products` jadvalidan oladi, stokni kamaytiradi va
  buyurtmani shu zahoti yaratadi.
- **RLS** har bir jadval uchun yoqilgan: katalog ochiq, cart/wishlist/orders/
  reviews esa faqat egasi ko'radi.
- **Reviewlar** `rating_sum` / `review_count` orqali yig'iladi, shuning uchun
  katalogdagi tayyor reytinglar haqiqiy reviewlar qo'shilganda buzilmaydi.
